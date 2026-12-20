import { ReactNode } from 'react';
import { IconBaseProps } from 'react-icons';
import { AiFillOpenAI } from 'react-icons/ai';
import { BiLogoJavascript, BiLogoTypescript } from 'react-icons/bi';
import { FaAws, FaCss, FaGithub, FaMedal, FaPeopleCarryBox, FaPeopleGroup, FaPeopleLine, FaPython, FaReact, FaUnity } from 'react-icons/fa6';
import { IoLogoFirebase } from 'react-icons/io5';
import { MdHtml } from 'react-icons/md';
import { PiFileSqlFill, PiMicrosoftExcelLogo } from 'react-icons/pi';
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri';
import { SiDjango, SiFlask, SiGodotengine, SiMediapipe, SiNumpy, SiPandas, SiStreamlit } from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';

export type Skill = {
  src?: string | ReactNode | ((p: IconBaseProps) => ReactNode);
  label: string;
};

export const pythonSkill: Skill = {
  src: <FaPython />,
  label: 'python',
}

export const excelSkill: Skill  = {
  src: "/logos/excel.png",
  label: 'excel',
}

export const vbaSkill: Skill  = {
  src: "/logos/vba.png",
  label: 'visual basic',
}

export const cherwellSkill: Skill  = {
  src: "/logos/cherwell.png",
  label: 'cherwell',
}

export const sqlSkill: Skill  = {
  src: <PiFileSqlFill />,
  label: 'sql'
}

export const powerBISkill: Skill  = {
  src: '/logos/power-bi.png',
  label: 'power bi'
}


export const cSharpSkill: Skill  = {
  src: "/logos/Csharp.png",
  label: "C#",
}

export const unitySkill: Skill = {
  src: <FaUnity />,
  label: 'unity',
}

export const typescriptSkill: Skill = {
  src: <BiLogoTypescript />,
  label: "Typescript"
}

export const javascriptSkill: Skill = {
  src: <BiLogoJavascript />,
  label: "Javascript"
}

export const powerAutomateSkill: Skill = {
  src: "/logos/power_automate.png",
  label: 'Power automate'
}

export const nextJSSkill: Skill = {
  src: <RiNextjsFill />,
  label: "Next.js"
}

export const tailwindSkill: Skill = {
  src: <RiTailwindCssFill />,
  label: 'tailwind',
}

export const djangoSkill: Skill = {
  src: <SiDjango />,
  label: 'django',
}

export const reactSkill: Skill = {
  src: <FaReact />,
  label: 'React'
}

export const awsSkill: Skill = {
  src: <FaAws />,
  label: 'aws',
}

export const godotSkill: Skill = {
  src: <SiGodotengine />,
  label: 'godot',
}

export const firebaseSkill: Skill = {
  src: <IoLogoFirebase />,
  label: 'firebase',
}

export const streamlitSkill: Skill = {
  src: <SiStreamlit />,
  label: 'streamlit',
}

export const openAiSkill: Skill = {
  src: <AiFillOpenAI />,
  label: 'open ai',
}

export const numpySkill: Skill = {
  src: <SiNumpy />,
  label: 'numpy',
}

export const pandasSkill: Skill = {
  src: <SiPandas />,
  label: 'pandas',
}

export const mediapipeSkill: Skill = {
  src: <SiMediapipe />,
  label: 'mediapipe',
}

export const flaskSkill: Skill = {
  src: <SiFlask />,
  label: 'flask'
}

export const githubSkill: Skill = {
  src: <FaGithub />,
  label: 'GitHub',
}

export const htmlSkill: Skill = {
  src: <MdHtml />,
  label: 'html',
}

export const cssSkill: Skill = {
  src: <FaCss />,
  label: 'css',
}


export const leadershipSkill: Skill = {
  src: <FaMedal />,
  label: "Leadership"
}

export const teamworkSkill: Skill = {
  src: <FaPeopleGroup />,
  label: "Teamwork"
}

export const collaborationSkill: Skill = {
  src: <FaPeopleCarryBox />,
  label: "Collaboration"
}