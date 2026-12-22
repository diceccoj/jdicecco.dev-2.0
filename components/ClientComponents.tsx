"use client";
import { ButtonHTMLAttributes, DetailedHTMLProps, useEffect, useState, ReactNode, createRef, useMemo} from "react";
import { useTheme } from "next-themes";
import { FaSun } from "react-icons/fa";
import { FaMoon } from "react-icons/fa6";
import { bgThemeMap, borderThemeMap, ThemeColor } from "@/data/theme";
import { useRouter } from "next/navigation";
import { IoMdDocument } from 'react-icons/io';





// a button that switches the theme between light and dark
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button 
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="paragraph-box p-2 rounded-full  cursor-pointer"
    >
      {
        (resolvedTheme === "dark") 
          ? <FaSun />
          : <FaMoon />
      }
    </button>
  );
}




interface ROSProps {
  children?: ReactNode | null;
  className?: string;
}

//allows for any element to gradually appear on screen
const RevealOnScroll = ({ children, className }: ROSProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = createRef<HTMLDivElement>();

  const duration = "duration-1000"

  useEffect(() => {
    const scrollObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        scrollObserver.unobserve(entry.target);
      }
    });

    ref.current != null && scrollObserver.observe(ref.current);

    return () => {
      if (ref.current) {
        scrollObserver.unobserve(ref.current);
      }
    };
  }, []);

  const classes = `transition-opacity ${duration} 
        ${isVisible ? "animate animate-phase-in" : "opacity-0"}`;

  return (
    <div ref={ref} className={classes + " " + className}>
      {children}
    </div>
  );
};

export default RevealOnScroll;




export const Button = (props: DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>) => (
  <button {...props}/>
)


interface StyledBtnProps extends Omit<DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, 'onClick'>{
  color?: ThemeColor;
  icon?: ReactNode;
  onClick?: (() => void) | string;  // if strings are used, treat it as a link to route to
}


export const StyledBtn = ({ color='gray', icon, className, children, onClick, ...baseProps }: StyledBtnProps) => {

  const router = useRouter();

  const themeClasses = useMemo(() => 
    `${className ?? ''} flex gap-x-2 text-center justify-center items-center p-2 font-bold transition-all cursor-pointer shadow-lg ${bgThemeMap[color].main} text-white hover:brightness-110 active:brightness-90 border border-b-3 border-r-3 rounded-lg hover:border-b-2 hover:border-r-2 ${borderThemeMap[color].accent}`, 
  [color]);


  // onClick is either a function or a link to reroute to. Handle accordingly
  const handleClick = () => {
    if (!onClick) return;

    if (typeof(onClick) === 'string') {
      router.push(onClick);
    }
    else {
      onClick();
    }
  }
  
  return (
    <button
      className={themeClasses}
      onClick={handleClick}
      {...baseProps}
    >
      {icon}
      {children}
    </button>
  );
}

// the resume button needs the window object to properly route to the pdf, which requires client-side rendering
export const ResumeBtn = () => (
  <StyledBtn 
    color='indigo' 
    className='flex-1' 
    icon={<IoMdDocument />} 
    onClick={() => window.location.assign("/resume.pdf")}
  >
    Resume
  </StyledBtn>
);
