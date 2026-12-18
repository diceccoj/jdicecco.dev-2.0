import RevealOnScroll, { StyledBtn } from '@/components/ClientComponents';
import { DetailedDiv, ThemedDiv } from '@/components/ThemedBoxes';
import Image from 'next/image';
import React from 'react'
import { FaGithub, FaLinkedin, FaPython } from 'react-icons/fa';
import { IoMdDocument } from 'react-icons/io';




const TopGraphic = () => {
  
  return (
    <RevealOnScroll className="folding-flex-box items-center gap-x-2 gap-y-5">
      <Image
        src={"/site/portrait.png"}
        width={300}
        height={300}
        alt={"portrait.png"}
        className="paragraph-box rounded-full p-2"
        loading="eager"
      />
      <div className="flex flex-col lg:max-w-200 gap-y-2">
        <p className="paragraph-box-rnd">
          Hi I'm Jonathan. I'm a 5th year computer science student at McMaster University. I love being able to create new things through coding experiences. Below you can see all the websites, games and projects I made
          where I was able to learn new tools, adapt to new situations, and create new software that solves real-world issues.
        </p>
        <div className="folding-flex-box w-full gap-2 ">
          <StyledBtn color='teal' className='flex-1' icon={<FaGithub />} onClick={"https://github.com/diceccoj"}>GitHub</StyledBtn>
          <StyledBtn color='blue' className='flex-1' icon={<FaLinkedin />} onClick={"https://www.linkedin.com/in/jonathan-dicecco-b9529a234/"}>LinkedIn</StyledBtn>
          <StyledBtn color='indigo' className='flex-1' icon={<IoMdDocument />} onClick={""}>Resume</StyledBtn>
        </div>
      </div>
    </RevealOnScroll>
  )
}




interface CDProps {
  groupKey: string;  // the name of the data group
  title: string;
  columnsClasses?: string;
}
const CardDisplay = ({groupKey, title, columnsClasses="columns-2"}: CDProps) => {
  return (
    <>
      <h1 className='mx-auto text-bubble font-bold text-5xl! p-2'>{title}</h1>
      <RevealOnScroll className="w-full flex flex-col">
        <div className={"w-full gap-x-2 " + columnsClasses}>
          <DetailedDiv
            color='indigo'
            title='Lorem Ipsum'
            subtitle='LoremIpsum 2'
            className='h-full mb-5 break-inside-avoid'
            description={["ahgfcyujtgfiykfgoityfkytuf", "asduyhfgauslhdgfkuysvdafluyyasvdf uyvjba sdcyua sdcasdc   asdcasdfasdiyuyfgsd fasdcasdugasdfgasdhfvoiasuydf", "sdouyasdd sys sys skuygsdnb "]}
            thumbnail={"/pages/diabetes_game/1.png"}
            logo="/work/ats.png"
            skills={[
              {label: 'python', src: <FaPython />},
              {label: 'typescript', src: '/logos/typescript.png'}
            ]}
          />
          <DetailedDiv
            color='indigo'
            title='Lorem Ipsum'
            className='h-full mb-5 break-inside-avoid'
                        thumbnail={"/pages/diabetes_game/1.png"}
            description="Lorem Ipsum is simply dummy text of tytfskdvfakysdvoalHVWDOIOYVASDLHDVKAfvkkytckyhe printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum."
          />
          <DetailedDiv
            color='indigo'
            title='Lorem Ipsum'
            className='h-full mb-5 break-inside-avoid'
            description="Lorem Ipsum is simply dummy text of tdguydsauygdsfyugdsfauygdfsagyudfsauygdsfauyghe printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum."
          />
        </div>
      </RevealOnScroll>
    </>
  )
}



const MainPage = () => {
  return (
    <>
      <TopGraphic />
    </>
  )
}

export default MainPage