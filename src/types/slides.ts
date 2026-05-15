import { StaticImageData } from "next/image";

export interface Slide {
    id: number;
    title: string;
    description?: string;
    imageUrl?: StaticImageData;
    initialColor: string;
    secondaryColor: string;
}
export interface Project {
    id: number;
    name?: string;
    projectColor: string;
    slides: Slide[];
} 