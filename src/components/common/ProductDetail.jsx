import { useParams } from "react-router-dom";
import { products, renderStars } from "../../utils/helper";
import { useState } from "react";
const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find((item) => item.id === Number(id));

    const [qty, setQty] = useState(1);
    if (!product) return <h1>Product not found</h1>;

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-8 flex flex-col md:flex-row gap-8 md:gap-12">

            <div className="w-full md:w-1/2 flex flex-col items-center justify-center">
                <div className="bg-blue-100 rounded-xl">
                    <img src={product.image} className="w-108 h-100 p-3 object-contain" />
                </div>

                <div className="flex gap-3 sm:gap-5 mt-4 overflow-x-auto">
                    <img src={product.image} className=" h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-32 px-2 sm:px-4 py-2 bg-gray-100 rounded-lg" />
                    <img src={product.image} className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-32 px-2 sm:px-4 py-2 bg-gray-100 rounded-lg" />
                    <img src={product.image} className="h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-32 px-2 sm:px-4 py-2 bg-gray-100 rounded-lg" />
                </div>
            </div>

            <div className="w-1/2">
                <h1 className="text-3xl sm:text-2xl md:text-3xl font-bold">{product.name}</h1>

                <p className="text-gray-500 mt-3">
                    The D-Link DSL-2790U is a high-speed ADSL2+ wireless router with speeds up to 300 Mbps—ideal for browsing, streaming, and gaming.
                    It features four Ethernet ports, strong security, and guest network support. Perfect for reliable internet in homes and small offices </p>

                <h2 className="text-2xl font-semibold mt-4">
                    ${product.price}
                </h2>

                <div className="text-yellow-400 text-2xl mt-2">
                    {renderStars(product.rating)}
                </div>

                <div className="mt-4">
                    <p className="font-medium mb-2">Select Color</p>
                    <div className="flex gap-3">
                        <div className="w-7 h-7 bg-black rounded-full border-2 border-black flex items-center justify-center"><svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M17.7618 1.80488L6.64553 13.074C6.54871 13.1724 6.43366 13.2506 6.30699 13.3039C6.18031 13.3572 6.0445 13.3847 5.90734 13.3847C5.77018 13.3847 5.63436 13.3572 5.50769 13.3039C5.38101 13.2506 5.26597 13.1724 5.16915 13.074L0.305769 8.14374C0.208828 8.04546 0.131931 7.9288 0.0794667 7.8004C0.0270028 7.672 1.44453e-09 7.53438 0 7.3954C-1.44453e-09 7.25642 0.0270028 7.1188 0.0794667 6.9904C0.131931 6.862 0.208828 6.74534 0.305769 6.64706C0.402709 6.54879 0.517795 6.47084 0.644454 6.41765C0.771113 6.36447 0.906865 6.33709 1.04396 6.33709C1.18105 6.33709 1.31681 6.36447 1.44347 6.41765C1.57013 6.47084 1.68521 6.54879 1.78215 6.64706L5.90821 10.8298L16.2872 0.309971C16.483 0.1115 16.7485 0 17.0254 0C17.3022 0 17.5678 0.1115 17.7636 0.309971C17.9593 0.508442 18.0693 0.777627 18.0693 1.05831C18.0693 1.33899 17.9593 1.60817 17.7636 1.80664L17.7618 1.80488Z" fill="white" />
                        </svg></div>
                        <div className="w-7 h-7 bg-[#112D49] rounded-full"></div>
                        <div className="w-7 h-7 bg-[#20E572] rounded-full"></div>
                        <div className="w-7 h-7 bg-[#FFFFFF] rounded-full border border-gray-300"></div>
                        <div className="w-7 h-7 bg-[#73A4E0] rounded-full"></div>
                    </div>
                </div>

                {/* QUANTITY */}
                <div className="mt-4">
                    <p className="font-medium mb-2">Select Quantity</p>
                    <div className="flex items-center gap-3 border border-gray-300 w-fit rounded-lg ">
                        <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)} className="px-4 py-2 bg-gray-200">-</button>
                        <span>{qty}</span>
                        <button onClick={() => setQty(qty + 1)} className="px-4 py-2 bg-blue-500 text-white">+</button>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                    <button className=" bg-blue-800 text-white py-3 rounded-full">
                        Buy Now
                    </button>
                    
                    <button className="border py-3 rounded-full">
                        Add to cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;