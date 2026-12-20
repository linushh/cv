export default {
  header: {
    language: 'Language',
    switchTheme: 'Switch theme',
  },

  common: {
    imageAlt: '{0} {1}',
    backToTop: 'Back to top',
    back: 'Back',
  },

  nav: {
    home: 'Home',
    skills: 'My Skills',
    projects: 'Projects',
    experience: 'Experience',
    menu: 'Menu',
  },

  home: {
    about: `Hi!
My name is Linus Håkansson and I am a passionate developer with a love for creating and exploring.

For almost two years I have been working as a C# .NET developer, focused mainly on C#, MVC, JavaScript and MariaDB/MySQL.

When I am not working on building websites, you will often find me at the gym or in some sports venue.

My journey in IT began when I was 14-15 years old and built my first computer at home together with my brother. Since then, I have been hooked and love diving into new technologies and solving problems.

Besides computers, technology, and sports, I am also a big nature lover. I enjoy spending time outdoors. These experiences help me stay inspired and creative.

I created this website to share my projects, my thoughts, and to give you a better picture of who I am as a person.
I hope you find something interesting here and do not hesitate to contact me if you want to know more or just say hi!`,
    downloadCv: 'Download CV',
    viewProjects: 'View projects',
    role: 'Software Developer',
    aboutTitle: 'About me',
  },

  resume: {
    summary:
      'Fullstack developer with nearly 2 years of professional experience building REST APIs and integrations in business-critical systems. I mainly work with .NET and JavaScript/TypeScript and value clean, maintainable code, and I am eager to keep growing and take on new challenges.',
    profileTitle: 'Technical profile',
    profileDailyLabel: 'Daily work',
    profileDaily: 'C#, .NET, JavaScript, TypeScript, MariaDB/MySQL, REST APIs, Git, GitHub CI/CD',
    profileEducationLabel: 'From my education',
    profileEducation: 'Java, Spring Boot, TDD',
    profileMeritsLabel: 'Merits',
    profileMerits:
      "Worked with ISO 27001 (information security) and ISO 9001 (quality management). Passed security clearance class 3 through Skill's personnel security service",
    educationHeading: 'Education',
    internshipsHeading: 'Internships',
    otherHeading: 'Other',
    infobricTitle: 'Infobric Hyrma AB – Fullstack Developer, March 2025 – present',
    infobricText: `Developing the Hyrma platform, one of Sweden's leading SaaS solutions for the rental industry.
* Optimized an Excel export of large customer datasets by replacing repeated database queries with batch fetching, cutting the download time from several minutes (sometimes without completing) to under 10 seconds.
* Built an integration with the credit reporting agency Syna that lets the platform's business customers see whether their customers have payment defaults, directly in the system.
* Built integrations with the accounting systems Fortnox and Briox to connect Hyrma with the customers' bookkeeping.`,
    nackademinTitle: 'Nackademin – Java Developer, vocational college (YH), remote, 2022–2024',
    nackademinText:
      'Focused on Java, backend and frontend development, databases, DevOps and IT security.',
    skolonTitle: 'Skolon AB – Fullstack Developer (LIA), 2023',
    skolonText:
      'Developed APIs and integrations towards the EdTech sector, from bug fixes to new features. All work went through code review.',
    saabTitle: 'Saab AB – IT Security Specialist (LIA), 2023',
    saabText:
      'Worked with IT security under an IT security architect and learned the principles and tactics of information security.',
    fritidsgardTitle: 'Youth center – work with young people',
    bredakraTitle: 'Bredåkra – Seasonal work',
    bredakraText: 'Park and cemetery maintenance in Kallinge.',
  },

  skills: {
    java: `During my education, our main language was Java. We mostly used the newer versions, Java 17.
At my previous job, the backend was mainly developed with Java.`,
    springBoot: `During my education, we used Spring Boot to develop, build, and deploy REST APIs.
Then, at my most recent job, we used Spring Boot for the backend.`,
    vue: `In my most recent job, I used Vue.js.
The tasks could be anything from small bug fixes to adding multiple components and modules.`,
    javascript: `During my education, we primarily worked with JavaScript, CSS, and HTML when developing the frontend.
At my most recent job, we used JavaScript and Vue.js.`,
    mysql: `During my education, we primarily used relational databases. We mostly used MySQL.
At my most recent job, MySQL was what we used.`,
    git: `Both during my education and at my previous job, we of course used version control tools.
Along with Git, I have mainly used Bitbucket, GitHub and Wrike.`,
    dotNet: `In my current job, I use C# and .NET daily to develop the software used in the Hyrma platform.
Today it is my main technology stack.`,
    mariaDb: `At my current job, we use MariaDB, a relational database and a fork of MySQL.
Working with it feels very similar to working with MySQL.`,
  },

  goodToKnow: {
    title: 'Good to know',
    text: "I have worked with ISO 27001 (information security) and ISO 9001 (quality management) and I have passed a level 3 security clearance through Skill's personnel security service.\n\nI work extensively with AI in agentic development — agent CLIs and MCP servers (git, Intercom, Outlook) that I have installed and use. I drive the specs and architecture and review all agent-generated code; SDD and LLM wiki architectures improve the accuracy of what the agents produce.",
    technologiesTitle: 'Technologies',
    practicesTitle: 'Good practices',
  },

  experience: {
    infobricTitle: 'Infobric Hyrma AB - Software Developer. Sweden',
    infobric: `At Infobric Hyrma I work as a software developer, developing the software used in the Hyrma platform.

My work is mainly focused on C#, MVC, JavaScript and MariaDB/MySQL.

A typical day involves coding and following an agile workflow with sprints, daily standups and other agile practices, always following best practices.`,

    skolonTitle: 'Skolon AB - Fullstack Developer. Östra piren Karlshamn, Sweden',
    skolon: `Through my school education, I did an internship as a fullstack web developer at Skolon AB, an EdTech company. I mostly worked with APIs and integrations towards the EdTech sector, with tasks ranging from bug fixes to new features. Completed work always went through code review, where I learned a lot from constructive criticism.`,

    saabTitle: 'Saab AB - IT Security Specialist. Kockums Karlskrona, Sweden',
    saab: `During my education, I did an internship at Saab Kockums in Karlskrona, where I worked with IT security under an IT security architect.

I worked with internal tools that Saab AB could offer. I got to learn about various information security principles and tactics.`,

    bredakraTitle: 'Bredåkra - Seasonal Employment, Green Spaces. Bredåkra Kallinge, Sweden',
    bredakra: `I worked in park management and took care of both park work (green spaces) and burial services, such as covering both earth graves with coffins and urn placements.
The use of various machines was common, such as Walker mowers and Avant.`,
  },

  projects: {
    images: '{0} images',
    todoTitle: 'Todo Application: Java, Vue, MySql',
    todoFrontendName: 'Todo Application: frontend, vue, java',
    todoBackendName: 'Todo Application: backend, spring boot, mysql',
    sunbotTitle: 'SunbotJs. A discord music bot with a discord api. (In progress)',
    sunbotBackendName: 'SunbotJs: in JavaScript!',
  },
}
