import { Project } from "@/types/slides";
import invin from "@/images/invincible.png";
import omni from "@/images/omni.webp";
import eve from "@/images/Atom-EveProfile.webp";
import rex from "@/images/rex.webp";
import monster from "@/images/MonsterGirl-render.webp";
import dupli from "@/images/Dupli-Kate.webp";
import home from "@/images/home.png";
import butcher from "@/images/butcher.png";
import starlight from "@/images/star.png";
import deep from "@/images/deep.webp";
import maeve from "@/images/maeve.webp";
import train from "@/images/a-train.png";
import rick from "@/images/rick.png";
import daryl from "@/images/daryl.png";
import michonne from "@/images/michonne.png";
import negan from "@/images/negan2.png";
import glenn from "@/images/glenn.webp";
import maggie from "@/images/maggie.png";

export const boys: Project = {
    id: 0,
    name: 'The Boys',
    projectColor: '#BF1A10',
    slides: [
        { 
            id: 1, 
            title: 'Homelander', 
            initialColor: '#1c4e93', 
            secondaryColor: '#d11f16', 
            imageUrl: home,
            description: 'Лидер Семерки, обладающий божественной силой и крайне нестабильной психикой под маской истинного патриота.'
        },
        { 
            id: 2, 
            title: 'Butcher', 
            initialColor: '#3a3a3a', 
            secondaryColor: '#4a4444', 
            imageUrl: butcher,
            description: 'Бывший оперативник спецслужб, одержимый местью супергероям и готовый на любые грязные методы ради их уничтожения.'
        },
        { 
            id: 3, 
            title: 'Starlight', 
            initialColor: '#ffffffff', 
            secondaryColor: '#FFD700', 
            imageUrl: starlight,
            description: 'Искренняя героиня, способная управлять энергией света, столкнувшаяся с жестокой и коррумпированной реальностью Vought.'
        },
        { 
            id: 4, 
            title: 'The Deep', 
            initialColor: '#0A4B41', 
            secondaryColor: '#1E4D0D', 
            imageUrl: deep,
            description: 'Повелитель морей, чья способность общаться с морскими обитателями часто приводит к нелепым и трагическим ситуациям.'
        },
        { 
            id: 5, 
            title: 'Queen Maeve', 
            initialColor: '#721C28', 
            secondaryColor: '#A6A6A6', 
            imageUrl: maeve,
            description: 'Разочарованная воительница Семерки, скрывающая свою человечность за цинизмом, но сохранившая остатки морали.'
        },
        { 
            id: 6, 
            title: 'A-Train', 
            initialColor: '#0052A5', 
            secondaryColor: '#FFFFFF', 
            imageUrl: train,
            description: 'Самый быстрый человек в мире, чья зависимость от препарата V и жажда славы разрушили его жизнь и карьеру.'
        },
    ]
};

export const invincible: Project = {
    id: 1,
    name: 'Invincible',
    projectColor: '#201F47',
    slides: [
        { 
            id: 1, 
            title: 'Mark Grayson', 
            initialColor: '#F5D328', 
            secondaryColor: '#2A4B8D', 
            imageUrl: invin,
            description: 'Подросток, унаследовавший суперсилы от отца-инопланетянина, вынужденный балансировать между обычной жизнью и спасением Земли.'
        },
        { 
            id: 2, 
            title: 'Omni-Man', 
            initialColor: '#C92128', 
            secondaryColor: '#FFFFFF', 
            imageUrl: omni,
            description: 'Могущественный вилтрумит и отец Марка, чья истинная миссия на планете оказывается куда мрачнее, чем считало человечество.'
        },
        { 
            id: 3, 
            title: 'Atom Eve', 
            initialColor: '#F28EB5', 
            secondaryColor: '#EE4B8B', 
            imageUrl: eve,
            description: 'Героиня, способная манипулировать материей на молекулярном уровне, стремящаяся использовать свои силы для помощи людям напрямую.'
        },
        { 
            id: 4, 
            title: 'Rex Splode', 
            initialColor: '#E48B44', 
            secondaryColor: '#3B2F2A', 
            imageUrl: rex,
            description: 'Вспыльчивый член Стражей Земного шара, обладающий способностью заряжать предметы энергией, заставляя их взрываться.'
        },
        { 
            id: 5, 
            title: 'Monster Girl', 
            initialColor: '#84A942', 
            secondaryColor: '#4D2B5B', 
            imageUrl: monster,
            description: 'Проклятая героиня, которая превращается в мощного монстра, но при каждом превращении становится биологически моложе.'
        },
        { 
            id: 6, 
            title: 'Dupli-Kate', 
            initialColor: '#8C77B0', 
            secondaryColor: '#FFFFFF', 
            imageUrl: dupli,
            description: 'Мастер боевых искусств, способная создавать бесконечное количество собственных копий для боя и тактической разведки.'
        },
    ]
};

export const walkingDead: Project = {
    id: 2,
    name: 'The Walking Dead',
    projectColor: '#54644B',
    slides: [
        { 
            id: 1, 
            title: 'Rick Grimes', 
            initialColor: '#4D4336', 
            secondaryColor: '#2A241E', 
            imageUrl: rick,
            description: 'Бывший шериф, ставший лидером группы выживших, чья непоколебимая решимость защитить семью меняет его до неузнаваемости.'
        },
        { 
            id: 2, 
            title: 'Daryl Dixon', 
            initialColor: '#2B2B2B', 
            secondaryColor: '#5C544B', 
            imageUrl: daryl,
            description: 'Охотник-одиночка и мастер следопыт, ставший самым преданным союзником группы благодаря своим навыкам выживания и арбалету.'
        },
        { 
            id: 3, 
            title: 'Michonne', 
            initialColor: '#5A466B', 
            secondaryColor: '#2F4F4F', 
            imageUrl: michonne,
            description: 'Загадочная воительница с катаной, прошедшая путь от нелюдимого скитальца до мудрого лидера и защитника сообщества.'
        },
        { 
            id: 4, 
            title: 'Negan', 
            initialColor: '#1A1A1A', 
            secondaryColor: '#7B1113', 
            imageUrl: negan,
            description: 'Харизматичный и жестокий лидер Спасителей, правящий с помощью страха и своей бейсбольной биты по имени Люсиль.'
        },
        { 
            id: 5, 
            title: 'Glenn Rhee', 
            initialColor: '#3D4D5C', 
            secondaryColor: '#1C1C1C', 
            imageUrl: glenn,
            description: 'Бывший разносчик пиццы, ставший сердцем группы. Его находчивость и оптимизм не раз спасали жизни в самых безнадежных ситуациях.'
        },
        { 
            id: 6, 
            title: 'Maggie Greene', 
            initialColor: '#556B2F', 
            secondaryColor: '#2E3B1B', 
            imageUrl: maggie,
            description: 'Сильная и волевая женщина, прошедшая через невосполнимые потери и ставшая расчетливым лидером Хиллтопа.'
        },
    ]
};

export const projects: Project[] = [
    boys,
    invincible,
    walkingDead
];