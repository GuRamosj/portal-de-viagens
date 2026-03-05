import Image from 'next/image';
import Link from 'next/link';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
    id: string;
    name: string;
    image: string;
    price: string;
}

const CardDestino = ({ id, name, image, price }: CardDestinoProps) => {
    return (
        <Link href={`/destinos/${id}`} className={styles.cardLink}>
            <div className={styles.card}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={image}
                        alt={`Imagem de ${name}`}
                        fill
                        className={styles.image}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={false}
                    />
                    <div className={styles.overlay}>
                        <span className={styles.viewDetails}>Ver Detalhes</span>
                    </div>
                </div>
                <div className={styles.content}>
                    <h3 className={styles.name}>{name}</h3>
                    <p className={styles.price}>A partir de <strong>{price}</strong></p>
                </div>
            </div>
        </Link>
    );
};

export default CardDestino;
