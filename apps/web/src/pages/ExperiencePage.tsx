import { experience } from '../content/index.ts'
import JobCard from '../components/JobCard'

const featuredExperience = experience.filter((job) => job.featured)
const notFeaturedExperience = experience.filter((job) => !job.featured)

function ExperiencePage() {
  return (
    <>
      <h1 className="h1">Experience</h1>
      {featuredExperience.map((job) => (
        <JobCard key={job.id} job={job} headingLevel={2} />
      ))}
      <h2 className="h2">Earlier roles</h2>
      {notFeaturedExperience.map((job) => (
        <JobCard key={job.id} job={job} headingLevel={3} />
      ))}
    </>
  )
}

export default ExperiencePage
