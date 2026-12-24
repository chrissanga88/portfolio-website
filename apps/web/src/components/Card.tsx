import type { ReactNode } from 'react'
import styles from './Card.module.css'

type CardProps = {
  title: string
  date?: string
  headingLevel: 2 | 3
  children: ReactNode
}

function Card({ title, date, headingLevel, children }: CardProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'

  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <Heading className="h3">{title}</Heading>
        {date && <p className={`label ${styles.date}`}>{date}</p>}
      </div>
      {children}
    </article>
  )
}

export default Card
