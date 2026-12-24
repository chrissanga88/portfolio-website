import type { Experience } from '../content/schemas'
import { formatDate } from '../content/formatDate'
import styles from './JobCard.module.css'

type JobCardProps = {
  job: Experience
  headingLevel: 2 | 3
}

function JobCard({ job, headingLevel }: JobCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const AwardsHeading = headingLevel === 2 ? 'h3' : 'h4'

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <Heading className="h3">{job.title}</Heading>
        <p className={`label ${styles.dates}`}>
          {formatDate(job.startDate)} – {formatDate(job.endDate)}
        </p>
      </div>
      <p>{job.company}</p>
      <ul className={styles.list}>
        {job.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      {job.awards && (
        <>
          <AwardsHeading className={`h3 ${styles.awardsHeading}`}>
            Awards
          </AwardsHeading>
          <ul className={styles.list}>
            {job.awards.map((award) => (
              <li key={award}>
                <p>{award}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  )
}

export default JobCard
