import { useEffect, useState } from "react";
import { projects } from "@/data/slides";
export function useSelectData() {
      const [selectedProject, setSelectedProject] = useState(0);
   
    const [selectedData, setSelectedData] = useState(projects[0]);
    
    const projectsNames = projects.map(project => project.name).join(', ');
    const projectColors = projects.map(project => project.projectColor);
    const names = projectsNames.split(', ');
    useEffect(() => {
        const project = projects.find(project => project.id === selectedProject);
        if (project) {
            setSelectedData(project);
        }
    }, [selectedProject])
    return {
        selectedData,
        setSelectedProject,
        names,
        projectColors,
    }
}
