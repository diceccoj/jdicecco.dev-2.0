// All page data will be defined here in interfaces for easy page construction

import { DetailedDivProps } from '@/components/ThemedBoxes';
import { ThemeColor } from '../theme';
import { awsSkill, collaborationSkill, cSharpSkill, cssSkill, djangoSkill, firebaseSkill, godotSkill, htmlSkill, javascriptSkill, leadershipSkill, mediapipeSkill, nextJSSkill, openAiSkill, pythonSkill, reactSkill, Skill, sqlSkill, streamlitSkill, teamworkSkill, typescriptSkill, unitySkill } from './skills';
import { downloadSource, githubSource, Link, websiteSource } from './links';


// general information for each page
export interface Page {
  title: string;
  shortDescription?: string | string[];
  longDescription?: string | string[];
  logo?: string; // for tiny top-left photo
  thumbnail?: string;   // larger image used as top graphic of subpages
  frontpageDivColor: ThemeColor;
  skills?: Skill[];
  pageDetails?: DetailedDivProps[];  // any div boxes that appear in the subpage go here
  media?: Media[];
  importantLinks?: Link[]; // any important links tied to page/project
}


export interface Media {
  src: string;
  description: string;
  isVideo?: boolean;   // assumes its an image otherwise
}






export const pageInfo: Record<string, Page> = {


  'geckode': {
    title: 'Geckode',
    shortDescription: "A block-coding website with live collaboration and a custom physics engine",
    longDescription: `This was my capstone project that I've done in a group. In the span of two semesters, we
                      made a block-coding website for users to create projects and learn how to code. This was built with a 
                      custom physics engine built using Phaser, and a live collaboration feature with a Y.js websocket.`,
    logo: '/pages/geckode/geckode-lizard.png',
    thumbnail: '/pages/geckode/0.png',
    frontpageDivColor: 'teal',
    skills: [
      nextJSSkill, djangoSkill, typescriptSkill, collaborationSkill, teamworkSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: [
          `Geckode lets the user code their game by dragging and dropping blocks into place, which builds game code for the user`,
          `Primarily an educational resource to help children get started on their coding journey`,
          `In addition, there are many quality of life features, particularly with movement and physics to make the coding experience easier for users`,
          `Has "Google Docs" styled live collaboration for multiple users to code on the same project`
        ],
        color: 'teal',
      },
      {
        title: "Accomplishments",
        description: [
          `We were able to make an interactive and educational tool to help children learn how to code`,
          `This was a fairly large project with a group, with strict deadlines and documentation that we completed on time`,
          `Our project fixed issues that were present in existing block-coding tools that give it a distinct set of features`,
          `Allowed users to create fun and interactive games and be able to share it using our platform`
        ],
        color: 'purple',
      },
    ],
    media: [
      { src: "/pages/geckode/demo.mp4", description: `A demo video that shows all the site's most impresive features`, isVideo: true },
      { src: "/pages/geckode/1.jpeg", description: `Our poster at the capstone fair for Geckode` },
      { src: "/pages/geckode/2.jpeg", description: `A live example of Geckode's live collaboration at work.` },
    ],
    importantLinks: [
      { src: websiteSource, link: "https://geckode.ca/playground-editor" },
    ],
  },




  'art-portfolio': {
    title: 'Art Portfolio',
    shortDescription: "A fullstack art portfolio I built for my sister, using React and Django.",
    longDescription: `This was the first full-stack website I made. I used React, Tailwind and Typescript for the frontend, since that's what I'm used to, and Django for the backend, as I wanted something that was easy enough to start with while also giving me a sense of control. I made this because my sister needed an art portfolio and I wanted to make a fullstack website. Our interests aligned, and this was the product!`,
    thumbnail: '/pages/art_portfolio/1.png',
    frontpageDivColor: 'purple',
    skills: [
      reactSkill, djangoSkill, awsSkill, pythonSkill, sqlSkill
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: `This art portfolio is mainly a way to display art, including setting a theme for every page and the ability to show multiple images per post, but most of the effort went behind the scenes. You can add posts, categories, delete/edit them too. And manage your personal information too. The information is stored on a PostgreSQL database and the images are stored on an AWS S3 bucket. I also made the database self-managing for storage 
                      efficiency. It will clear any unused images and compress them before uploading.`,
        color: 'purple',
      },
      {
        title: "Accomplishments",
        description: `This was my first fullstack application with a backend server and an SQL database. I was able to learn
                      to learn the basic concepts of a fullstack application through this app, which eventually led to me making more
                      sophisticated applications down the line, such as Geckode.`,
        color: 'blue',
      },
    ],
    media: [
      { src: "/pages/art_portfolio/1.png", description: `The top of a post-specific page. Other than the basics you can customize the background of it and if part of a category, will display posts belonging to that category on the bottom (not in frame). If there are multiple photos associated with the post, they will be displayed in a gallery below.` },
      { src: "/pages/art_portfolio/2.png", description: `A category view. Displays all posts in category.` },
      { src: "/pages/art_portfolio/3.png", description: `Ganeral artist information and home-screen theme in admin portal.` },
      { src: "/pages/art_portfolio/4.png", description: `The create-post page in the admin portal.` },
      { src: "/pages/art_portfolio/5.png", description: `The create-category page in the admin portal.` },
      { src: '/pages/art_portfolio/video.mp4', description: `Demo video`, isVideo: true },
    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/diceccoj/art-portfolio" },
    ],
  },



  'initial-startpage': {
    title: 'Initial Startpage',
    shortDescription: "A small custom start page for your browser with custom styling. Made using HTML, Javascript and CSS",
    longDescription: `Initial is a startpage I made to use on your browser. I found that each extension or website I found was missing something or had something that bothered me, so after I made my first website, I decided to use what I learned to make a startpage myself`,
    logo: '/pages/initial/initial.png',
    frontpageDivColor: 'blue',
    skills: [
      htmlSkill, cssSkill, javascriptSkill
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: [
          `Initial is a simple startpage to set as the default landing page on browser startup`,
          `Right now, it has 3 different widgets, which tell the time, check the weather, and provide hyperlinks to your favourite social media sites.`,
          `You can change the widget orientation, the widget color (which saves on browser reset), the background theme using Unsplash API, and the weather location with OpenWeather API.`
        ],
        color: 'purple',
      },
      {
        title: "Accomplishments",
        description: [
          `This was the first time I delved heavily into Javascript, as before I primarily stuck to CSS.`,
          `Whether it be adding the light and dark mode toggle, disappearing divs off of a button click, or implementing APIs, this project felt a lot more focused towards Javascript, 
          which I really liked and value the things I learned.`,
          `I made a website before, but I followed a template and made mistakes at the sacrifice of code cleanliness. 
          This project feels a lot more personal as I wanted to make something to do in my everyday life.`
        ],
        color: 'blue',
      },
    ],
    media: [
      { src: "/pages/initial/1.png", description: `Initial in dark mode using the center orientation.` },
      { src: "/pages/initial/2.png", description: `Initial in the light mode with a Hawaii background theme and a left orientation.` },
    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/diceccoj/initial" },
      { src: websiteSource, link: "https://diceccoj.github.io/initial/" },
    ],
  },




  'tier-it': {
    title: 'Tier It',
    shortDescription: `An online game to play with your friends where you choose a topic and rank each other 
                        on who fits the best! Made using the Godot game engine and uses Google Forebase as the database`,
    longDescription: `Tier it is my first original game made by myself. It takes the concept of a tier list, a way of categorizing 
                      certain things in a topic from best to worst, and turns it into a fun game to play with your friends. Though I certainly have my fun with this game, 
                      there is a lot that goes on under the surface to make this game work`,
    logo: '/pages/tier_it/tier_it.png',
    thumbnail: '/pages/tier_it/Title.png',
    frontpageDivColor: 'indigo',
    skills: [
      godotSkill, firebaseSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: `Tier it uses Godot as the game engine along with Firebase as the online database to create a fully-fledged online experience! Players can make a group 
          (called a room in this game), choose a category, and rank eachother! There's also many features for group management such as an admin and player management system.`,
        color: 'teal',
      },
      {
        title: "Accomplishments",
        description: [
          `Tier it was my first major project for video games where I wasn't contracted.`,
          `Every asset, other than a few royalty free ones such as music and backgrounds was made by me.`,
          `I loved programming in Godot as it opened my eyes to a new game engine and let me apply my knowledge from other platforms such as Unity and apply it to something new.`,
          `It wasn't easy, as Godot is still pretty niche and thus didn't have the best tools to work with Firebase, but I pushed through and made a beautiful end product that is 
          both reliable and fairly efficient.`
        ],
        color: 'purple',
      },
    ],
    media: [
      { src: "/pages/tier_it/video.mp4", description: `Demo video showing the games features`, isVideo: true, },
      { src: "/pages/tier_it/1.png", description: `This is where you create a room. You give the room a unique name and a code to keep the room exclusive to mutual friends` },
      { src: "/pages/tier_it/2.png", description: `The main menu after you log in. You can go to active lists (lists in mid-ranking), inactive lists (already completed), or you can change your avatar.`, },
      { src: "/pages/tier_it/3.png", description: `The active lists section, you can either vote on a list or view the rankings.`, },
      { src: "/pages/tier_it/4.png", description: `The ranking screen. You rank everyone from best to worst.`, },
      { src: "/pages/tier_it/5.png", description: `The actual tier list that grabs everyone's total points and ranks them accordingly`, },

    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/diceccoj/tier-it" },
      { src: downloadSource, link: "https://github.com/diceccoj/tier-it/releases" },
    ],
  },






  'cells-at-war': {
    title: 'Cells At War Vs. Diabetes',
    shortDescription: `A game made for children to help educate children about diabetes, which I made in a joint collaboration between McMaster University and George Brown College`,
    longDescription: `Cells at War vs Diabetes is a game I made with my work experience at George Brown. During this experience, I was in charge of adding new components and UI elements 
                      to a prestablished base for a game. Particularily, I added the food function to the game on top of creating the base for the character selector. In addition, 
                      I designed selection menus for both.`,
    logo: '/pages/diabetes_game/diabetes_game.png',
    thumbnail: '/pages/diabetes_game/1.png',
    frontpageDivColor: 'pink',
    skills: [
      cSharpSkill, unitySkill, collaborationSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: `This game mimics the bloodstream of an average human. First representing a diabetes-free person, then a type 1, type 2, and adds new features to the game such as implementing exercise. 
                      Though the features I was responsible for are available from the beginning.`,
        color: 'purple',
      },
      {
        title: "Accomplishments",
        description: [
          `This was the first professional project I participated in and I am proud of the result.`,
          `The base of the game, at first, was hard to maintain attention or give much sense of reward, which are important factors to consider when making a game for children`,
          `By the end, the game's main issues, that being going for long periods of time without any actions, now has a ton of activity and info to learn about while still being approachable to children.`
        ],
        color: 'pink',
      },
    ],
    media: [
      { src: "/pages/diabetes_game/2.png", description: `The food selector in which you choose two foods of each category. This was my main contribution to the project`, },
      { src: "/pages/diabetes_game/3.png", description: `The main game. The purple bar on the side pulls up the food panel where you can click each food to eat, which I implemented myself.`, },
      { src: "/pages/diabetes_game/4.png", description: `The "Expert Deck", which shows the more specific details about diabetes.`, },
      { src: "/pages/diabetes_game/5.png", description: `The Character Selector in which I was a part of making.`, },

    ],
    importantLinks: [
      { src: githubSource, link: "https://cellsatwar-documentation.vercel.app/advanced/diabetes" },
    ],
  },






  'tetris': {
    title: 'Tetris',
    shortDescription: `My first unity project! This is a clone of the original Tetris game, complete with block ghosting and score counting`,
    longDescription: `My first game that I made as a side project was a small recreation of Tetris. The concept is pretty simple, place blocks 
                      at the bottom, if you fill a horizontal line, you clear the line, and you have to try to go as long as possible without reaching the top.`,
    logo: '/pages/tetris/tetris.png',
    thumbnail: '/pages/tetris/1.png',
    frontpageDivColor: 'teal',
    skills: [
      cSharpSkill, unitySkill
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: [
          `This is a basic Tetris game with all the basic features. You get 1000 points for each line cleared, and you get a gameover when you reach the top.`,
          `You can rotate and move blocks, in addition to fastfalling. I also implemented ghost blocks at the lowest possible 
          point to show you where the block will land.`
        ],
        color: 'purple',
      },
      {
        title: "Accomplishments",
        description: [
          `Tetris was my first game a programmed and though I've accomplished much more since then, I learned a lot of valuable things.`,
          `There was a lot of complicated logic such as how to rotate blocks, as each shape consists of 4 individual block elements that are 
          repositioned, and how to predict where the block will fall with the ghost shapes.`,
        ],
        color: 'teal',
      },
    ],
    media: [
      { src: '/pages/tetris/tetris.mp4', description: 'Demo video', isVideo: true }
    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/diceccoj/tetris_unity" },
    ],
  },


  'deltahacksxi': {
    title: 'Deltahacks XI - NδtHacked',
    shortDescription: `Made during the Deltahacks XI Hackathon - An AI-based security suite to promote internet safety`,
    longDescription: `This page details my second Hackathon experience, this time with DeltaHacks. With this hackathon, 
                      my group and I were able to make an AI-powered security suite that will help you make your internet 
                      habits more secure on top of providing many services to check your privacy. We built this project 
                      primarily with Python and it's tools such as streamlit for the frontend, but we also used react 
                      to make our custom components.`,
    logo: '/pages/deltahacksxi/deltahacksxi.png',
    thumbnail: '/pages/deltahacksxi/0.png',
    frontpageDivColor: 'indigo',
    skills: [
      pythonSkill, reactSkill, streamlitSkill, collaborationSkill, teamworkSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: [
          `NδtHacked provides many services for the user's disposal.`,
          `First, you can input your email address to check if that address has been part of a data breach. If so, it will 
          list those breaches out for you, along with providing a button to learn more, which uses Cohere AI to describe 
          the data breach to you.`,
          `Includes a password manager which uses Cohere to make a random password that uses key words rather than random 
          letters to make it easier to remember.`,
          `Includes a tab that uses Google's list of safe websites to determine if a URL you received is safe.`,
          `The last tab will store files for you and encrypts them after upload. You can then take back the file 
          and the website will decrypt it for you.`,
        ],
        color: 'teal',
      },
      {
        title: "Accomplishments",
        description: [
          `Our initial ideas for the website was small but after a lot of work, we kept making ideas and added more. 
          We made a website that does a million things in one and made those features of high quality.`,
          `A good example of this is that we all know of tools that tell you if your email has been pwned but 
          we came up with the idea to use AI to describe the breach to you on our own, which I think made some points for creativity!`,
          `We also managed to inject our custom react components into our streamlit application, which though it doesn't sound 
          impressive, with little documentation and incredibly outdated tools was arguably one of the hardest parts about the 
          project (using streamlit in our project left us eligible for a prize, which is why we insisted on using it).`
        ],
        color: 'blue',
      },
      {
        title: "Next Steps",
        description: `There were a few bugs with the scaling of some of out custom buttons in the code but other than that, 
                      I think streamlit actively limits creativity since it is heavily sandboxed. With a prize behind it 
                      or not I think we're better off not using it next time.`,
        color: 'gray',
      },
    ],
    media: [
      { src: '/pages/deltahacksxi/1.png', description: 'The first page of NδtHacked, which gives you a quiz and ranks your privacy habits on a scale from 0-100' },
      { src: '/pages/deltahacksxi/2.png', description: 'The data breach checker. After clicking on "Inspect Threat", you are given a detailed explanation of the breach thanks to Cohere AI.' },
      { src: '/pages/deltahacksxi/3.png', description: 'A simple password generator and manager. Will use AI to generate memorable passwords for you.' },
      { src: '/pages/deltahacksxi/4.png', description: 'A vault for you to store/encrypt files.' },

    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/GuneevArora/DeltaHacksXI" },
    ],
  },



  'deltahacksxii': {
    title: 'Deltahacks XII - Olympiknights',
    shortDescription: `Made during the Deltahacks XII Hackathon - A video game where you compete by completing exercises!`,
    longDescription: `This page details my third Hackathon experience, this time with DeltaHacks. I worked with a group of four 
                      to create a game within 24h which has two players face off to deploy troops to attack the other player's 
                      tower. But in order to place troops, you have to do a certain exercise!`,
    thumbnail: '/pages/deltahacksxii/deltahacksxii.png',
    frontpageDivColor: 'blue',
    skills: [
      godotSkill, pythonSkill, mediapipeSkill, teamworkSkill, collaborationSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: [
          `Two towers are placed on opposite sides of the field`,
          `Users must place a troop by exercising in order to take down the other player's tower`,
          `Certain exercises are mapped to specific troops`,
          `Uses Google's Mediapipe API to mount an LLM to detect body movement.`,
        ],
        color: 'pink',
      },
      {
        title: "Next Steps",
        description: `With the strict time limit, there were a few bug fixes and quality-of-life improvements that could not 
                      be implemented in time. Such as being able to detect both players with one camera, or fleshing out some 
                      troop animations, something that the group aims to fix in the future.`,
        color: 'gray',
      },
      {
        title: "Accomplishments",
        description: [
          `Made a fun, interactive game that incorporates an AI model as an actual feature rather than a crutch`,
          `Our group was able to successfully make this game within a 24 hour period`,
          `We were able to use the results of the Mediapipe API, and detect when a user is performing an exercise.`,
          `We used a UDP server to make a "bridge" between Python and GDScript to make effective cross-language scripting`
        ],
        color: 'indigo',
      },
    ],
    media: [
      { src: '/pages/deltahacksxii/video.mov', description: 'Demo video', isVideo: true }
    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/diceccoj/deltahacks-12" },
    ],
  },



  'mindmender-ai': {
    title: 'GDSC Hackathon - Mindmender AI',
    shortDescription: `Details of my group's hackathon project which led us to a placement as a finalist! A temporary service to recommend resources for users during a mental health crisis.`,
    longDescription: `This page goes over my first experience at a Hackathon, in which my group placed as finalists in our category, 
                      which was to use some of Google's technologies to make an app that supports those with mental health needs. 
                      This was certainly an interesting experience as we had to make such a complicated project in a short amount 
                      of time. Nonetheless, I am proud of what our group made, which we call MindMenderAI!`,
    logo: '/pages/mindmender_ai/gdsc.png',
    thumbnail: '/pages/mindmender_ai/1.png',
    frontpageDivColor: 'blue',
    skills: [
      pythonSkill, openAiSkill, firebaseSkill, streamlitSkill, teamworkSkill, collaborationSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: [
          `MindMenderAI uses ChatGPT as a temporary mental health support system.`,
          `Using the API, we were able to configure ChatGPT to answer questions 
          specifically about Mental Health issues and forward it to our frontend website.`,
          `We were able to have ChatGPT respond to the user's issues in a calm manner, 
          recommend nearby places to rewind (sorted based on rating) by communicating with Google Maps`,
          `Of course, one of the big issues of this bot would be people seeing this bot as a 
          replacement to real life services, so we had the bot frequently suggest seeking professional 
          help for serious situations.`
        ],
        color: 'indigo',
      },
      {
        title: "Accomplishments",
        description: [
          `This was a massive project for a day and a half, and I can safely say that my group did a very good job`,
          `We were able to make this chatbot work with the Python library we used for the frontend very smoothly.`,
          `With ChatGPT's, Google Map's, and Firebase's API, we were able to combine multiple services together 
          to make a cohesive experience`,
          `In addition to this, my group was able to communicate effectively, split up work, and combine our 
          efforts to make a fully-working product.`,
        ],
        color: 'teal',
      },
      {
        title: "Next Steps",
        description: [
          `Simply put, I think this website would've been much better if we had more time.`,
          `For one, our options were limited in what to use for our frontend as we only had 
          about a day and a half. We used Streamlit, which though it made setting up frontend very 
          fast, it blocked us from making more advanced features down the line`,
          `If this was a more sophisticated, serious project, more emphasis would be put on making
          the guardrails more strict to prevent this service from becoming a full replacement for 
          mental health services`
        ],
        color: 'gray',
      },
    ],
    media: [
      { src: '/pages/mindmender_ai/2.png', description: 'This is the login section which asks you to register, log in, or create a new password if you forgot it.' },
      { src: '/pages/mindmender_ai/3.png', description: 'The main menu after you log in. You can either sign out or delete your account.' },
      { src: '/pages/mindmender_ai/4.png', description: 'A simple chat with MindMenderAI, where it asks you to unwind somewhere before suggesting places via Google Maps.' },
      { src: '/pages/mindmender_ai/5.jpeg', description: "Us working hard (unfortunately I'm facing away from the camera)" },
      { src: '/pages/mindmender_ai/6.jpeg', description: "My team's badges for the event. My team was hard at work for the whole event and I highly recommend you look at their portfolios." },
      { src: '/pages/mindmender_ai/7.jpeg', description: "The event announcing us as a runner up! I'm proud at how far my team has come." },
    ],
    importantLinks: [
      { src: githubSource, link: "https://github.com/diceccoj/gdsc-2024" },
    ],
  },



  'flight-data-ml': {
    title: 'Flight Data Machine Learning Project',
    shortDescription: `Using PyTorch and ScikitLearn to create multiple machine learning models, predicting flight delays.`,
    longDescription: `This is a project I did for a class which used flight data from the U.S. Bureau of Transportation, matched with the 
                      corresponding weather information from the National Centers for Environmental Information to predict the delay of flights.`,
    logo: '/pages/flight_data_ml/python_ml.png',
    frontpageDivColor: 'pink',
    skills: [
      pythonSkill, collaborationSkill,
    ],
    pageDetails: [
      {
        title: "What does it do?",
        description: `My partner and I grabbed a year's worth of flight data from the U.S. Bureau of Transportation, which includes flight times, dates, 
                      origin and destination airports. We then matched this with the airports with a corresponding NCEI weather station and retrieved 
                      the weather information at the time of each flight. We then used this information to predict flight delays in minutes using linear 
                      regression, neural networks, XGBoost and Catboost.`,
        color: 'teal',
      },
      {
        title: "Next Steps",
        description: `The next step would be primarily optimizing the model further as it is far from perfect. The mean squared error is still relatively high.
                      Through our list pf experiments we know Catboost is the best on average, so any further experiments would primarily focus on that model. 
                      XGBoost is another model that performed quite well. Considering both of these models are gradient-boosting algorithms, it may be a topic worth exploring more.`,
        color: 'gray',
      },
      {
        title: "Accomplishments",
        description: [
          `We used Pandas, and Numpy to consolidate data from the NCEI, data mined using their provided API`,
          `We were successfully able to link the data from the two sources together through geographic information and pattern matching`,
          `We ran the data through 35 different experiments, optimizing by tuning model hyperparametres and data exclusions to test correlation`,
          `Through these methods, we optimzied our model by 20-30% compared to our original experiment.`,
        ],
        color: 'indigo',
      },
    ],
    media: [
      { src: '/pages/flight_data_ml/1.png', description: 'An example of the dataset used in this project. Data was divided between Time-Related, Location-Related, and Weather-Related, woth flight delay in minutes as the label.' },
      { src: '/pages/flight_data_ml/2.png', description: `The table showcasing the average MSE of all the experiments, testing each unique combination of dataset groups with 7 regression models.` },
      { src: '/pages/flight_data_ml/3.png', description: `Graph showcasing the MSE results. Catboost was on average the best model while also having good run time. Though a couple of experiments were won by Linear Regression` },
    ],
  },



  'computer-science-society': {
    title: 'Computer Science Society',
    shortDescription: `Discussing my time as a volunteer for McMaster's Computer Science Society`,
    longDescription: `During my time in CSS, I was involved in many things, including helping first year students, planning events, and
                      eventually working my way to one of the vice presidents of the club. This page goes over some of my work experience
                      over the course of three years.`,
    thumbnail: '/pages/computer-science-society/css.jpeg',
    frontpageDivColor: 'pink',
    skills: [
      leadershipSkill, teamworkSkill, collaborationSkill,
    ],
    pageDetails: [
      {
        title: "My Roles",
        description: [
          'Third Year Representative & First Year Mentor',
          'Event Logistics & Operations Lead',
          'Vice President of Events'
        ],
        color: 'blue',
      },
      {
        title: "Responsibilities",
        description: [
          `Mentored first year students to give advice and homework help as they ease into the program`,
          `Led help sessions for first year classes to help prepare students for upcoming exams`,
          `Helped budget locations, food, and budget for dozens of events over two years`,
          `Eventually leading my way to become a vice president, where I hired and managed a team to carry out fun
          and engaging events`
        ],
        color: 'teal',
      },
      {
        title: "Biggest Accomplishments",
        description: [
          `Mentored four first-year students and gave individual lessons to help them grasp at certain concepts`,
          `Worked with clubs such as the Game Development Club to host joint events, averaging an attendance of 30-50 people`,
          `Led, organized, and rented out a venue for a Faculty-Student mixer, which I hosted along with the computer science faculty`,
          `Organized multiple bonfire nights which required thorough booking with McMaster, planning snacks and activities, and 
          ensuring student safety from start to finish`,
        ],
        color: 'indigo',
      },
    ],
  },




  'ontario-universities-fair': {
    title: 'Ontario Universities Fair',
    shortDescription: `My volunteer experience working with the Ontario Universities Fair of 2026`,
    longDescription: `I took the opportunity to volunteer for the OUF in the Fall of 2026. This page will detail what I did, 
                      why I volunteered, and what experience I gained from it.`,
    thumbnail: '/pages/ontario-universities-fair/ouf.png',
    frontpageDivColor: 'purple',
    skills: [
      teamworkSkill, collaborationSkill,
    ],
    pageDetails: [
      {
        title: "Why did I volunteer?",
        description: `I wanted to help students with making the large decision of picking a university program. This opportunity was brought
                      up to me, and I was told that I would be a good fit, so I signed up. My goal was to inspire somebody to make 
                      a decision that was right for them, whether it was picking McMaster Computer Science as a program, or picking something
                      else instead.`,
        color: 'blue',
      },
      {
        title: "What did I learn?",
        description: [
          `Many of the students' thought processes, their worries and how it influences their decisions`,
          `I talked to some faculty members who volunteered, and learned about their views of computer science and why they pursued a career in it`,
          `Learned more about McMaster and the services they provide from other volunteers.`,
        ],
        color: 'teal',
      },
      {
        title: "What did I do?",
        description: [
          `Approached students and asked what they were insterested in and why`,
          `Educated people about McMaster, admission requirements and gave advice about how to approach supplementary exams`,
          `Told people about the McMaster Computer Science program, what you learn, and how they can design their curriculum down the road.`
        ],
        color: 'indigo',
      },
    ],
  },



}