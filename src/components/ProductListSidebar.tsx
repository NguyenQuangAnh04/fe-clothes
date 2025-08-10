import { useNavigate } from "react-router-dom";
import useProductsQuery from "../hook/product/useProductsQuery";

type ProductListSidebarProps = {
  brand: number | undefined;
  size: string | undefined;
  minPrice: number | undefined;
  maxPrice: number | undefined;
};

const ProductListSidebar = ({
  brand,
  size,
  minPrice,
  maxPrice,
}: ProductListSidebarProps) => {
  const { data } = useProductsQuery(
    undefined,
    20,
    undefined,
    undefined,
    undefined,
    size,
    minPrice,
    maxPrice,
    brand
  );
  console.log("size" + size, "brand" + brand)
  const navigate = useNavigate();
  const handleClickImage = (slug: string) => {
    navigate(`/product-details/${slug}`);
  };

  return (
    <div className="grid grid-cols-4 gap-1 max-w-[1280px] mx-auto justify-center">
      {data?.products.map((item, index) => (
        <div
          className="max-w-[375px] w-full max-h-[661px] flex flex-col px-6 "
          key={index}
        >
          <div className="group relative">
            <img
              src={item.image_url}
              alt=""
              className="w-[375px] max-h-[563px]"
            />
            <img
              src={item.variants[0].images[1].image_url}
              alt=""
              className="opacity-0 w-0 absolute top-0 left-0 right-0 group-hover:opacity-100 group-hover:w-full transition-opacity duration-500 cursor-pointer"
              onClick={() => handleClickImage(item.slug)}
            />
          </div>
          <div className="flex items-center flex-col justify-center mt-2">
            <h3 className="text-[13px]">{item.productName}</h3>
            <p>${item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListSidebar;
