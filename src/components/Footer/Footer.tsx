import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3>Portal de Viagens</h3>
                        <p>Sua próxima aventura começa aqui.</p>
                    </div>
                    <div className={styles.links}>
                        <h4>Links Rápidos</h4>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/destinos">Destinos</a></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Portal de Viagens - Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
