import { bgThemeMap, borderThemeMap, ThemeColor } from "@/data/theme";
import Image from "next/image";
import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";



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
interface DetailedDivProps {
  color?: ThemeColor;
  className?: string;
  title?: string;
  subtitle?: string;
  description?: string | string[];  // string arrays should be represented as bullet points
  logo?: string; // displayed in top-left corner
  thumbnail?: string; // path in public directory
  skills?: ({src?: string | ReactNode, label: string})[];  // pass either a list of icons from react-icons or links to images in the public directory
}

export const DetailedDiv = ({color='gray', className="", title, subtitle, description="", logo, thumbnail, skills}: DetailedDivProps) => {



  return (
    <ThemedDiv
      color={color}
      className={`${className} flex flex-col gap-x-2 `}
    >
      <div className="flex flex-1 flex-col">
        { title && (
          <div className="w-full h-10 flex items-center gap-x-2">
            { logo && (
              <Image
                src={logo}
                alt="Logo"
                height={100}
                width={100}
                className="h-full w-auto rounded-xs"
              />
            ) }
            <h1>{title}</h1>
          </div>
        ) }
        { subtitle && <h2>{title}</h2> }
        { // either a set of bullet points (string array) or just a bulk paragraph
          (typeof(description) === 'string')
          ? description
          : (
            <ul className="list-outside">
              {description.map((point, idx) => <li key={idx}>{point}</li>)}
            </ul>
          )
        }
        { thumbnail && (
            <Image
              src={thumbnail}
              height={1000}
              width={1000}
              alt={"Picture"}
              className="aspect-auto w-full rounded-sm"
            />
          ) 
        }
      </div>
      { skills && (
          <div className="flex mt-2 gap-y-1 justify-center ">
            {
              skills.map((sk, idx) => (
                <div key={idx} className="text-bubble text-sm! items-center flex! gap-x-1 h-5 p-0.5 rounded-lg!">
                  { /* either display the image of the link provided or simply display the react icon */
                    (typeof(sk.src) === 'string')
                    ? <Image src={sk.src} width={30} height='30' alt="" className="h-full w-auto aspect-auto" />
                    : sk.src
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