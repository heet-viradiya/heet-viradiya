export const profile = {
  name: 'Heet Viradiya', location: 'Bhavnagar, India', phone: '+91 6355410801', email: 'hpviradiya05@gmail.com', website: 'https://heetviradiya.codes',
  intro: 'I build useful digital products from idea to interface — with thoughtful design and reliable full-stack engineering.',
  availability: 'Available for internships, freelance projects, and product collaborations.',
}

export const projects = [
  { title: 'LearnOps', type: 'Academic ERP', year: '2025', role: 'Product + full-stack development', outcome: 'Structured academic workflows for assignments, grading, analytics, audit logs, and CSV onboarding.', description: 'A role-based Academic ERP for colleges and universities, designed to make complex academic operations clearer for every role.', tags: ['Next.js', 'RBAC', 'Analytics'] },
  { title: 'CampusClaim', type: 'Campus platform', year: '2025', role: 'Product + interface engineering', outcome: 'A trusted claim workflow for lost-and-found items across educational institutions.', description: 'A centralized lost-and-found platform with ownership verification, approvals, advanced search, reporting, and admin dashboards.', tags: ['React', 'Workflows', 'Dashboards'] },
  { title: 'UnconditionalHelp', type: 'Community platform', year: '2024', role: 'Full-stack development', outcome: 'Connected people seeking assistance with volunteers and organizations.', description: 'A community support platform with role-based dashboards, request management, and a focused path from need to response.', tags: ['Next.js', 'Firebase', 'Role-based'] },
  { title: 'Present Perfect', type: 'AI product', year: '2024', role: 'Product + AI integration', outcome: 'Personalized gift discovery through Generative AI and recipient profiles.', description: 'An AI-powered gift recommendation platform with authentication, saved collections, and a warmer discovery experience.', tags: ['Generative AI', 'Auth', 'Profiles'] },
]

export const experience = [
  { year: '2023 — 2026', role: 'Diploma in Information Technology', place: 'Gyanmanjari Innovative University' },
  { year: 'Starting 2026', role: "Bachelor's Degree", place: 'Gyanmanjari Innovative University' },
]

export const skillGroups = [
  { label: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS v4', 'Shadcn/UI'] },
  { label: 'Backend + data', items: ['Node.js', 'REST APIs', 'MongoDB Atlas', 'Firebase Firestore', 'Server Actions'] },
  { label: 'Product + delivery', items: ['Clerk', 'NextAuth', 'Vercel', 'Cloudinary', 'Vercel Blob', 'Git / GitHub'] },
  { label: 'AI', items: ['Google Generative AI', 'Prompt engineering'] },
]

export const contactLinks = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Website', value: 'heetviradiya.codes', href: profile.website },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll(' ', '')}` },
]

export const skills = skillGroups.flatMap(group => group.items)
