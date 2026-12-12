const produtos = [
  {
    id: 1,
    title: 'Caneca do programador',
    price: 39.9,
    image: 'https://placehold.co/300x300?text=Caneca'
  },
  {
    id: 2,
    title: 'Camiseta Olá, mundo',
    price: 59.9,
    image: 'https://placehold.co/300x300?text=Camiseta'
  },
  {
    id: 3,
    title: 'Sapato do Drip',
    price: 199.9,
    image: 'https://i.scdn.co/image/ab67616d0000b2732f0cfc277eda5749b4c85e3f'
  }
];

export function GET() {
  return Response.json(produtos);
}