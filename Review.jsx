
import { useState, useEffect } from 'react';

const Reviewer = () => {
    const [projects, setProjects] = useState([]);
    const [feedback, setFeedback] = useState({});

    // Fetch all projects
    const fetchProjects = async () => {
        try {
            const response = await fetch("http://127.0.0.1:5000/api/projects");

            if (!response.ok) {
                throw new Error("Failed to fetch projects");
            }

            const data = await response.json();
            setProjects(data);

        } catch (error) {
            console.error("Error fetching projects:", error);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    // Review a project
    const reviewProject = async (id, status) => {
        const projectFeedback = feedback[id] || "";

        if (status === "Changes Requested" && !projectFeedback.trim()) {
            alert("Please provide feedback before requesting changes.");
            return;
        }

        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/projects/${id}/review`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: status,
                        feedback: projectFeedback
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                alert(result.error || "Review failed");
                return;
            }

            alert("Project reviewed successfully!");

            // Refresh the project list
            await fetchProjects();

        } catch (error) {
            console.error("Error reviewing project:", error);
            alert("Unable to connect to the server");
        }
    };

    return (
        <div>
            <h1>Reviewer Dashboard</h1>

            <h2>Submitted Projects</h2>

            {projects.length === 0 ? (
                <p>No projects submitted yet.</p>
            ) : (
                projects.map((project) => (
                    <div key={project.id}>
                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View GitHub Repository
                        </a>

                        <p>Status: {project.status}</p>

                        <p>Previous Feedback: {project.feedback || "No feedback yet"}</p>

                        <textarea
                            placeholder="Enter feedback..."
                            value={feedback[project.id] || ""}
                            onChange={(e) =>
                                setFeedback({
                                    ...feedback,
                                    [project.id]: e.target.value
                                })
                            }
                        />

                        <br />

                        <button
                            onClick={() =>
                                reviewProject(project.id, "Approved")
                            }
                        >
                            Approve
                        </button>

                        <button
                            onClick={() =>
                                reviewProject(project.id, "Changes Requested")
                            }
                        >
                            Request Changes
                        </button>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
};

export default Reviewer;
