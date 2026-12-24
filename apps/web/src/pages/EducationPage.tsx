import Card from '../components/Card'
import { education } from '../content/index'
import type { Education } from '../content/schemas'
import styles from './Page.module.css'

// Awarded degrees need no note; the others must say they aren't degrees yet.
const statusNotes: Record<Education['status'], string | null> = {
  awarded: null,
  'credits-completed': 'All credits completed, degree not awarded',
  'in-progress': 'In progress',
}

function EducationPage() {
  return (
    <>
      <h1 className="h1">Education</h1>
      <section className={styles.section}>
        {education.map((entry) => (
          <Card
            key={entry.id}
            title={`${entry.degree} ${entry.field}`}
            date={String(entry.year)}
            headingLevel={2}
          >
            <p>{entry.school}</p>
            {entry.concentration && <p>Concentration: {entry.concentration}</p>}
            {statusNotes[entry.status] && (
              <p className="small">{statusNotes[entry.status]}</p>
            )}
          </Card>
        ))}
      </section>
    </>
  )
}

export default EducationPage
