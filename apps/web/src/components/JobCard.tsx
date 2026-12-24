import type { Experience } from '../content/schemas'
import { formatDate } from '../content/formatDate'
import Card from './Card'
import styles from './JobCard.module.css'

type JobCardProps = {
  job: Experience
  headingLevel: 2 | 3
}

function JobCard({ job, headingLevel }: JobCardProps) {
  const AwardsHeading = headingLevel === 2 ? 'h3' : 'h4'

  return (
    <Card
      title={job.title}
      date={`${formatDate(job.startDate)} – ${formatDate(job.endDate)}`}
      headingLevel={headingLevel}
    >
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
              <li key={award}>{award}</li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}

export default JobCard
