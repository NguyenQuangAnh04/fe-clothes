import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import useCreateCategory from "../../hook/category/useCreateCategory";
import useUpdateCategory from "../../hook/category/useUpdateCategory";
import type { CategoryDTO } from "../../types/category";

type ModalCategory = {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData: CategoryDTO | null;
};

const emptyForm: CategoryDTO = {
  id: 0,
  category_name: "",
  description: "",
  totalProduct: 0,
  createdAt: "",
  updatedAt: "",
};
const ModalCategory: React.FC<ModalCategory> = ({
  isOpen,
  onClose,
  mode,
  initialData,
}) => {
  const [formData, setFormData] = useState<CategoryDTO>(emptyForm);
  const { mutateAsync: mutationCreateCategory } = useCreateCategory();
  const { mutateAsync: mutationUpdateCategory } = useUpdateCategory();

  const handleInputChange = (field: keyof CategoryDTO, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData(initialData);
    } else {
      setFormData(emptyForm);
    }
  }, [initialData, mode]);

  if (!isOpen) return null;
  const handleAddCategory = async () => {
    try {
      await mutationCreateCategory(formData);
      toast.success("Thêm danh mục thành công");
      onClose();
    } catch {
      toast.error("Thêm danh mục thất bại");
    }
  };

  const handleUpdateCategory = async () => {
    try {
      await mutationUpdateCategory(formData);
      console.log(formData);
      toast.success("Cập nhật danh mục thành công");
      onClose();
    } catch {
      toast.error("Cập nhật danh mục thất bại");
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black/40 ">
      <div className="max-w-4xl bg-white w-full rounded-2xl">
        <div className="flex justify-between p-3">
          <h1>Thêm danh mục mới</h1>
          <button
            onClick={onClose}
            className="border border-gray-300 rounded-full flex items-center justify-center cursor-pointer w-5 h-5 "
          >
            <X size={20} />
          </button>
        </div>
        <form className="p-3">
          <div className="flex flex-col space-y-2">
            <label htmlFor="">Tên danh mục</label>
            <input
              type="text"
              name=""
              value={formData.category_name}
              onChange={(e) =>
                handleInputChange("category_name", e.target.value)
              }
              id=""
              className="focus:ring-0 focus:outline-none border border-gray-300 rounded px-2 py-1"
              placeholder="Nhập tên danh mục"
            />
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="">Mô tả</label>
            <textarea
              rows={3}
              name=""
              onChange={(e) => handleInputChange("description", e.target.value)}
              value={formData.description}
              id=""
              className="focus:ring-0 focus:outline-none border border-gray-300 rounded px-2 py-1"
              placeholder="Nhập mô tả"
            />
          </div>
        </form>
        <div className="flex gap-2 justify-end mr-3 mb-2">
          <button
            className="relative overflow-hidden bg-blue-600 text-white px-4 py-2 rounded cursor-pointer transition-all duration-100 group"
            onClick={() =>
              mode === "create" ? handleAddCategory() : handleUpdateCategory()
            }
          >
            <span className="absolute inset-0 w-0  bg-green-500 transition-all duration-500 group-hover:w-full"></span>
            <span className="relative z-10">
              {mode === "create" ? "Thêm danh mục" : "Cập nhật danh mục"}
            </span>
          </button>
          <button
            className="relative overflow-hidden border  border-gray-300 px-4 py-2 rounded cursor-pointer transition-all duration-300 group  hover:text-white"
            onClick={onClose}
          >
            <span className="absolute inset-0 bg-red-500 w-0 transition-all duration-300 group-hover:w-full"></span>
            <span className="relative text-black  z-10">Hủy</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalCategory;
