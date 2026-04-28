export const COMPANIES = [
  { id: 'C1', n: 'TechNova Solutions', s: 'IT Services', e: 'Tech', bg: '#1e1b4b' },
  { id: 'C2', n: 'KLU Research Lab', s: 'Research', e: 'Lab', bg: '#2e1065' },
  { id: 'C3', n: 'GreenLeaf Analytics', s: 'Data Science', e: 'Data', bg: '#052e16' },
  { id: 'C4', n: 'Sunrise Edu Corp', s: 'Education', e: 'Edu', bg: '#431407' },
  { id: 'C5', n: 'HealthSync India', s: 'Healthcare', e: 'Care', bg: '#450a0a' },
  { id: 'C6', n: 'BuildRight Infra', s: 'Civil/Infra', e: 'Infra', bg: '#1c1917' },
  { id: 'C7', n: 'Quantum Finance', s: 'Finance', e: 'Fin', bg: '#082f49' },
  { id: 'C8', n: 'CloudPeak Systems', s: 'Cloud/DevOps', e: 'Cloud', bg: '#1e1b4b' },
  { id: 'C9', n: 'EduBridge NGO', s: 'NGO/Social', e: 'NGO', bg: '#022c22' },
  { id: 'C10', n: 'AutoMotive KLU', s: 'Mechanical', e: 'Auto', bg: '#1c1917' },
  { id: 'C11', n: 'MediaHub Studio', s: 'Media/Design', e: 'Media', bg: '#4a044e' },
  { id: 'C12', n: 'LinguaLearn', s: 'Languages', e: 'Lang', bg: '#083344' },
  { id: 'C13', n: 'SecureNet Labs', s: 'CyberSecurity', e: 'Sec', bg: '#1a2e05' },
  { id: 'C14', n: 'SmartHome Tech', s: 'IoT/Embedded', e: 'Home', bg: '#422006' },
  { id: 'C15', n: 'BioChem Ventures', s: 'Biotech', e: 'Bio', bg: '#450a0a' },
]

export const INIT_USERS = [
  { id: 'U1', name: 'Admin User', un: 'admin', email: 'admin@klu.ac.in', role: 'Admin', pw: 'admin123' },
  { id: 'U2', name: 'Jane Doe', un: 'jane_doe', email: 'jane@klu.ac.in', role: 'Student', pw: 'pass123' },
  { id: 'U3', name: 'John Smith', un: 'john_smith', email: 'john@klu.ac.in', role: 'Faculty', pw: 'pass123' },
]

export const INIT_JOBS = [
  { id: 'J1', title: 'Lab Assistant', co: 'C2', pay: 150, hrs: 20, elig: 'B.Tech 2nd year+', desc: 'Assist in research lab experiments.', status: 'Open' },
  { id: 'J2', title: 'Frontend Developer Intern', co: 'C1', pay: 200, hrs: 25, elig: 'B.Tech 3rd year+', desc: 'Build UI components using React.', status: 'Open' },
  { id: 'J3', title: 'Data Analyst Intern', co: 'C3', pay: 180, hrs: 20, elig: 'Any year', desc: 'Analyse datasets and generate reports.', status: 'Open' },
  { id: 'J4', title: 'Teaching Assistant', co: 'C4', pay: 120, hrs: 15, elig: 'B.Tech 2nd year+', desc: 'Support faculty in classes and labs.', status: 'Open' },
  { id: 'J5', title: 'Cybersecurity Analyst', co: 'C13', pay: 220, hrs: 20, elig: 'B.Tech 3rd year+', desc: 'Monitor and secure network infrastructure.', status: 'Open' },
]

export const INIT_APPS = [
  { id: 'A1', student: 'Jane Doe', job: 'Lab Assistant', date: '2026-03-15', status: 'Pending', note: 'Interested in research.' },
  { id: 'A2', student: 'Jane Doe', job: 'Frontend Developer Intern', date: '2026-03-20', status: 'Approved', note: 'Strong React skills.' },
]

export const INIT_WH = [
  { id: 'W1', student: 'Jane Doe', job: 'Lab Assistant', date: '2026-04-01', hours: 4, start: '09:00', end: '13:00', rem: 'Completed experiment set A.' },
]

export const INIT_FB = [
  { id: 'F1', from: 'Dr. Ramesh', to: 'Jane Doe', job: 'Lab Assistant', rating: 5, note: 'Excellent work and punctual.' },
]

export const createInitialDb = () => ({
  companies: COMPANIES.map(item => ({ ...item })),
  users: INIT_USERS.map(item => ({ ...item })),
  jobs: INIT_JOBS.map(item => ({ ...item })),
  applications: INIT_APPS.map(item => ({ ...item })),
  workHours: INIT_WH.map(item => ({ ...item })),
  feedback: INIT_FB.map(item => ({ ...item })),
})
