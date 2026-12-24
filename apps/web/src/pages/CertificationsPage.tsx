import Card from '../components/Card'
import { formatDate } from '../content/formatDate'
import { certifications, courses } from '../content/index'
import styles from './Page.module.css'

function CertificationsPage() {
  return (
    <>
      <h1 className="h1">Certifications</h1>
      <section className={styles.section}>
        {certifications.map((certification) => (
          <Card
            key={certification.id}
            title={certification.name}
            date={formatDate(certification.earned)}
            headingLevel={2}
          >
            <p>{certification.issuer}</p>
          </Card>
        ))}
      </section>
      <section className={styles.section}>
        <h2 className="h2">Courses</h2>
        {courses.map((course) => (
          <Card key={course.id} title={course.name} headingLevel={3}>
            <p>
              {course.provider}, {course.hours} hours
            </p>
            {course.builtWithIt && (
              <p>
                Built with it:{' '}
                <a href={course.builtWithIt.url}>{course.builtWithIt.label}</a>
              </p>
            )}
          </Card>
        ))}
      </section>
    </>
  )
}

export default CertificationsPage
