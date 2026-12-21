import { DetailedDivProps } from '@/components/ThemedBoxes';
import { cherwellSkill, cSharpSkill, excelSkill, flaskSkill, nextJSSkill, powerAutomateSkill, powerBISkill, pythonSkill, reactSkill, sqlSkill, unitySkill, vbaSkill } from './skills';


export interface WorkInfo extends DetailedDivProps { };


export const workEntries: WorkInfo[] = [
  {
    title: "Toolset Software Developer",
    subtitle: "ATS Corporation",
    logo: "/work/ats.png",
    color: 'teal',
    description: [
      "Created automated tools for employees from scratch using Next.js and Flask, decreasing task duration by 20-30% by optimizing tedious processes and adding quality-of-life features for users.",
      "Optimized the development experience of company tools using artificial intelligence, drastically speeding up development times and cutting out hours of mundane tasks",
      "Led meetings with younger software developers where I taught them important concepts and ideas for a full-stack web application to ensure the upmost quality of the tools when published"
    ],
    skills: [
      nextJSSkill, flaskSkill, pythonSkill, reactSkill, excelSkill,
    ],
  },
  {
    title: "Data Support",
    subtitle: "ATS Corporation",
    logo: "/work/ats.png",
    color: 'blue',
    description: [
      "Used VBA and Excel to create toolsets for other employees and customers to use",
      "Used Python/Pandas to data mine information from APIs and Excel files to export into combined view for project managers to use",
      "Worked directly with software developers to create responsive and dynamic Excel workbooks with VBA",
      "Used Power Query to pull and manipulate data for Excel toolsets to use",
    ],
    skills: [
      pythonSkill, vbaSkill, excelSkill,
    ],
  },
  {
    title: "IT Cherwell Admin",
    subtitle: "CAA Insurance",
    logo: "/work/CAA.png",
    color: "indigo",
    description: [
      "Used Cherwell Client to access various databases for the company,including incident tickets and server databases.",
      "In charge of a number of cleanup tasks in the server management database, including talking to fellow employees to identify security information of servers.",
      "Responsible for testing an employee onboarding form, resulting in me finding many bugs for the team.",
    ],
    skills: [
      cherwellSkill, sqlSkill, powerBISkill, excelSkill
    ],
  },
  {
    title: "Game Programmer",
    subtitle: "George Brown College",
    logo: "/work/george_brown.png",
    color: 'pink',
    pageLink: '/cells-at-war',
    description: [
      "Created an educational game in Unity and C# by implementing assets and code",
      "Developed user interface, and incorporated additional features to allow for informative/engaging game play",
      "Worked with designers and artists to create and implement assets into the game.",
      "Translated visual ideas into code and ensure that all coding operates appropriately",
    ],
    skills: [
      cSharpSkill, unitySkill,
    ],
  },
  {
    title: 'Data Analyst',
    subtitle: 'Clearbox Retail',
    logo: '/work/clearbox.png',
    color: 'gray',
    description: [
      "Utilized Sobey’s IRI data, Walmart Retail Link, and the Metro Power Automate to download those CSV files",
      "Used Python to convert those files to their proper Excel format, and then uploaded the data to a cloud for them to be visualized for easier understanding.",
      "Also gained training in PowerBI near the end of my contract.",
    ],
    skills: [
      pythonSkill, powerAutomateSkill, excelSkill
    ],
  }
];