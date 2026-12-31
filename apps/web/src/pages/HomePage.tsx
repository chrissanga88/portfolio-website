import { Link } from 'react-router'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <div className={styles.intro}>
      <h1 className="display">Chris Sanga</h1>
      <p>
        I build full-stack and cloud software, with a focus on AI and
        automation. This site is one of my projects: I built and deployed it
        myself on AWS.
      </p>
      <Link to="/experience" className={styles.button}>
        See my experience
      </Link>

      <section className={styles.section}>
        <h2 className="h2">Why I switched to software</h2>
        <p>
          I started my career in insurance, where I led a team and managed a
          book of business worth more than $2 million in premium. When carriers
          stopped renewing properties in wildfire zones, finding new coverage
          took over my team's time. Experienced people spent their days
          contacting carrier after carrier, then typing the results into
          proposals by hand.
        </p>
        <p>
          I could see that software and AI should be doing much of that work,
          but I didn't have the skills to build it. So I learned them. Today I'm
          an AWS Certified Developer and Solutions Architect.
        </p>
        <p>
          Along the way I've traveled to 50 countries, which shaped how I take
          on hard problems.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className="h2">What I'm working on now</h2>
        <p>
          I'm building this site from scratch with React and TypeScript. Next up
          is a travel map showing all the places I've been.
        </p>
      </section>
    </div>
  )
}

export default HomePage
