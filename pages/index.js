import Link from 'next/link';
import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <h1 className={styles.title}>
          School Management Project
        </h1>

        <div className={styles.grid}>
          <Link href="/addSchool" className={styles.card}>
            <h2>Add a New School &rarr;</h2>
            <p>Go to the form to add a new school to the database.</p>
          </Link>

          <Link href="/showSchools" className={styles.card}>
            <h2>View All Schools &rarr;</h2>
            <p>Browse the list of all schools currently in the database.</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
