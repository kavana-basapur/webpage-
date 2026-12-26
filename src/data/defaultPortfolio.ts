import {PortfolioData} from '../types/portfolio';

export const DEFAULT_HERO_IMAGE = '/src/assets/images/hero_minimal_desk_1798301877090.jpg';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  fullName: 'Kavana Panchayya Basapur',
  shortName: 'Kavana Basapur',
  role: 'Student · Computer Science Engineering',
  location: 'Haveri, Karnataka',
  email: 'kavanapbasapur@gmail.com',
  phone: '+91 8431270384',
  linkedinUrl: '',
  linkedinLabel: '',
  githubUrl: '',
  githubLabel: '',
  heroSummary:
    'Welcome to my personal portfolio. I am a motivated student interested in technology, continuous learning, and building practical projects. Here you can explore my resume, academic background, and personal profile.',
  careerObjective:
    'Dedicated and detail-oriented Computer Science Engineering student seeking an entry-level opportunity to apply my academic foundation in software development and data handling, contribute thoughtfully to team goals, and continue growing through hands-on industry experience.',
  photoDataUrl: '',
  education: [
    {
      id: 'edu-1',
      qualification: 'Bachelor of Engineering (CSE)',
      institution: 'P.E.S. Institute of Technology and Management',
      board: 'Visvesvaraya Technological University',
      year: '2026',
      result: 'Pursuing',
    },
    {
      id: 'edu-2',
      qualification: 'Diploma',
      institution: "K.L.E Society's C. B. Kolli Polytechnic, Haveri",
      board: 'Board of Technical Education Karnataka',
      year: '2025',
      result: '9.0 CGPA',
    },
    {
      id: 'edu-3',
      qualification: 'SSLC / 10th',
      institution: 'Government High School Kolagi, Shivamogga',
      board: 'Karnataka School Examination and Assessment Board',
      year: '2020',
      result: '90.02%',
    },
  ],
  skills: ['HTML', 'CSS', 'JavaScript', 'Python', 'MySQL'],
  projects: [
    {
      id: 'proj-1',
      title: 'Personal Multi-Page Resume & Bio-data Website',
      tools: 'HTML5 · CSS3 · JavaScript · GitHub Pages',
      description:
        'Designed and deployed a responsive multi-page portfolio featuring Home, Resume, Bio-data, and Contact pages with print-ready PDF styling and accessible HTML semantics.',
      link: '',
    },
  ],
  strengths: ['Quick learner', 'Teamwork', 'Problem-solving'],
  biodata: {
    dateOfBirth: '30/04/2006',
    gender: 'Female',
    nationality: 'Indian',
    languages: 'Kannada, English',
    address: 'Ganajur Plot, Haveri, Haveri, Karnataka',
    hobbies: ['Reading', 'Learning new subjects'],
  },
  declarationPlace: 'Haveri',
  declarationDate: '26/12/2026',
};
