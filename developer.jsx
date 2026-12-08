import {useForm} from 'react-hook-form'
import {useState,useEffect} from 'react';
import {z} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod';

const formSchema=z.object({
    title:z.string().trim().min(1,"Title cant be empty"),
    url:z.string().trim().min(1,"URL cant be empty").url("enter a valid URL"),
    description:z.string().trim().min(1,"Description cant be empty")
})

const Form=()=>{

    const [projects, setProjects] = useState([]);


const fetchProjects = async () => {
    try {
        const response = await fetch(
            "http://127.0.0.1:5000/api/projects"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        const data = await response.json();
        setProjects(data);

    } catch (error) {
        console.error("Error:", error);
    }
};

useEffect(() => {
    fetchProjects();
}, []);


    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver:zodResolver(formSchema)
    });

    
const submitForm = async (data) => {
    try {
        const response = await fetch(
            "http://127.0.0.1:5000/api/projects",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            alert(result.error || "Submission failed");
            return;
        }

        alert("Project submitted successfully!");

        console.log(result);

        await fetchProjects();

    } catch (error) {
        console.error(error);
        alert("Unable to connect to the server");
    }
};


    return(
        <div>
            <form onSubmit={handleSubmit(submitForm)}>
                <label htmlFor='first'>Title:</label>
                <input id='first' {...register('title')} />
                {errors.title && <span>{errors.title.message}</span>}
                <br />

                <label htmlFor='second'>GitHub URL:</label>
                <input id='second' {...register('url')} />
                {errors.url && <span>{errors.url.message}</span>}
                <br />

                <label htmlFor='third'>Description</label>
                <textarea id='third' {...register('description')} />
                {errors.description && <span>{errors.description.message}</span>}
                <br />
                <button>Submit</button>
            </form>

            
<div>
    <h2>My Submissions</h2>

    {projects.map((project) => (
        <div key={project.id}>
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <a href={project.url}
               target="_blank"
               rel="noreferrer">
                View Repository
            </a>

            <p>Status: {project.status}</p>

            <p>Feedback: {project.feedback || "No feedback yet"}</p>

            <hr />
        </div>
    ))}
</div>

        </div>
    )
}
export default Form;