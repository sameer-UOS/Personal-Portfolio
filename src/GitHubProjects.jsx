import { useState ,useMemo, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import GitHubProjectCard from "./GitHubProjectCard";
import useFetch from "./hooks/useFetch";
import "./GitHubProjects.css";

function GitHubProjects() {
    const [searchTerm,setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Sameer Khan | Open Source";
    }, []);

    const {data:projects = [], loading, error} = useFetch("https://api.github.com/users/sameer-UOS/repos");

    const filteredProjects = useMemo(() =>{
        return projects.filter(project => project.name.toLowerCase().includes(searchTerm.trim().toLowerCase()));
    },[projects,searchTerm]);

    const handleViewDetails = useCallback((repo) => {
        navigate(`/github-projects/${repo.id}`)
    }, [navigate]);

    return (
        <div className="github-projects">
            <h1 className="github-title">Open Source</h1>
            <p className="github-intro">My public GitHub repositories, loaded live from the GitHub API. For curated project presentations with screenshots and details, visit the Projects page.</p>

            <input
              className="github-search"
              type="search"
              aria-label="Search GitHub repositories"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search repositories..."
            />

            {loading && (
              <p className="github-message">
                Loading repositories...
              </p>
            )}

            {error && (
              <p className="github-message">
                Failed to load repositories.
              </p>
            )}

            {!loading && !error && filteredProjects.length === 0 && (
              <p className="github-message">
                No repositories found.
              </p>
            )}

            {!loading && !error && filteredProjects.length > 0 && (
                <div className="github-grid">
                    {filteredProjects.map((repo) => (
                      <GitHubProjectCard
                        key={repo.id}
                        repo={repo}
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                </div>
            )}
        </div>
    );

}

export default GitHubProjects