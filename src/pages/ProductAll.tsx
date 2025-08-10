import { useState } from "react";
import Cart from "../components/Cart";
import HeaderProp from "../components/HeaderProp";
import ProductFilterSidebar from "../components/ProductFilterSidebar";
import ProductListSidebar from "../components/ProductListSidebar";

const ProductAll = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  // State filter ở đây
  const [brand, setBrand] = useState<number | undefined>();
  const [size, setSize] = useState<string | undefined>();
  const [minPrice, setMinPrice] = useState<number | undefined>();
  const [maxPrice, setMaxPrice] = useState<number | undefined>();

  return (
    <div>
      <HeaderProp onCartOpen={() => setIsCartOpen(true)} />
      <div className="flex gap-3 mt-20 w-full max-w-[1650px] px-4 lg:px-6 xl:px-8">
        <div className="sticky top-24 h-fit">
          <ProductFilterSidebar
            brand={brand}
            setBrand={setBrand}
            size={size}
            setSize={setSize}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </div>
        <div className="flex-1 bg-white">
          <ProductListSidebar
            brand={brand}
            size={size}
            minPrice={minPrice}
            maxPrice={maxPrice}
          />
        </div>
      </div>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};

export default ProductAll;
