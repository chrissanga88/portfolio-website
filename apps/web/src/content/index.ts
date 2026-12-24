import certificationsJson from '../../../../data/certifications.json'
import coursesJson from '../../../../data/courses.json'
import educationJson from '../../../../data/education.json'
import experienceJson from '../../../../data/experience.json'
import type { Certification, Course, Education, Experience } from './schemas.ts'

// "as" trusts the data; content.test.ts checks it against the schemas.
export const certifications = certificationsJson as Certification[]
export const courses = coursesJson as Course[]
export const education = educationJson as Education[]
export const experience = experienceJson as Experience[]
