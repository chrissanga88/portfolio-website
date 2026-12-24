import { expect, test } from 'vitest'
import { z } from 'zod'
import certifications from '../../../../data/certifications.json'
import education from '../../../../data/education.json'
import experience from '../../../../data/experience.json'
import courses from '../../../../data/courses.json'
import {
  certificationSchema,
  educationSchema,
  experienceSchema,
  courseSchema,
} from './schemas.ts'

test('certifications.json matches its schema', () => {
  const result = z.array(certificationSchema).safeParse(certifications)

  expect(result.error?.issues ?? []).toEqual([])
})

test('education.json matches its schema', () => {
  const result = z.array(educationSchema).safeParse(education)

  expect(result.error?.issues ?? []).toEqual([])
})

test('experience.json matches its schema', () => {
  const result = z.array(experienceSchema).safeParse(experience)

  expect(result.error?.issues ?? []).toEqual([])
})

test('courses.json matches its schema', () => {
  const result = z.array(courseSchema).safeParse(courses)

  expect(result.error?.issues ?? []).toEqual([])
})
