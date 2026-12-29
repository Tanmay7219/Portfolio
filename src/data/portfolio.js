export const profile = {
  name: 'Tanmay Ramesh Sarode',
  shortName: 'Tanmay Sarode',
  initials: 'TS',
  role: 'Java Full Stack Developer',
  location: 'Pune, Maharashtra, India',
  email: 'tanmaysarode964@gmail.com',
  phone: '+91 72194 35329',
  github: 'https://github.com/Tanmay7219',
  // Add the exact public LinkedIn profile URL before publishing.
  linkedin: '',
  resume: `${import.meta.env.BASE_URL}Tanmay_Sarode_Resume.pdf`,
  intro: 'I build practical web applications with Java, Spring Boot, React, and databases. I enjoy turning real-world problems into clean, usable software and continuously improving my engineering fundamentals.',
  availability: 'Open to entry-level opportunities',
};

export const navItems = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

export const skillGroups = [
  {
    name: 'Backend',
    icon: 'server',
    description: 'Building application logic, APIs, and server-side workflows.',
    skills: [
      { name: 'Java', level: 'Primary language', note: 'OOP, core programming, problem solving' },
      { name: 'Spring Boot', level: 'Working knowledge', note: 'REST API and backend application development' },
      { name: 'Django', level: 'Working knowledge', note: 'Python web application development' },
      { name: 'REST APIs', level: 'Working knowledge', note: 'API design and integration' },
    ],
  },
  {
    name: 'Frontend',
    icon: 'layout',
    description: 'Creating responsive interfaces and interactive user experiences.',
    skills: [
      { name: 'HTML5', level: 'Working knowledge', note: 'Semantic page structure' },
      { name: 'CSS3', level: 'Working knowledge', note: 'Responsive layouts and styling' },
      { name: 'JavaScript', level: 'Working knowledge', note: 'Browser interactions and application logic' },
      { name: 'React.js', level: 'Working knowledge', note: 'Component-based UI development' },
      { name: 'Bootstrap', level: 'Familiar', note: 'Responsive UI components' },
    ],
  },
  {
    name: 'Database',
    icon: 'database',
    description: 'Working with relational and document-oriented data stores.',
    skills: [
      { name: 'MySQL', level: 'Working knowledge', note: 'Relational database operations' },
      { name: 'SQLite', level: 'Working knowledge', note: 'Lightweight application storage' },
      { name: 'MongoDB', level: 'Familiar', note: 'NoSQL database fundamentals' },
    ],
  },
  {
    name: 'Core & Tools',
    icon: 'braces',
    description: 'Engineering fundamentals and development workflow tools.',
    skills: [
      { name: 'OOP', level: 'Core concept', note: 'Object-oriented programming principles' },
      { name: 'DSA', level: 'Learning & practice', note: 'Data structures and algorithms' },
      { name: 'DBMS', level: 'Core concept', note: 'Database management fundamentals' },
      { name: 'Git & GitHub', level: 'Working knowledge', note: 'Version control and code collaboration' },
      { name: 'Eclipse / VS Code', level: 'Tools', note: 'Development environments' },
    ],
  },
];

export const projects = [
  {
    id: 'green-analyzer',
    title: 'AI Green Software Analyzer',
    type: 'Final-year project · Ongoing',
    status: 'In progress',
    category: 'AI / Research',
    summary: 'A project exploring how source-code analysis can identify patterns that may waste energy and suggest more efficient alternatives.',
    problem: 'Some code patterns perform unnecessary calculations, repeat work, or make avoidable resource-intensive operations.',
    approach: 'The team is exploring static code analysis and machine-learning techniques to identify selected energy-waste patterns while preserving program behaviour.',
    contributions: [
      'Working on an analyzer concept for energy-wasting code patterns.',
      'Exploring static analysis for repeated loops, redundant calculations, and unnecessary operations.',
      'Investigating machine-learning-based recommendations as part of the project plan.',
    ],
    stack: ['Python', 'Static Code Analysis', 'Machine Learning'],
    note: 'Final-year academic project. Features and evaluation are under development; no performance improvement figures are claimed.',
  },
  {
    id: 'resume-builder',
    title: 'Skill Gap Analysis & Smart Resume Builder',
    type: 'Full-stack web application',
    status: 'Academic project',
    category: 'Full Stack',
    summary: 'A web application concept for building professional resumes and identifying skills that may be missing for a target role.',
    problem: 'Students need a structured way to create resumes and understand how their skills align with job requirements.',
    approach: 'The application uses a Java and React full-stack architecture, with resume creation and skill-gap guidance as its key workflows.',
    contributions: [
      'Worked on resume templates, preview, and PDF export functionality.',
      'Designed the skill-gap analysis and recommendation workflow.',
      'Used REST API and database-oriented application design.',
    ],
    stack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    note: 'Describe only the features you have implemented and can demonstrate in an interview.',
  },
  {
    id: 'work-bank',
    title: 'Work Bank for Students',
    type: 'Full-stack academic application',
    status: 'Academic project',
    category: 'Full Stack',
    summary: 'A platform concept connecting students with short-term work opportunities posted by businesses and individuals.',
    problem: 'Students need a simple way to discover suitable short-term work and manage applications.',
    approach: 'A Django-based web application with separate student, job-provider, and administrator workflows.',
    contributions: [
      'Designed student, job-provider, and admin modules.',
      'Planned job posting, search, application, and user-management workflows.',
      'Used Django MVT, templates, and database-backed application structure.',
    ],
    stack: ['Python', 'Django', 'HTML', 'CSS', 'Bootstrap', 'SQLite'],
    note: 'Academic project. Confirm implementation status of each module before presenting it as completed.',
  },
];

export const experience = [
  {
    role: 'Web Development Intern',
    company: 'Elite Softwares',
    location: 'Pune, Maharashtra',
    period: 'Dec 2025 – Apr 2026',
    points: [
      'Developed responsive web pages using HTML, CSS, and JavaScript.',
      'Worked on backend modules using Django and REST API implementation.',
      'Integrated application data using SQLite / MySQL.',
      'Fixed bugs and contributed to website improvements.',
    ],
  },
];

export const education = [
  {
    qualification: 'Bachelor of Engineering – Computer Engineering',
    institute: 'Dr. D. Y. Patil College of Engineering and Innovation',
    period: 'Aug 2024 – Aug 2027 (Expected)',
    score: 'CGPA: 8.40 / 10',
  },
  {
    qualification: 'Diploma – Computer Engineering',
    institute: 'Sandip Foundation’s Sandip Polytechnic, Nashik',
    period: '2022 – 2024',
    score: 'Percentage: 84.34%',
  },
  {
    qualification: 'Higher Secondary Education',
    institute: 'Shri Pramod Patil SPPAC Junior College, Nashik',
    period: '2019 – 2021',
    score: 'Percentage: 77.00%',
  },
];

export const certifications = [
  'Web Development Fundamentals – IBM SkillsBuild',
  'Green Skills and Artificial Intelligence – Edunet Foundation',
];
