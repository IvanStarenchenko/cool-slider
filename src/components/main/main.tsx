'use client';
import { EmblaCarousel } from "../carousel/carousel";
import { useSelectData } from "@/hooks/useSelectData";
import { Header } from "../header/Header";

export function Main() {
    const { selectedData, setSelectedProject, names, projectColors } = useSelectData();
    return <>
        <Header projectsNames={names} projectColors={projectColors} setProject={setSelectedProject} />
        <EmblaCarousel selectedData={selectedData}/>
       
    </>

}
