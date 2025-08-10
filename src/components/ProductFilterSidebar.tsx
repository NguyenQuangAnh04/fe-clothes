import { useState } from "react";
import useBrandQuery from "../hook/brand/useBrandQuery";
type ProductFilterSidebarProps = {
  brand: number | undefined;
  setBrand: (b: number | undefined) => void;
  size: string | undefined;
  setSize: (s: string | undefined) => void;
  minPrice: number | undefined;
  setMinPrice: (n: number | undefined) => void;
  maxPrice: number | undefined;
  setMaxPrice: (n: number | undefined) => void;
};
const ProductFilterSidebar = ({
  brand,
  setBrand,
  size,
  setSize,
  setMinPrice,
  setMaxPrice,
}: ProductFilterSidebarProps) => {
  const { data: branData } = useBrandQuery(undefined, undefined, 100);
  const brants = branData?.brands || [];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  const [tempMinPrice, setTempMinPrice] = useState("");
  const [tempMaxPrice, setTempMaxPrice] = useState("");

  const applyPrice = () => {
    const min = tempMinPrice.trim() === "" ? undefined : Number(tempMinPrice);
    const max = tempMaxPrice.trim() === "" ? undefined : Number(tempMaxPrice);

    if (min !== undefined && max !== undefined && min > max) {
      alert("Giá tối thiểu không được lớn hơn giá tối đa");
      return;
    }

    setMinPrice(min);
    setMaxPrice(max);
  };

  return (
    <div className="sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto w-[270px] pr-3">
      <h2 className="font-semibold text-xl">Bộ lọc tìm kiếm</h2>

      {/* Thương hiệu */}
      <div className="flex flex-col space-y-2 mb-4">
        <h2 className="mb-2">Thương hiệu</h2>
        {brants.map((item, index) => (
          <div key={index} className="flex gap-4 items-center">
            <input
              type="checkbox"
              checked={brand === item.id}
              value={item.id}
              onChange={() => setBrand(brand === item.id ? undefined : item.id)}
              id={`brand-${index}`}
            />
            <label htmlFor={`brand-${index}`}>{item.name}</label>
          </div>
        ))}
      </div>

      {/* Kích cỡ */}
      <div className="flex flex-col space-y-2 mb-4">
        <h2 className="mb-2">Kích cỡ</h2>
        {sizes.map((item, index) => (
          <div key={index} className="flex gap-4 items-center">
            <input
              type="checkbox"
              value={item}
              checked={size === item}
              onChange={() => setSize(size === item ? undefined : item)}
              id={`size-${index}`}
            />
            <label htmlFor={`size-${index}`}>{item}</label>
          </div>
        ))}
      </div>

      {/* Khoảng giá */}
      <div>
        <h2 className="mb-2">Khoảng giá</h2>
        <div className="flex gap-2 mb-2">
          <input
            type="number"
            min={0}
            className="w-[80px] focus:ring-0 px-2 focus:outline-none border border-gray-400 rounded"
            placeholder="Từ"
            value={tempMinPrice}
            onChange={(e) => setTempMinPrice(e.target.value)}
          />
          <input
            type="number"
            min={0}
            className="w-[80px] focus:ring-0 px-2 focus:outline-none border border-gray-400 rounded"
            placeholder="Đến"
            value={tempMaxPrice}
            onChange={(e) => setTempMaxPrice(e.target.value)}
          />
        </div>
        <button
          className="bg-gray-700 cursor-pointer text-white text-center w-full py-1 rounded"
          onClick={applyPrice}
        >
          Áp dụng
        </button>
      </div>
    </div>
  );
};

export default ProductFilterSidebar;
