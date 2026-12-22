import RevealOnScroll, { StyledBtn } from '@/components/ClientComponents';
import { DetailedDiv, DetailedDivProps } from '@/components/ThemedBoxes';
import { pageInfo } from '@/data/component-data/page-info';
import { workEntries } from '@/data/component-data/work-info';
import Image from 'next/image';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { IoMdDocument } from 'react-icons/io';

const TopGraphic = () => {
  return (
    <RevealOnScroll className='folding-flex-box items-center gap-x-2 gap-y-5'>
      <Image
        src={'/site/portrait.png'}
        width={300}
        height={300}
        alt={'portrait.png'}
        className='paragraph-box rounded-full p-2 my-auto'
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
          <StyledBtn color='indigo' className='flex-1' icon={<IoMdDocument />} onClick={'./resume.pdf'}>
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
const CardDisplay = ({ groupKey, title, className = 'lg:columns-2', cardData }: CDProps) => {
  return (
    <>
      <RevealOnScroll className='mt-30'>
        <h1 id={groupKey} className='mx-auto title-box font-bold text-4xl! p-2'>{title}</h1>
      </RevealOnScroll>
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

  // takes the page details objects and extracts the frontpage-relevant information
  const extractLandingPageFromPageDetails = (key: string): DetailedDivProps => {
    const page = pageInfo[key];

    const frontPageProps: DetailedDivProps = {
      color: page.frontpageDivColor,
      className: '',
      title: page.title,
      description: page.shortDescription,
      logo: page.logo,
      thumbnail: page.thumbnail,
      skills: page.skills,
      pageLink: `/${key}`,
      pageLinkColor: (page.frontpageDivColor !== 'gray') ? 'gray' : 'teal',
    };

    return frontPageProps;
  }

  // using page keys to grab information from the page info dictionary
  const websites = ['geckode', 'art-portfolio', 'initial-startpage'].map(extractLandingPageFromPageDetails);

  const ml = ['mindmender-ai', 'deltahacksxi', 'flight-data-ml'].map(extractLandingPageFromPageDetails);

  const games = ['cells-at-war', 'deltahacksxii', 'tier-it', 'tetris'].map(extractLandingPageFromPageDetails);

  const volunteering = ['computer-science-society', 'ontario-universities-fair'].map(extractLandingPageFromPageDetails);

  return (
    <>
      <TopGraphic />
      <CardDisplay groupKey='work' title='Work Experience'  cardData={workEntries} />
      <CardDisplay groupKey='websites' title='Websites'  cardData={websites} />
      <CardDisplay groupKey='ml-dataanalysis' title='ML / Data Analysis'  cardData={ml} />
      <CardDisplay groupKey='games' title='Games'  cardData={games} />
      <CardDisplay groupKey='volunteering' title='Volunteering'  cardData={volunteering} />
    </>
  );
};

export default MainPage;
