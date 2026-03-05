export interface Destino {
    id: string;
    name: string;
    description: string;
    longDescription: string;
    image: string;
    price: string;
    rating: number;
    duration: string;
}

export const destinos: Destino[] = [
    {
        id: 'paris',
        name: 'Paris, França',
        description: 'A cidade luz! Descubra romance, história e a incrível culinária francesa.',
        longDescription: 'Paris, a capital da França, é uma importante cidade europeia e um centro global de arte, moda, gastronomia e cultura. Sua paisagem urbana do século XIX é cortada por avenidas largas e pelo rio Sena. A cidade é conhecida por marcos como a Torre Eiffel e a catedral gótica de Notre-Dame, do século XII.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop',
        price: 'R$ 8.500',
        rating: 4.8,
        duration: '7 dias'
    },
    {
        id: 'kyoto',
        name: 'Quioto, Japão',
        description: 'Templos antigos, jardins tradicionais e a sublime cultura gueixa.',
        longDescription: 'Quioto, outrora a capital do Japão, é uma cidade na ilha de Honshu. É famosa por seus numerosos templos budistas clássicos, bem como por seus jardins, santuários xintoístas e casas de madeira tradicionais. É também conhecida pelas tradições formais, como os jantares kaiseki e as gueixas, animadoras que atuam frequentemente em Gion.',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop',
        price: 'R$ 11.200',
        rating: 4.9,
        duration: '10 dias'
    },
    {
        id: 'roma',
        name: 'Roma, Itália',
        description: 'Uma viagem no tempo entre as ruínas do Império Romano e obras de arte renascentistas.',
        longDescription: 'Roma é a capital da Itália conhecida pela sua história de quase 3000 anos. O centro da cidade abriga ruínas como as do Fórum e o Coliseu, que evocam o poder do antigo Império Romano. A Cidade do Vaticano, quartel-general da Igreja Católica Romana, tem a Basílica de São Pedro e os Museus do Vaticano, onde está a Capela Sistina, com o teto pintado por Michelangelo.',
        image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1000&auto=format&fit=crop',
        price: 'R$ 7.900',
        rating: 4.7,
        duration: '8 dias'
    },
    {
        id: 'cancun',
        name: 'Cancún, México',
        description: 'Praias paradisíacas de areia branca e mar cristalino no Caribe.',
        longDescription: 'Cancún, uma cidade mexicana na Península de Iucatã, banhada pelo Mar do Caribe, é conhecida pelas suas praias, pelos inúmeros resorts e pela vida noturna animada. É composta por duas áreas distintas: o mais tradicional El Centro e a Zona Hoteleira, uma longa e estreita faixa à beira-mar com hotéis de grande porte, discotecas, lojas e restaurantes.',
        image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=1000&auto=format&fit=crop',
        price: 'R$ 5.400',
        rating: 4.6,
        duration: '5 dias'
    }
];
