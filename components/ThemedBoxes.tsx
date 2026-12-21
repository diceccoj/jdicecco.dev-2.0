import { Skill } from '@/data/component-data/skills';
import { bgThemeMap, borderThemeMap, ThemeColor } from "@/data/theme";
import Image from "next/image";
import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { StyledBtn } from './ClientComponents';
import { TbExternalLink } from 'react-icons/tb';



// divs with specific themed poroperties
interface ThemedDivProps extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>  {
  color?: ThemeColor;
}

export const ThemedDiv = ({color='gray', className='', ...baseProps}: ThemedDivProps) => {
  return (
    <div 
      className={`${className} ${bgThemeMap[color].main} ${borderThemeMap[color].accent} p-2 text-white rounded-lg shadow-md  border-l-14 lg:border-l-20`}
      {...baseProps}
    />
  );
}




// a special kind of themed div with set properties for a title, desciption, thumnail, and other properties
export interface DetailedDivProps {
  color?: ThemeColor;
  className?: string;
  title?: string;
  subtitle?: string;
  description?: string | string[];  // string arrays should be represented as bullet points
  logo?: string; // displayed in top-left corner
  thumbnail?: string; // path in public directory
  skills?: Skill[];  // pass either a list of icons from react-icons or links to images in the public directory
  pageLink?: string; // link to corresponding page
  pageLinkText?: string; // button text
  pageLinkColor?: ThemeColor;
  pageLinkIcon?: ReactNode;
}

const defaultPageLinkIcon = <TbExternalLink />

export const DetailedDiv = ({ color='gray', className="", title, subtitle, description="", logo, thumbnail, skills, 
                              pageLink, pageLinkText="Learn More", pageLinkColor='gray', pageLinkIcon=defaultPageLinkIcon, }: DetailedDivProps) => {



  return (
    <ThemedDiv
      color={color}
      className={`${className} flex flex-col gap-x-2 `}
    >
      <div className="flex flex-1 flex-col my-1">
        { title && (
          <div className="w-full my-2  folding-flex-box  gap-x-2">
            <div className='w-full flex  my-1 gap-x-2'>
              { logo && (
                <Image
                  src={logo}
                  alt="Logo"
                  height={100}
                  width={100}
                  className="h-full max-h-10 w-auto rounded-xs my-auto"
                />
              ) }
              <h1>{title}</h1>
            </div>
            {
              pageLink && (
                <StyledBtn icon={pageLinkIcon} onClick={pageLink} className='lg:ml-auto w-full lg:w-50 lg:my-auto '>
                  {pageLinkText}
                </StyledBtn>
              )
            }
          </div>
        ) }
        { subtitle && <h2 className='my-2'>{title}</h2> }
        { // either a set of bullet points (string array) or just a bulk paragraph
          (typeof(description) === 'string')
          ? description
          : (
            <ul className="list-inside list-disc">
              {description.map((point, idx) => <li className='mb-1' key={idx}>{point}</li>)}
            </ul>
          )
        }
        { thumbnail && (
            <Image
              src={thumbnail}
              height={1000}
              width={1000}
              alt={"Picture"}
              className="aspect-auto w-full rounded-sm my-2"
            />
          ) 
        }
      </div>
      { skills && (
          <div className="flex flex-wrap mt-2 gap-y-1 justify-center ">
            {
              skills.slice(0, 4).map((sk, idx) => (   // only show the first four skills on frontpage
                <div key={idx} className="text-bubble text-foreground text-sm! items-center flex! gap-x-1 h-5 p-0.5 rounded-lg!">
                  { /* either display the image of the link provided or simply display the react icon */
                    (typeof(sk.src) === 'string')
                    ? <Image src={sk.src} width={30} height='30' alt="" className="h-full w-auto aspect-auto" />
                    : (typeof(sk.src) === 'function')
                    ? sk.src({})  // react icon function
                    : sk.src  // react icon component object
                  }
                  <p>{sk.label.toUpperCase()}</p>
                </div>
              ))
            }
          </div>
        )
      }
    </ThemedDiv>
  )
}