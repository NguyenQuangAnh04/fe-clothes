import { X } from "lucide-react";
import type { ProductDTO } from "../../types/product";

type ModalViewProduct = {
  isOpen: boolean;
  onClose: () => void;
  initial: ProductDTO | null;
};
const ModalViewProduct: React.FC<ModalViewProduct> = ({
  isOpen,
  onClose,
  initial,
}) => {
  if (!isOpen) return;
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/40">
      <div className="max-w-4xl w-full rounded relative bg-white overflow-y-auto">
        <div className="">
          <button
            className="absolute top-0 right-2 cursor-pointer w-5 h-5 rounded-full "
            onClick={onClose}
          >
            <X />
          </button>
          <h2 className="text-center font-semibold text-2xl ">
            Thông tin sản phẩm
          </h2>
          <div className="flex justify-between p-7">
            <div className="">
              <label className="text-[17px]" htmlFor="">
                Tên sản phẩm
              </label>
              <p className="text-sm text-gray-500">{initial?.productName}</p>
              <label className="text-[17px]" htmlFor="">
                Giá
              </label>
              <p className="text-sm text-gray-500">{initial?.price}</p>
              <label className="text-[17px]" htmlFor="">
                Danh mục
              </label>
              <p className="text-sm text-gray-500">{initial?.categoryName}</p>
            </div>
            <div className="border-l border-gray-400  w-px mx-4"></div>{" "}
            <img
              src={initial?.image_url}
              className="max-w-2xs w-full max-h-80 object-contain"
              alt=""
            />
          </div>
          <div>
            <h2 className="px-5">Biến thể sản phẩm</h2>
            <div>
              {initial?.variants.map((variant, index) => (
                <div className="flex  flex-col p-5" key={index}>
                  <div className="flex gap-4 text-gray-500">
                    <div className="flex gap-2 text-sm">
                      <p>Màu sắc: </p>
                      <span>{variant.color}</span>
                    </div>
                    <div className="flex gap-2 text-sm">
                      <p>Size: </p>
                      <span>{variant.size}</span>
                    </div>
                    <div className="flex gap-2 text-sm">
                      <p>Còn lại: </p>
                      <span>{variant.quantity}</span>
                    </div>
                  </div>
                  <div>
                    <h1>Hình ảnh sản phẩm</h1>
                    <div className="flex gap-5 flex-wrap mx-auto items-center justify-center">
                      {variant.images.map((item, i) => (
                        <img
                          key={i}
                          src={item.image_url}
                          alt=""
                          className="max-w-[150px] w-full max-h-[250px] h-full object-contain border border-gray-400 rounded"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalViewProduct;
