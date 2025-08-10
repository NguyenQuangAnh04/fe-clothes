import { useNavigate } from "react-router-dom";
import type { ProductVariantDTO } from "../types/product";

interface ProductListItem {
  id: number;
  productName: string;
  price: number;
  image_url: string;
  slug: string;
  variants: ProductVariantDTO[];
}
interface ProductListProps {
  title: string;
  products: ProductListItem[];
}
const ProductList = ({ title, products }: ProductListProps) => {
  const navigate = useNavigate();
  const handleProductClick = (slug: string) => {
    navigate(`/product-details/${slug}`);
  };
  return (
    <div className="max-w-[1650px] w-full mx-auto x-4 lg:px-6 xl:px-8 mt-10">
      <h1 className="text-center text-3xl font-semibold mb-2">{title}</h1>
      <div className="relative overflow-hidden">
        {/* {products.length > 4 && (
          <div className="">
            <button
              className="w-13 h-13 rounded-full bg-white text-black absolute right-0 top-1/2"
              onClick={handleNext}
            >
              &gt;
            </button>
            <button
              className="w-13 h-13 rounded-full bg-white text-black absolute left-0 top-1/2"
              onClick={handlePrev}
            >
              &lt;
            </button>
          </div>
        )} */}
        <div className=" flex gap-4 justify-center">
          {products.map((item, index) => (
            <div
              className=" flex flex-col items-center  max-w-[240px] max-h-[360px] group  "
              key={index}
            >
              <div className="  relative overflow-hidden w-full h-full ">
                <img
                  className="w-full h-full object-contain"
                  src={item.image_url}
                  onClick={() => handleProductClick(item.slug)}
                  alt=""
                />
                <img
                  className="w-full absolute top-0 left-0  h-full opacity-0 object-cover group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                  src={item?.variants?.[0]?.images?.[1]?.image_url}
                  onClick={() => handleProductClick(item.slug)}
                  alt=""
                />
                {/* <button
                  key={index}
                  className="w-8 h-8 absolute right-6 bottom-2 bg-white opacity-0 transform translate-y-full group-hover:translate-y-0 group-hover:opacity-100 
              transition-all duration-300 ease-in-out "
                 
                >
                  +
                </button> */}
              </div>
              <h2 className="text-center text-sm font-medium mt-2 ">
                {item.productName}
              </h2>
              <p>{item.price}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="text-center mt-8 relative group">
        <button className="bg-black text-white px-8 py-2  transition-colors relative cursor-pointer" onClick={() => navigate("/products-all")}>
          <span className="absolute inset-0 w-0 bg-white opacity-0 group-hover:opacity-100 group-hover:w-full transition-all duration-300 "></span>
          <span className="relative z-10 group-hover:text-black transition-colors duration-300">
            View all
          </span>
        </button>
      </div>
    </div>
  );
};

export default ProductList;
