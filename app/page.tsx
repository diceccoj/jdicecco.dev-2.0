import RevealOnScroll, { StyledBtn } from '@/components/ClientComponents';
import { DetailedDiv, DetailedDivProps } from '@/components/ThemedBoxes';
import { workEntries } from '@/data/component-data/work-info';
import Image from 'next/image';
import { FaGithub, FaLinkedin, FaPython } from 'react-icons/fa';
import { IoMdDocument } from 'react-icons/io';

const TopGraphic = () => {
  return (
    <RevealOnScroll className='folding-flex-box items-center gap-x-2 gap-y-5'>
      <Image
        src={'/site/portrait.png'}
        width={300}
        height={300}
        alt={'portrait.png'}
        className='paragraph-box rounded-full p-2'
        loading='eager'
      />
      <div className='flex flex-col lg:max-w-200 gap-y-2'>
        <p className='paragraph-box-rnd'>
          Hi I'm Jonathan. I'm a 5th year computer science student at McMaster University. I love being able to create
          new things through coding experiences. Below you can see all the websites, games and projects I made where I
          was able to learn new tools, adapt to new situations, and create new software that solves real-world issues.
        </p>
        <div className='folding-flex-box w-full gap-2 '>
          <StyledBtn color='teal' className='flex-1' icon={<FaGithub />} onClick={'https://github.com/diceccoj'}>
            GitHub
          </StyledBtn>
          <StyledBtn
            color='blue'
            className='flex-1'
            icon={<FaLinkedin />}
            onClick={'https://www.linkedin.com/in/jonathan-dicecco-b9529a234/'}
          >
            LinkedIn
          </StyledBtn>
          <StyledBtn color='indigo' className='flex-1' icon={<IoMdDocument />} onClick={''}>
            Resume
          </StyledBtn>
        </div>
      </div>
    </RevealOnScroll>
  );
};

interface CDProps {
  groupKey: string; // the name of the data group
  title: string;
  className?: string;
  cardData: DetailedDivProps[];
}
const CardDisplay = ({ groupKey, title, className = 'columns-2', cardData }: CDProps) => {
  return (
    <>
      <h1 className='mx-auto text-bubble font-bold text-5xl! p-2'>{title}</h1>
      <RevealOnScroll className={`w-full gap-x-2 ${className}`}>
        { // map the card data into detailed div components
          cardData && cardData.map((cd, idx) => (
            <DetailedDiv key={idx} {...cd} className={`break-inside-avoid mb-2 ${cd.className}`} />
          ))
        }
      </RevealOnScroll>
    </>
  );
};

const MainPage = () => {

  // each category may need to cap the number of entries on the front page, thsi can be done here
  const workData = workEntries.slice(0, 5);

  return (
    <>
      <TopGraphic />
      <CardDisplay groupKey='work' title='Work Experience' className='columns-2' cardData={workData} />
    </>
  );
};

export default MainPage;
