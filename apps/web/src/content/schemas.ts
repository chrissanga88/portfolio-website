import { z } from 'zod'

// "2026-09" or "2021"; the month must be 01 to 12
const contentDate = z
  .string()
  .regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, 'Use YYYY-MM or YYYY')

export const certificationSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  issuer: z.string(),
  earned: contentDate,
})

export const educationSchema = z.strictObject({
  id: z.string(),
  school: z.string(),
  degree: z.string(),
  field: z.string(),
  concentration: z.string().optional(),
  year: z.number(),
  status: z.enum(['awarded', 'credits-completed', 'in-progress']),
})

export const experienceSchema = z.strictObject({
  id: z.string(),
  company: z.string(),
  title: z.string(),
  employmentType: z
    .enum(['part-time', 'full-time', 'freelance', 'contract', 'internship'])
    .optional(),
  startDate: contentDate,
  endDate: z.union([contentDate, z.literal('present')]),
  featured: z.boolean(),
  highlights: z.array(z.string()),
  awards: z.array(z.string()).optional(),
})

export const courseSchema = z.strictObject({
  id: z.string(),
  name: z.string(),
  provider: z.string(),
  hours: z.number(),
  builtWithIt: z
    .strictObject({
      label: z.string(),
      url: z.string(),
    })
    .optional(),
})

export type Course = z.infer<typeof courseSchema>

export type Experience = z.infer<typeof experienceSchema>

export type Education = z.infer<typeof educationSchema>

export type Certification = z.infer<typeof certificationSchema>
