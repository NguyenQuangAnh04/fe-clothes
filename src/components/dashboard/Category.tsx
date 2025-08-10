import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "react-toastify";
import { findAllCategoies } from "../../api/categoryService";
import type { CategoryDTO } from "../../types/category";
import ModalCategory from "./ModalCategory";
import useDeleteCategory from "../../hook/category/useDeleteCategory";

interface CategoryResponse {
  totalItems: number;
  totalPages: number;
  categories: CategoryDTO[];
}
const Category = () => {
  const [page, setPage] = useState(0);
  const [selectCategory, setSelectedCategory] = useState<CategoryDTO | null>(
    null
  );
  const { data: categoryData } = useQuery<CategoryResponse, Error>({
    queryKey: ["categories", page],
    queryFn: async () => {
      const res = await findAllCategoies(page);
      return res.data;
    },
    placeholderData: keepPreviousData,
  });

  const category = categoryData?.categories || [];
  const [isCreateModalCategory, setIsCreateModalCategory] = useState(false);
  const [isEditModalCategory, setIsEditModalCategory] = useState(false);
  const { mutateAsync: mutationDeleteCategory } = useDeleteCategory();

  const handleDeleteCategory = async (id: number) => {
    try {
      await mutationDeleteCategory(id);
      toast.success("Xóa danh mục thành công");
    } catch  {
      toast.error("Xóa danh mục thất bại");
    }
  };
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Category Management</h1>
        <button
          onClick={() => setIsCreateModalCategory(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus /> <span>Thêm danh mục</span>
        </button>
      </div>

      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <table className="overflow-x-auto w-full ">
          <thead className="border-b border-gray-200">
            <tr className="bg-gray-100 text-left">
              <th className="py-3 px-4 font-semibold text-gray-700">ID</th>
              <th className="py-3 px-4 font-semibold text-gray-700">
                Tên danh mục
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700">Mô tả</th>
              <th className="py-3 px-4 font-semibold text-gray-700">
                Số sản phẩm
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700">
                Trạng thái
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700">
                Ngày tạo
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700">
                Ngày sửa
              </th>
              <th className="py-3 px-4 font-semibold text-gray-700 text-center">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody>
            {category.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b border-gray-200">
                  {category.id}
                </td>
                <td className="py-2 px-4 border-b border-gray-200">
                  {category.category_name}
                </td>
                <td className="py-2 px-4 border-b border-gray-200">
                  {category.description}
                </td>
                <td className="py-2 px-4 border-b border-gray-200">
                  {category.totalProduct}
                </td>
                <td className="py-2 px-4 ">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      category.totalProduct > 0
                        ? "bg-green-200 text-green-800"
                        : "bg-red-200 text-red-800"
                    }`}
                  >
                    {category.totalProduct > 0 ? "Còn hàng" : "Hết hàng"}
                  </span>
                </td>
                <td className="py-2 px-4 border-b border-gray-200">
                  {new Date(category.createdAt).toLocaleDateString("vn-VN")}
                </td>
                <td className="py-2 px-4 border-b border-gray-200">
                  {new Date(category.updatedAt).toLocaleDateString("vn-VN")}
                </td>
                <td className=" border-b border-gray-200 py-2 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      className="text-yellow-400 rounded hover:bg-yellow-50 transition-colors cursor-pointer"
                      onClick={() => {
                        setSelectedCategory(category);
                        setIsEditModalCategory(true);
                      }}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      className="text-red-600  rounded hover:bg-red-50 transition-colors cursor-pointer"
                      onClick={() => handleDeleteCategory(category.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end pr-2 space-x-2 mt-5 mb-4">
          <button
            disabled={page === 0}
            onClick={() => setPage(Math.max(0, page - 1))}
            className="cursor-pointer"
          >
            Trước
          </button>
          {categoryData &&
            Array.from({ length: categoryData?.totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`cursor-pointer w-7 h-7 flex items-center justify-center ${
                  page === i
                    ? "bg-blue-400 text-white"
                    : "border border-blue-500"
                }`}
              >
                {i + 1}
              </button>
            ))}
          <button
            disabled={!categoryData || page >= categoryData?.totalPages - 1}
            onClick={() => setPage(page + 1)}
            className="cursor-pointer"
          >
            Sau
          </button>
        </div>
      </div>
      {isCreateModalCategory && (
        <ModalCategory
          isOpen={isCreateModalCategory}
          mode="create"
          initialData={selectCategory}
          onClose={() => setIsCreateModalCategory(false)}
        />
      )}

      {isEditModalCategory && (
        <ModalCategory
          isOpen={isEditModalCategory}
          mode="edit"
          initialData={selectCategory}
          onClose={() => setIsEditModalCategory(false)}
        />
      )}
    </div>
  );
};

export default Category;
