import Link from 'next/link';
import styles from './home.module.css';

export default function Home() {
  return (
    <div className={styles.heroSection}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>
          Bem-vindo ao <span className={styles.highlight}>Portal de Viagens</span>
        </h1>
        <p className={styles.subtitle}>
          Descubra destinos surpreendentes e planeje sua próxima aventura inesquecível com a gente.
        </p>
        <Link href="/destinos" className={styles.ctaButton}>
          Explorar Destinos
        </Link>
      </div>
      <div className={styles.backgroundOverlay}></div>
    </div>
  );
}
