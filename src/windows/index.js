import About from './AboutWindow'
import Projects from './ProjectsWindow'
import Experience from './ExperienceWindow'
import Skills from './SkillsWindow'
import Contact from './ContactWindow'
import Resume from './ResumeWindow'
import Guestbook from './GuestbookWindow'

export default [
  { id: 'about', hint: 'Who I am', label: 'ABOUT_ME.exe', Content: About },
  { id: 'projects', hint: 'See my work', label: 'PROJECTS', Content: Projects },
  { id: 'experience', hint: 'Where I’ve been', label: 'EXPERIENCE', Content: Experience },
  { id: 'skills', hint: 'What I use', label: 'SKILLS', Content: Skills },
  { id: 'contact', hint: 'Email and links', label: 'CONTACT', Content: Contact },
  { id: 'resume', hint: 'My CV', label: 'RESUME.pdf', Content: Resume },
  { id: 'guestbook', hint: 'Leave a note', label: 'GUESTBOOK', Content: Guestbook }, // delete this line to hide it
]
