export const products = [
    {
        id: 1,
        name: "Vortex Gaming PC",
        price: 249.99,
        image: "/assets/images/png/Group 1.png",
        rating: 4,
        type: "pc"
    },
    {
        id: 2,
        name: "D-Link Router DSL2790U",
        price: 249.99,
        image: "/assets/images/png/Group 2.png",
        rating: 4,
        type: "router"
    },
    {
        id: 3,
        name: "Gaming Chair",
        price: 249.99,
        image: "/assets/images/png/Group 3.png",
        rating: 5,
        type: "chair"
    },
    {
        id: 4,
        name: "NZXT H510 Case",
        price: 249.99,
        image: "/assets/images/png/Group 4.png",
        rating: 4,
        type: "case"
    },
    {
        id: 5,
        name: "RTX 4070 GPU",
        price: 249.99,
        image: "/assets/images/png/Group 5.png",
        rating: 5,
        type: "gpu"
    },
    {
        id: 6,
        name: "Centrifugal Fan",
        price: 249.99,
        image: "/assets/images/png/Group 6.png",
        rating: 4,
        type: "fan"
    },
];

export const renderStars = (rating) => {
    return [...Array(5)].map((_, i) =>
        i < rating ? "★" : "⯪"
    );
};