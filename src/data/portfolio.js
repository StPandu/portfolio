// All site content lives here.
export default {
  name: 'Alexandru Chiriac',
  role: 'Multimedia, Mobile & Web Development student',
  status: 'Open to opportunities',
  bio: [
    'I’m a BSc Multimedia, Mobile and Web Development student at Maynooth University, based in Edenderry, Co. Offaly.',
    'I enjoy UI design, JavaScript and software development, and I want to start a career building user-focused digital products.',
    'Alongside full-time study I’ve worked part-time, which taught me to be reliable, organised and good in a team.',
  ],
  photo: 'me.jpg', // e.g. 'me.jpg' placed in /public
  education: [{ school: 'Maynooth University', course: 'BSc Multimedia, Mobile & Web Development', years: '2024 – 2028 (expected)',
    modules: 'Databases, Media Technology and Media Design, User Experience and User Interface, Software Testing, Professional Software Development, Interactive Storytelling, Multimedia Communications, Mobile Application Development' }],
  extras: {
    Languages: 'English (fluent), Romanian (fluent)',
    Certification: 'SafePass Training',
    Driving: 'Irish driving licence',
    Interests: 'Video games, game development and e-sports',
  },
  projects: [ // images live in /public/projects; leave github or demo as '' to hide that button
    { name: 'AniVerse', blurb: 'Anime discovery and tracking, with interactive franchise maps.', description: 'A full-stack app inspired by MyAnimeList. You can browse anime, track what you watch, write reviews and explore how seasons, films and spin-offs connect. Includes accounts with email verification, and dark and light themes.',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'], github: 'https://github.com/StPandu/AniVerse', demo: '',
      images: ['aniverse-home', 'aniverse-discover', 'aniverse-universe', 'aniverse-list'] },
    { name: 'Cadoku', blurb: 'An infinite cat-themed Sudoku game for Android.', description: 'A mobile Sudoku game with endless puzzles, cat tiles in place of numbers, and achievements to unlock.',
      tech: ['Unity', 'C#', 'Android'], github: 'https://github.com/StPandu/CatSudoku-MobileGame', demo: 'https://github.com/StPandu/CatSudoku-MobileGame/releases/tag/v1.0.0', demoLabel: 'Download the Android APK',
      images: ['cadoku-gameplay', 'cadoku-achievements', 'cadoku-menu'] },
    { name: 'Desktop Portfolio', blurb: 'This site: a monochrome Y2K desktop in the browser.', description: 'An interactive portfolio with draggable windows, a taskbar and a separate phone layout.', tech: ['React', 'Framer Motion', 'CSS'], github: '', demo: '', images: [] },
  ],
  experience: [ // newest first
    { when: '2025 – now', title: 'Events Manager', org: 'Maynooth E-Sports Society', text: 'I organise the society’s events.' },
    { when: '2025 – 2026', title: 'Construction Site Cleaner', org: 'Murphy Facility Solutions, Carlow', text: 'Kept the site safe and clear, operated cleaning equipment and coordinated with colleagues to meet deadlines.' },
    { when: 'June 2024 – March 2025', title: 'Hotel Cleaner', org: 'Killashee Hotel, Naas, Co. Kildare', text: 'Kept guest and public areas to a high standard, met tight turnaround times and dealt professionally with customers.' },
    { when: '2022', title: 'Volunteer', org: 'Local fair', text: '' },
  ],
  skills: {
    Development: { HTML5: 'Web page structure', CSS3: 'Styling and layout', JavaScript: 'Part of my core foundation', 'React.js': 'Component-based interfaces', SQL: 'Databases', TypeScript: 'AniVerse', 'Node.js': 'AniVerse back end', Express: 'AniVerse API', PostgreSQL: 'AniVerse database', 'C#': 'Cadoku game logic', Unity: 'Built Cadoku' },
    Design: { 'UI/UX Design': 'A core strength, and one of my modules', Figma: 'Interface design', 'Adobe Photoshop': 'Image editing', 'Web Design': 'Layouts for the web' },
    'Tools and ways of working': { 'Microsoft Excel': 'Intermediate level', 'Social Media Management': 'Listed on my CV', 'Agile Methodology': 'Way of organising work', Teamwork: 'Group coursework delivered to deadlines', Communication: 'Presented a project', Organisation: 'Balanced part-time work with full-time study' },
  },
  links: { email: 'chiralex05@gmail.com', github: 'https://github.com/StPandu', linkedin: 'https://www.linkedin.com/in/alexandru-chiriac-5b00a6383/',
    notion: 'https://giddy-newt-d97.notion.site/Alexandru-Chiriac-s-Portfolio-00fa27f6494f4615b711553a08b3eef6' },
  resume: 'resume.pdf',
  guestbookUrl: '',
  ticker: 'Hello, I’m Alexandru. Open a folder, look around, say hello.',
}
