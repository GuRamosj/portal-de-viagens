import CardDestino from '@/components/CardDestino/CardDestino';
import { destinos } from '@/data/destinos';
import styles from './destinos.module.css';

export default function Destinos() {
    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <h1 className={styles.title}>Nossos Destinos</h1>
                <p className={styles.subtitle}>
                    Encontre o lugar perfeito para suas próximas férias.
                </p>
            </header>

            <section className={styles.grid}>
                {destinos.map((destino) => (
                    <CardDestino
                        key={destino.id}
                        id={destino.id}
                        name={destino.name}
                        image={destino.image}
                        price={destino.price}
                    />
                ))}
            </section>
        </div>
    );
}
