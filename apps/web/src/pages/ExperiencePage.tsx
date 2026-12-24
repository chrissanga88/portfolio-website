import { experience } from '../content/index.ts'
import JobCard from '../components/JobCard'
import styles from './Page.module.css'

const featuredExperience = experience.filter((job) => job.featured)
const notFeaturedExperience = experience.filter((job) => !job.featured)

function ExperiencePage() {
  return (
    <>
      <h1 className="h1">Experience</h1>
      <section className={styles.section}>
        {featuredExperience.map((job) => (
          <JobCard key={job.id} job={job} headingLevel={2} />
        ))}
      </section>
      <section className={styles.section}>
        <h2 className="h2">Earlier roles</h2>
        {notFeaturedExperience.map((job) => (
          <JobCard key={job.id} job={job} headingLevel={3} />
        ))}
      </section>
    </>
  )
}

export default ExperiencePage
