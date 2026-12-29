import { supabase } from "../supabaseClient";

// Uploads a file to a Supabase Storage bucket with real progress
// reporting. Uses the signed-in admin's session token — never a
// service-role key. The file is stored under a unique name so
// replacements never overwrite the previous image before saving.
export function validateImageFile(file, { types, maxSizeMB }) {
  if (!file) return "Please choose an image file.";
  if (!types.includes(file.type)) {
    return `Unsupported file type. Please upload ${types
      .map((t) => t.split("/")[1].toUpperCase())
      .join(", ")}.`;
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return `File is too large. Maximum size is ${maxSizeMB} MB.`;
  }
  return "";
}

function uniquePath(file) {
  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${Date.now()}-${safeName || "image"}`;
}

export async function uploadToBucket(bucket, file, onProgress) {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error("You are not signed in. Please log in again.");
  }

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const path = uniquePath(file);

  await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(
      "POST",
      `${supabaseUrl}/storage/v1/object/${bucket}/${encodeURIComponent(path)}`
    );
    xhr.setRequestHeader("apikey", publishableKey);
    xhr.setRequestHeader("Authorization", `Bearer ${session.access_token}`);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.setRequestHeader("x-upsert", "false");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve();
        return;
      }
      let message = `Upload failed (${xhr.status}).`;
      try {
        const body = JSON.parse(xhr.responseText);
        message = body.message || body.error || message;
      } catch {
        // keep default message
      }
      if (/bucket not found/i.test(message)) {
        message = `Storage bucket "${bucket}" does not exist yet. Run the supabase-setup.sql file in your Supabase SQL Editor, then try again.`;
      } else if (xhr.status === 401 || xhr.status === 403) {
        message =
          "Upload was not allowed. Make sure you are signed in as admin and the storage policies from supabase-setup.sql are applied.";
      }
      reject(new Error(message));
    };

    xhr.onerror = () =>
      reject(new Error("Network error during upload. Please try again."));

    xhr.send(file);
  });

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { path, publicUrl: data.publicUrl };
}

// Extracts the storage path from a public URL of the given bucket,
// or returns null for external URLs (which we never delete).
export function storagePathFromUrl(bucket, url) {
  if (!url) return null;
  const marker = `/storage/v1/object/public/${bucket}/`;
  const index = url.indexOf(marker);
  if (index === -1) return null;
  return decodeURIComponent(url.slice(index + marker.length));
}

// Best-effort cleanup of a replaced/removed file. Failures are
// ignored so they never block saving.
export async function deleteFromBucket(bucket, url) {
  const path = storagePathFromUrl(bucket, url);
  if (!path) return;
  try {
    await supabase.storage.from(bucket).remove([path]);
  } catch {
    // orphan cleanup is best-effort
  }
}
