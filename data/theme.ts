
// maps the custom CSS colors into a map so that certain themed component can be passed a simple color and the rest of styling can be handled separately

export type ThemeColor = 'purple' | 'indigo' | 'blue' | 'teal' | 'pink' | 'gray';

export const bgThemeMap: Record<ThemeColor, Record<'main' | 'accent', string>> = {
  'gray': { main: "bg-theme-gray", accent: "bg-theme-gray-alt" },
  'purple': { main: "bg-theme-purple", accent: "bg-theme-purple-alt" },
  'pink': { main: "bg-theme-pink", accent: "bg-theme-pink-alt" },
  'blue': { main: "bg-theme-blue", accent: "bg-theme-blue-alt" },
  'teal': { main: "bg-theme-teal", accent: "bg-theme-teal-alt" },
  'indigo': { main: "bg-theme-indigo", accent: "bg-theme-indigo-alt" },
}


export const borderThemeMap: Record<ThemeColor, Record<'main' | 'accent', string>> = {
  'gray': { main: "border-theme-gray", accent: "border-theme-gray-alt" },
  'purple': { main: "border-theme-purple", accent: "border-theme-purple-alt" },
  'pink': { main: "border-theme-pink", accent: "border-theme-pink-alt" },
  'blue': { main: "border-theme-blue", accent: "border-theme-blue-alt" },
  'teal': { main: "border-theme-teal", accent: "border-theme-teal-alt" },
  'indigo': { main: "border-theme-indigo", accent: "border-theme-indigo-alt" },
}
