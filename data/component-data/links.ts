

// each page may link certain websites (i.e github repo, website link)
// the logos/theming are standardized here



export interface Link {
  src: LinkSource;
  link: string;
}

export interface LinkSource {
  title: string;
  src: string;
}



export const githubSource: LinkSource = {
  title: "GitHub",
  src: "/logos/github.png"
}

export const websiteSource: LinkSource = {
  title: "Website",
  src: "/logos/website.png",
}

export const downloadSource: LinkSource = {
  title: 'Download',
  src: "/logos/download.png"
}
