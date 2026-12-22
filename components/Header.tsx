"use client";

import { screenWidthCategories } from '@/data/client';
import { useEffect, useRef, useState } from 'react'
import { Button, ThemeToggle } from './ClientComponents';
import { GiHamburgerMenu } from 'react-icons/gi';
import { useRouter } from 'next/navigation';


interface HCProps {
  onBtnClick?: () => void;   // function that runs when any category button is clicked
}

const HeaderCategories = ({onBtnClick}: HCProps) => {

  const router = useRouter();

  // scroll to element with specified id (used over refs because implementation was easier in this case)
  // each major category will have the specified id passed
  async function scrollToElement(id: string) {

    if (onBtnClick) onBtnClick();

    await router.push("/");  // ensure user is on front page
    setTimeout(() => {
    const element = document.getElementById(id);

      if (element != null) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 1000);
  }
  
  return (
    <>
        <p className=" text-center shadow-md cursor-pointer text-bubble-purple" onClick={() => scrollToElement('work')} >Work</p>
        <p className=" text-center shadow-md cursor-pointer text-bubble-blue" onClick={() => scrollToElement('websites')}>Websites</p>
        <p className=" text-center shadow-md cursor-pointer text-bubble-pink" onClick={() => scrollToElement('ml-dataanalysis')}>ML / Data Analysis</p>
        <p className=" text-center shadow-md cursor-pointer text-bubble-indigo" onClick={() => scrollToElement('games')}>Games</p>
        <p className=" text-center shadow-md cursor-pointer text-bubble-teal" onClick={() => scrollToElement('volunteering')}>Volunteering</p>
    </>
  );
}

const Header = () => {

  const router = useRouter();

  const [hamburgerToggled, setHamburgerToggled] = useState(false);
  const hamburgerMenu = useRef<HTMLDivElement>(null);  // the actual menu that appears when clicking the hamburger menu

  const [headerMenu, setHeaderMenu] = useState<'spread-out' | 'collapsable' | null>(null);

  // large computer screens will see all the categories horizontally, mobile will have a header menu
  useEffect(() => {
    const onWindowResize = () => {
      if (window && window.innerWidth > 0) {
        if (window.innerWidth > screenWidthCategories.lg) {
          setHeaderMenu('spread-out')
        } else {
          setHeaderMenu('collapsable')
        }
      }
    }

    onWindowResize(); // call on page load

    window.addEventListener('resize', onWindowResize); // trigger again every time the window is resized

  }, [])


  // force the toggle to close if on mobile
  const onHeaderBtnClick = () => {
    setHamburgerToggled(false);
  }

  // set the hamburger menu to close when clicked outside of it
  function useOnClickOutside<T extends (HTMLDivElement | null)>(ref: React.RefObject<T>, handler: () => void) {
    useEffect(() => {
      const listener = (e: MouseEvent) => {
        if (!ref.current || ref.current.contains(e.target as Node)) return;
        handler();
      };
      document.addEventListener("mousedown", listener);
      return () => document.removeEventListener("mousedown", listener);
    }, [ref, handler]);
  }
  useOnClickOutside(hamburgerMenu, () => setHamburgerToggled(false))

  return (
    <div className="flex w-full h-14 py-2 px-5 text-xl font-bold items-center sticky top-0 left-0 gap-x-1 z-10">
      <p className="text-bubble cursor-pointer" onClick={() => {router.push("/")}}>Jonathan DiCecco</p>
      {
        (headerMenu === 'spread-out') 
          ? ( 
          <div className="flex ml-auto paragraph-box rounded-full ">
            <HeaderCategories onBtnClick={onHeaderBtnClick} />
          </div>
        ) : ( // small screens will have a hamburger button
          <>
            <Button 
              className="paragraph-box  rounded-full ml-auto p-2 cursor-pointer" 
              onClick={() => setHamburgerToggled((mode) => !mode) /* flip the toggle */}
            >
              <GiHamburgerMenu />
            </Button>
            { 
              hamburgerToggled && (
                <div 
                  ref={hamburgerMenu} 
                  className="flex flex-col paragraph-box-rnd py-3 gap-y-1 absolute right-5 top-14"
                >
                  <HeaderCategories  onBtnClick={onHeaderBtnClick} />
                </div>
              )
            }
          </>
        )
      }
      <ThemeToggle />
    </div>
  )
}

export default Header