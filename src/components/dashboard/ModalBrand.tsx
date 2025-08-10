import { X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  useCreateBrand,
  useUpdateBrand,
} from "../../hook/brand/useBrandMutations";
import type { BrandDTO } from "../../types/brand";

type ModalBrand = {
  isOpen: boolean;
  onClose: () => void;
  initialData: BrandDTO | null;
  mode: "edit" | "create";
};

const defaultForm: BrandDTO = {
  id: 0,
  created_at: "",
  updated_at: "",
  name: "",
};
const ModalBrand: React.FC<ModalBrand> = ({
  isOpen,
  onClose,
  initialData,
  mode,
}) => {
  const [formData, setFormData] = useState<BrandDTO>(defaultForm);
  const { mutateAsync: createBrand } = useCreateBrand();
  const { mutateAsync: updateBrand } = useUpdateBrand();
  const handleInputChange = (field: keyof BrandDTO, value: string) => {
    return setFormData((prev) => ({ ...prev, [field]: value }));
  };
  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData(initialData);
    } else {
      setFormData(defaultForm);
    }
  }, [initialData, mode]);
  if (!isOpen) return;
  const handleCreateBrand = async (brand: BrandDTO) => {
    await createBrand(brand);
  };

  const handleUpdateBrand = async (id: number, brand: BrandDTO) => {
    await updateBrand({ id, brandDTO: brand });
  };
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/40 z-50 px-4">
      <div className="bg-white shadow-lg max-w-md w-full rounded ">
        <div className="flex justify-between px-2 border-b border-b-gray-300 py-4">
          <h2 className="text-xl font-semibold text-gray-800">
            {mode === "create" ? "Thêm thương hiệu " : "Cập nhật thương hiệu"}
          </h2>
          <button className=" " onClick={onClose}>
            <X />
          </button>
        </div>
        <div className="px-2 py-6">
          <label className="block mb-2 font-medium text-gray-700">
            Tên thương hiệu
          </label>
          <input
            type="text"
            value={formData.name}
            name=""
            onChange={(e) => handleInputChange("name", e.target.value)}
            id=""
            className="focus:outline-none focus:ring-0 border px-4 py-2  w-full border-gray-400 rounded "
            placeholder="Nhập tên thương hiệu"
          />
        </div>
        <div className="flex justify-end mr-3 gap-2 mb-3">
          <button
            onClick={onClose}
            className="bg-blue-500 px-4 py-2 rounded text-white cursor-pointer"
          >
            Hủy
          </button>
          <button
            className="bg-blue-500 px-4 py-2 rounded text-white cursor-pointer"
            onClick={() => {
              if (mode === "create") {
                handleCreateBrand(formData);
              } else {
                handleUpdateBrand(formData.id, formData);
              }
              onClose();
            }}
          >
            {mode === "create" ? "Thêm" : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalBrand;
