import { Link, useSearchParams } from "react-router-dom";
import { products, renderStars } from "../../utils/helper";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const searchParams = useSearchParams()
  const type = searchParams[0].get("type")

  const filteredProducts = type ? products.filter(p => p.type === type) : products;

  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto flex flex-col items-center justify-center py-14 px-3 sm:px-4 md:px-6 ">

      <div className="flex gap-4 overflow-x-auto whitespace-nowrap  mb-5 border border-gray-300 rounded-lg p-4">
        <Link to="/?type=pc" className={`px-4 py-2 border border-gray-300 ${type === "pc" ? "bg-gray-200" : ""}`}>
          PC
        </Link>

        <Link to="/?type=router" className={`px-4 py-2 border border-gray-300 ${type === "router" ? "bg-gray-200" : ""}`}>
          Router
        </Link>

        <Link to="/?type=chair" className={`px-4 py-2 border border-gray-300 ${type === "chair" ? "bg-gray-200" : ""}`}>
          Chair
        </Link>

        <Link to="/?type=case" className={`px-4 py-2 border border-gray-300 ${type === "case" ? "bg-gray-200" : ""}`}>
          Case
        </Link>

        <Link to="/?type=gpu" className={`px-4 py-2 border border-gray-300 ${type === "gpu" ? "bg-gray-200" : ""}`}>
          GPU
        </Link>

        <Link to="/?type=fan" className={`px-4 py-2 border border-gray-300 ${type === "fan" ? "bg-gray-200" : ""}`}>
          Fan
        </Link>
      </div>

      <div className=" grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {filteredProducts.map((item) => (

          <div key={item.id} onClick={() => navigate(`/product/${item.id}`)} className=" w-full max-w-sm rounded-xl border border-gray-200 p-4 hover:shadow-[0_1px_12px_rgba(0,0,0,0.3)] transition-all duration-300">

            <div className="relative rounded-lg  flex justify-center ">
              <img src={item.image} alt={item.name} className="h-40 sm:h-48 object-contain p-2 bg-gray-200 w-full " />

              <span className="absolute top-2 right-2 cursor-pointer">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="16" fill="white" />
                  <path d="M23.0255 9.69932C22.1056 9.14181 21.0157 8.90678 19.9382 9.03351C18.8606 9.16025 17.8607 9.64106 17.1055 10.3956L16.0025 11.4463H15.9767L14.8866 10.3956C14.1314 9.64106 13.1315 9.16025 12.0539 9.03351C10.9764 8.90678 9.88655 9.14181 8.96659 9.69932C8.42895 10.0362 7.97572 10.4849 7.63985 11.0127C7.30399 11.5404 7.09394 12.134 7.02502 12.7503C6.95609 13.3665 7.03002 13.9898 7.24142 14.5749C7.45282 15.16 7.79637 15.6921 8.24706 16.1325L15.9465 24L16.1016 23.8499L16.149 23.8958L23.758 16.1325C24.2081 15.6913 24.5508 15.1584 24.7611 14.5728C24.9715 13.9872 25.0443 13.3635 24.9741 12.7472C24.9039 12.131 24.6926 11.5376 24.3555 11.0103C24.0184 10.4831 23.5641 10.0352 23.0255 9.69932V9.69932Z" stroke="#73A4E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
            </div>

            <h3 className="mt-4 font-bold text-lg sm:text-xl md:text-2xl text-gray-800">{item.name}</h3>

            <div className="flex justify-between items-center mt-10">
              <p className="font-semibold text-lg sm:text-xl md:text-2xl">${item.price}</p>

              <div className="text-yellow-400 text-lg sm:text-xl md:text-2xl">
                {renderStars(item.rating)}
              </div>
            </div>

            <div className="flex justify-between items-center mt-3">
              <button className="border rounded-full px-10 py-4 sm:px-8 sm:py-4 text-[16px] font-medium hover:bg-gray-200"> Buy Now </button>

              <button className="bg-[#73A4E0] text-white w-12 h-12 rounded-full flex items-center justify-center">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.4984 16.2458H16.249V22.4952C16.249 22.8267 16.1173 23.1446 15.8829 23.379C15.6485 23.6134 15.3306 23.7451 14.9991 23.7451C14.6677 23.7451 14.3497 23.6134 14.1153 23.379C13.881 23.1446 13.7493 22.8267 13.7493 22.4952V16.2458H7.49988C7.16839 16.2458 6.85048 16.1142 6.61608 15.8798C6.38168 15.6454 6.25 15.3275 6.25 14.996C6.25 14.6645 6.38168 14.3466 6.61608 14.1122C6.85048 13.8778 7.16839 13.7461 7.49988 13.7461H13.7493V7.4967C13.7493 7.16522 13.881 6.8473 14.1153 6.61291C14.3497 6.37851 14.6677 6.24683 14.9991 6.24683C15.3306 6.24683 15.6485 6.37851 15.8829 6.61291C16.1173 6.8473 16.249 7.16522 16.249 7.4967V13.7461H22.4984C22.8299 13.7461 23.1478 13.8778 23.3822 14.1122C23.6166 14.3466 23.7483 14.6645 23.7483 14.996C23.7483 15.3275 23.6166 15.6454 23.3822 15.8798C23.1478 16.1142 22.8299 16.2458 22.4984 16.2458Z" fill="white" />
                </svg>
              </button>
            </div>
          </div>

        ))}

      </div>
    </div>
  );
}