import type { Experience } from '../content/schemas'
import { formatDate } from '../content/formatDate'

type JobCardProps = {
  job: Experience
  headingLevel: 2 | 3
}

function JobCard({ job, headingLevel }: JobCardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const AwardsHeading = headingLevel === 2 ? 'h3' : 'h4'

  return (
    <article>
      <Heading className="h3">{job.title}</Heading>
      <p>{job.company}</p>
      <p className="label">
        {formatDate(job.startDate)} - {formatDate(job.endDate)}
      </p>
      <ul>
        {job.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
      {job.awards && (
        <>
          <AwardsHeading className="h3">Awards</AwardsHeading>
          <ul>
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
