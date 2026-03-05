import { destinos } from '@/data/destinos';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import styles from './destinoDetalhe.module.css';

interface PageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function DestinoDetalhe({ params }: PageProps) {
    const { id } = await params;
    const destino = destinos.find((d) => d.id === id);

    if (!destino) {
        notFound();
    }

    return (
        <div className={styles.pageContainer}>
            <div className={styles.heroSection}>
                <Image
                    src={destino.image}
                    alt={`Imagem de ${destino.name}`}
                    fill
                    className={styles.heroImage}
                    priority
                />
                <div className={styles.overlay}>
                    <div className={styles.heroContent}>
                        <Link href="/destinos" className={styles.backLink}>
                            &larr; Voltar para Destinos
                        </Link>
                        <h1 className={styles.title}>{destino.name}</h1>
                    </div>
                </div>
            </div>

            <div className={styles.contentContainer}>
                <div className={styles.mainInfo}>
                    <div className={styles.badges}>
                        <span className={styles.badge}>Duração: {destino.duration}</span>
                        <span className={styles.badgeRating}>★ {destino.rating}</span>
                    </div>
                    <h2 className={styles.sectionTitle}>Sobre o Destino</h2>
                    <p className={styles.description}>{destino.longDescription}</p>
                </div>

                <div className={styles.sidebar}>
                    <div className={styles.priceCard}>
                        <p className={styles.priceLabel}>A partir de</p>
                        <p className={styles.priceValue}>{destino.price}</p>
                        <p className={styles.priceInfo}>Por pessoa em acomodação dupla</p>
                        <button className={styles.bookButton}>Reservar Agora</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export async function generateStaticParams() {
    return destinos.map((destino) => ({
        id: destino.id,
    }));
}
