import Link from 'next/link';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            <h1>Portal de Viagens</h1>
          </Link>
        </div>
        <nav className={styles.nav}>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/destinos">Destinos</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
