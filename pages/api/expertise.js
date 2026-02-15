const expertise = [
    {
        id: 0,
        title: 'HTML, CSS, JavaScript',
        image: '/images/htmlcssjs.jpg',
    },
    {
        id: 1,
        title: 'React & Next JS',
        image: '/images/next.png',
    },
   
    {
        id: 2,
        title: 'WordPress & Shopify',
        image: '/images/wpshopify.jpg',
    },

]

export default function handler(req, res) {
    res.status(200).json(expertise)
}
