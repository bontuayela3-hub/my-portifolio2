export const portfolioData = {
  brand: {
    initials: 'BA',
    name: 'Bontu Ayele',
    upperName: 'BONTU AYELE',
    roleLine: 'I am a software engineering student at Jimma University.',
    tagline:
      'I am a passionate software engineering student at Jimma University, dedicated to honing my skills in web development and technology. With a strong foundation in programming languages and frameworks, I strive to create innovative solutions that make a positive impact.',
    status: 'OPEN TO FREELANCE WORK & INTERNSHIPS',
    location: 'JIMMA, ETHIOPIA',
    email: 'bontuayela3@gmail.com',
    githubUrl: 'https://github.com/bontuayela3-hub',
    githubLabel: 'github.com/bontuayela3-hub',
    footerSubtitle: 'SOFTWARE ENGINEERING STUDENT · FULL-STACK DEVELOPER · JIMMA, ETHIOPIA',
    copyright: '© 2026 BONTU AYELE. ALL RIGHTS RESERVED.',
    builtWith: 'BUILT WITH REACT & TAILWIND CSS',
  },

  navLinks: [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'STACK', href: '#stack' },
    { label: 'WORK', href: '#work' },
    { label: 'STUDY', href: '#study' },
    { label: 'CONTACT', href: '#contact' },
  ],

  about: {
    eyebrow: '01 / ABOUT',
    heading:
      "Hello, I'm Bontu a Software Engineering student at Jimma University passionate about web development and technology.",
    blocks: [
      {
        emoji: '🌐',
        title: 'Web Development',
        body: 'I enjoy building web applications using HTML, CSS, and JavaScript, while expanding my backend development skills with PHP and Laravel. I also have experience with Java and C++.',
      },
      {
        emoji: '🚀',
        title: 'My Journey',
        body: "I'm passionate about solving problems, collaborating on projects, exploring new technologies, and continuously growing towards becoming a skilled full-stack developer.",
      },
    ],
    facts: [
      { label: 'NAME', value: 'Bontu Ayele' },
      { label: 'EDUCATION', value: 'BSc in Software Engineering' },
      { label: 'UNIVERSITY', value: 'Jimma University' },
      { label: 'LOCATION', value: 'Ambo, Ethiopia' },
      { label: 'CAREER INTEREST', value: 'Full-Stack Development' },
      { label: 'CURRENT FOCUS', value: 'Web Development' },
    ],
  },

  services: {
    eyebrow: '02 / SERVICES',
    heading: 'What I can build for you',
    description:
      'Small, focused work, delivered cleanly. Most projects start as a conversation about what you actually need, not what a template offers.',
    items: [
      {
        number: '01',
        title: 'Backend & database work',
        description:
          'Data models, records and the server-side logic behind an app: users, content, authentication. Built in Laravel with a MySQL database, kept small enough to understand.',
        tags: ['LARAVEL', 'MYSQL'],
      },
      {
        number: '02',
        title: 'REST APIs',
        description:
          'Well-structured endpoints that connect your app or website to its data, with clear naming and responses your front end can rely on.',
        tags: ['PHP', 'REST'],
      },
      {
        number: '03',
        title: 'Full-stack websites',
        description:
          'The whole thing, end to end: a clean interface plus the backend that stores what people send you, so your site does more than sit there.',
        tags: ['LARAVEL', 'REACT'],
      },
    ],
  },

  stack: {
    eyebrow: '03 / STACK',
    heading: 'Technical skills',
    description:
      'The tools I reach for today. I keep the list honest: everything here is something I have actually built with.',
    categories: [
      {
        number: '01',
        title: 'BACKEND',
        skills: [
          { name: 'Laravel', level: 3 },
          { name: 'PHP', level: 3 },
          { name: 'MySQL', level: 3 },
          { name: 'REST APIs', level: 3 },
        ],
      },
      {
        number: '02',
        title: 'LANGUAGES',
        skills: [
          { name: 'C++', level: 3 },
          { name: 'JavaScript', level: 3 },
          { name: 'Kotlin', level: 3 },
          { name: 'HTML5', level: 4 },
          { name: 'CSS3', level: 4 },
        ],
      },
      {
        number: '03',
        title: 'FRONT END',
        skills: [
          { name: 'React', level: 3 },
          { name: 'Tailwind CSS', level: 3 },
          { name: 'Bootstrap', level: 3 },
        ],
      },
      {
        number: '04',
        title: 'TOOLS & WORKFLOW',
        skills: [
          { name: 'Git & GitHub', level: 4 },
          { name: 'VS Code', level: 4 },
          { name: 'Android Studio', level: 3 },
          { name: 'vercel', level: 3 },
        ],
      },
      {
  number: '05',
  title: 'DATABASES',
  skills: [
    { name: 'MySQL', level: 3 },
    { name: 'MongoDB', level: 2 },
  ]
}
          
        ],
      },
    
  

  work: {
    eyebrow: '04 / WORK',
    heading: 'Selected projects',
    allReposLabel: 'ALL REPOSITORIES',
    projects: [
      {
        number: '01',
        meta: 'LOST & FOUND MANAGEMENT SYSTEM · ACADEMIC PROJECT',
        title: 'FindIt Campus',
        description:
          'A campus-based platform that helps students report, search for and claim lost and found items, so a lost ID card or charger finds its way back without a noticeboard full of paper.',
        features: [
          'Keyword search across reported items',
          'Category filters',
          'Location filters',
          'Claim management workflow',
        ],
        tags: ['LARAVEL', 'PHP', 'MYSQL'],
         githubUrl : 'https://github.com/Tolera-G/Group-work-repo.git',
        image: '/images/findit-campus.jpg',
        imageAlt: 'FindIt Campus dashboard interface mockup',
      },
      {
        number: '02',
        meta: 'INTERACTIVE SCIENCE LEARNING PLATFORM · ACADEMIC PROJECT',
        title: 'Virtual Lab',
        description:
          'An interactive virtual laboratory that helps students understand scientific concepts through virtual experiments and simulations, so they can practise a practical they cannot always run in a physical lab.',
        features: [
          'Interactive virtual experiments',
          'Guided learning steps',
          'Simulation controls',
          'Student progress tracking',
        ],
        tags: ['REACT', 'JAVASCRIPT', 'TAILWIND CSS'],
         githubUrl : 'REPOSITORY LINK COMING SOON',
        image: '/images/virtual-lab.jpg',
        imageAlt: 'Virtual Lab interactive titration simulation mockup',
      },
      {
        number: '03',
        meta: 'NATIVE ANDROID APP · FIREBASE BACKEND',
        title: 'Greeting Application',
        description:
          'A mobile app built in Android Studio with Kotlin, with Firebase holding the data behind it. My way into native development: layouts and state on the phone, cloud records on the server. I am actively working on improving this project ,adding new features, refining the user interface, and enhancing its functionality. More updates coming soon! '  ,
        features: [],
        tags: ['KOTLIN', 'FIREBASE', 'ANDROID'],
        githubUrl: 'https://github.com/bontuayela3-hub', 
        image: '/images/greeting-app.jpg',
        imageAlt: 'Greeting Application Android smartphone mockup',
      },
      {
        number: '04',
        meta: 'TOURISM WEBSITE',
        title: 'Visit Ethiopia',
        description:
          'A tourism site presenting Ethiopian destinations and tour packages, built with semantic HTML and hand-written CSS. Built to practise responsive layout and a calm, image-led reading experience.',
        features: [],
        tags: ['HTML', 'CSS'],
        githubUrl: 'https://github.com/bontuayela3-hub',
        comingSoonLabel: null,
        image: '/images/visit-ethiopia.jpg',
        imageAlt: 'Visit Ethiopia tourism website mockup',
      },
    ],
  },

  study: {
    eyebrow: '05 / STUDY',
    heading: 'Jimma University',
    degree: 'BSC IN SOFTWARE ENGINEERING',
    description:
      'At Jimma University I work through the fundamentals of building software properly: algorithms, databases, and the full path from an idea to something running. This portfolio is where that study meets real work.',
    location: 'JIMMA, ETHIOPIA',
    status: 'IN PROGRESS',
    courseworkLabel: 'COURSEWORK & FOCUS',
    courses: [
      { number: '01', name: 'Web development' },
      { number: '02', name: 'Software design' },
       {number: '03', name: 'Data structures & algorithms' },

    ],
  },

  contact: {
    eyebrow: '06 / CONTACT',
    heading: "Let's build something.",
    description:
      "Have a project that needs a backend, or an internship opening? Tell me what you're building and I'll come back to you within a day or two.",
    terminalLabel: '~/CONTACT — SEND MESSAGE',
  },
};
