export const profile = {
  name: 'Heet Viradiya',
  location: 'Bhavnagar, India',
  phone: '+91 6355410801',
  email: 'hpviradiya05@gmail.com',
  website: 'https://heetviradiya.codes',
  intro: 'Full-Stack Developer specializing in scalable web applications with Next.js, React, TypeScript, MongoDB, and Firebase.',
}

export const projects = [
  { title: 'LearnOps', type: 'Academic ERP / Active learning', year: '2025', description: 'A role-based Academic ERP for colleges and universities with assignments, grading, analytics, notifications, audit logs, CSV onboarding, and automated academic workflows.', tags: ['Next.js', 'RBAC', 'Analytics'] },
  { title: 'CampusClaim', type: 'Campus platform / Lost & found', year: '2025', description: 'A centralized lost-and-found platform for educational institutions with ownership verification, claim approvals, advanced search, reporting, and admin dashboards.', tags: ['React', 'Workflows', 'Dashboards'] },
  { title: 'UnconditionalHelp', type: 'Community / Volunteer platform', year: '2024', description: 'A community support platform connecting people seeking assistance with volunteers and organizations through role-based dashboards and request management.', tags: ['Next.js', 'Firebase', 'Role-based'] },
  { title: 'Present Perfect', type: 'AI / Gift recommendations', year: '2024', description: 'An AI-powered gift recommendation platform with Generative AI, authentication, recipient profiles, and saved collections.', tags: ['Generative AI', 'Auth', 'Profiles'] },
]

export const experience = [
  { year: '2023 — 2026', role: 'Diploma in Information Technology', place: 'Gyanmanjari Innovative University' },
  { year: 'Starting 2026', role: "Bachelor's Degree", place: 'Gyanmanjari Innovative University' },
]

export const skills = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS v4', 'Node.js', 'REST APIs', 'MongoDB Atlas', 'Firebase Firestore', 'Clerk', 'NextAuth', 'Shadcn/UI', 'Server Actions', 'Vercel', 'Cloudinary', 'Vercel Blob', 'Git / GitHub', 'Google Generative AI', 'Prompt engineering']

export const contactLinks = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Website', value: 'heetviradiya.codes', href: profile.website },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
]
