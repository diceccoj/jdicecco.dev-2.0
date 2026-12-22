import RevealOnScroll from '@/components/ClientComponents';
import { DetailedDiv } from '@/components/ThemedBoxes';
import { Page } from '@/data/component-data/page-info'
import Image from 'next/image';



// use the page props to build a subpage


interface SubPageProps {
  page: Page
}

const SubPage = ({ page }: SubPageProps) => {
  return (
    <>
      <RevealOnScroll>
        <h1 className='title-box w-min'>{page.title}</h1>
        { page.skills && (
            <div className="w-full flex flex-wrap mt-5 gap-y-1 justify-center ">
              {
                page.skills.slice(0, 4).map((sk, idx) => (   // only show the first four skills on frontpage
                  <div key={idx} className="text-bubble text-foreground items-center flex! gap-x-1 h-5 rounded-lg!">
                    { /* either display the image of the link provided or simply display the react icon */
                      (typeof(sk.src) === 'string')
                      ? <Image src={sk.src} width={30} height='30' alt="" className="h-full w-auto aspect-auto" />
                      : (typeof(sk.src) === 'function')
                      ? sk.src({})  // react icon function
                      : sk.src  // react icon component object
                    }
                    <p className='text-lg! '>{sk.label.toUpperCase()}</p>
                  </div>
                ))
              }
            </div>
          )
        }
      </RevealOnScroll>
      <RevealOnScroll className='folding-flex-box gap-x-10 gap-y-3 items-center px-7'>
        { 
          page.thumbnail &&
            <Image
              src={page.thumbnail}
              alt='Thumbnail'
              height={500}
              width={500}
              className='max-h-56 w-auto paragraph-box p-2 rounded-md'
            />
        }
        <p className='paragraph-box-rnd h-min font-bold'>
          {page.longDescription}
        </p>
      </RevealOnScroll>
      <RevealOnScroll className='w-full gap-x-4 folding-columns'>
        {
          page.pageDetails?.map((pd, idx) => (
            <DetailedDiv {...pd} key={idx} className={`break-inside-avoid mb-2 ${pd.className}`} />
          ))
        }
      </RevealOnScroll>
      {
        page.media &&
        <>
          <RevealOnScroll>
            <h2 className='title-box text-3xl!'>Gallery</h2>
          </RevealOnScroll>
          <RevealOnScroll className='w-full flex flex-col gap-y-10'>
            {
              page.media.map((m, mIdx) => (
                <div key={mIdx} className={`w-full flex flex-col gap-x-5 items-center ${(mIdx %  2 === 1) ? "lg:flex-row-reverse" : "lg:flex-row" /* every row swaps orientation */}`}>
                  {
                    (m.isVideo) ? (
                      <video src={m.src} controls className='max-h-64 w-auto paragraph-box p-1.5 rounded-md' />
                    ) : (
                      <Image src={m.src} className='max-h-64 w-auto paragraph-box p-1.5 rounded-md' height={500} width={500} alt='Image'  />
                    )
                  }
                  <p className='paragraph-box-rnd h-min mt-2 font-bold'>
                    {m.description}
                  </p>
                </div>
              ))
            }
          </RevealOnScroll>
        </>
      }
    </>
  );
}

export default SubPage
