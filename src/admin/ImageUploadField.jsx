import { useEffect, useMemo, useRef, useState } from "react";
import { validateImageFile } from "./storageUpload";
import { techIconLibrary, techIconUrl } from "../techIcons";

// Reusable admin image control: preview, upload, replace, remove,
// optional searchable technology-icon library, upload progress.
// The parent owns the state:
//   currentUrl  - image URL currently saved in the database
//   file        - newly chosen file (uploaded when the form saves)
//   selectedUrl - library icon chosen instead of an upload
//   removed     - user asked to remove the saved image
export default function ImageUploadField({
  label,
  currentUrl,
  file,
  selectedUrl,
  removed,
  onFileChange,
  onSelectUrl,
  onRemove,
  uploadProgress,
  accept,
  types,
  maxSizeMB,
  hint,
  variant = "wide",
  showLibrary = false,
  disabled = false,
}) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [librarySearch, setLibrarySearch] = useState("");
  const localPreview = useMemo(
    () => (file ? URL.createObjectURL(file) : ""),
    [file]
  );

  useEffect(() => {
    return () => {
      if (localPreview) URL.revokeObjectURL(localPreview);
    };
  }, [localPreview]);

  const previewUrl =
    localPreview || selectedUrl || (removed ? "" : currentUrl || "");
  const hasImage = Boolean(previewUrl);
  const isNewSelection = Boolean(file || selectedUrl);

  function handleFileChange(e) {
    const chosen = e.target.files?.[0];
    e.target.value = "";
    if (!chosen) return;
    const validationError = validateImageFile(chosen, { types, maxSizeMB });
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    setLibraryOpen(false);
    onFileChange(chosen);
  }

  const filteredLibrary = techIconLibrary.filter((icon) =>
    icon.name.toLowerCase().includes(librarySearch.trim().toLowerCase())
  );

  return (
    <div className="iu-field">
      <span className="iu-label">{label}</span>

      <div className={`iu-preview iu-preview-${variant}`}>
        {hasImage ? (
          <img src={previewUrl} alt={`${label} preview`} />
        ) : (
          <span className="iu-preview-empty">
            {variant === "icon" ? "No icon" : "No image"}
          </span>
        )}
        {isNewSelection && (
          <span className="iu-preview-badge">New — not saved yet</span>
        )}
        {removed && !isNewSelection && (
          <span className="iu-preview-badge">Will be removed on save</span>
        )}
      </div>

      <div className="iu-actions">
        <button
          type="button"
          className="iu-button"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
        >
          {hasImage ? "Replace Image" : "Upload Image"}
        </button>

        {showLibrary && (
          <button
            type="button"
            className="iu-button iu-button-secondary"
            disabled={disabled}
            onClick={() => setLibraryOpen((open) => !open)}
            aria-expanded={libraryOpen}
          >
            Select Technology Icon
          </button>
        )}

        {(hasImage || removed) && (
          <button
            type="button"
            className="iu-button iu-button-danger"
            disabled={disabled}
            onClick={() => {
              setError("");
              onRemove();
            }}
          >
            Remove
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        hidden
        onChange={handleFileChange}
      />

      {hint && <small className="iu-hint">{hint}</small>}
      {error && (
        <p className="iu-error" role="alert">
          {error}
        </p>
      )}

      {uploadProgress !== null && uploadProgress !== undefined && (
        <div className="iu-progress-wrap">
          <div
            className="iu-progress"
            role="progressbar"
            aria-label="Upload progress"
            aria-valuenow={uploadProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="iu-progress-fill"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <span className="iu-progress-text">
            Uploading… {uploadProgress}%
          </span>
        </div>
      )}

      {showLibrary && libraryOpen && (
        <div className="iu-library">
          <input
            type="search"
            className="iu-library-search"
            placeholder="Search technologies…"
            value={librarySearch}
            onChange={(e) => setLibrarySearch(e.target.value)}
            aria-label="Search technology icons"
          />
          <div className="iu-library-grid">
            {filteredLibrary.map((icon) => (
              <button
                type="button"
                key={icon.name}
                className="iu-library-item"
                onClick={() => {
                  setError("");
                  setLibraryOpen(false);
                  onSelectUrl(techIconUrl(icon.path));
                }}
              >
                <img src={techIconUrl(icon.path)} alt="" loading="lazy" />
                <span>{icon.name}</span>
              </button>
            ))}
            {filteredLibrary.length === 0 && (
              <p className="iu-library-empty">
                No matching logo. Upload your own icon instead.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
