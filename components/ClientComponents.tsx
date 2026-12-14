"use client";
import { ButtonHTMLAttributes, DetailedHTMLProps, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { FaSun } from "react-icons/fa";
import { FaMoon } from "react-icons/fa6";



// a button that switches the theme between light and dark
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button 
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="paragraph-box rounded-full  cursor-pointer"
    >
      {
        (resolvedTheme === "dark") 
          ? <FaSun />
          : <FaMoon />
      }
    </button>
  );
}



export const Button = (props: DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>) => (
  <button {...props}/>
)
