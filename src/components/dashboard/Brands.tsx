import { Edit, Trash2 } from "lucide-react";
import { useState } from "react";
import { useDeleteBrand } from "../../hook/brand/useBrandMutations";
import useBrandQuery from "../../hook/brand/useBrandQuery";
import type { BrandDTO } from "../../types/brand";
import ModalBrand from "./ModalBrand";

export interface BrandResponse {
  totalItems: number;
  brands: BrandDTO[];
  totalPages: number;
}

const Brands = () => {
  const [page, setPage] = useState<number>(0);
  const [name, setName] = useState<string>("");

  const { data } = useBrandQuery(page, name || undefined);
  const brands = data?.brands || [];
  const [selectBrand, setSelectBrand] = useState<BrandDTO | null>(null);
  const { mutateAsync: deleteBrand } = useDeleteBrand();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const handleDeleteBrand = async (id: number) => {
    await deleteBrand(id);
  };
  return (
    <div className="p-6 ">
      <h1 className="text-3xl font-semibold mb-6">Thương hiệu</h1>

      <div className="mb-6">
        <label
          htmlFor="searchBrand"
          className="block mb-2 text-gray-700 font-medium"
        >
          Tìm kiếm thương hiệu
        </label>
        <div className="flex justify-between">
          <input
            id="searchBrand"
            type="text"
            className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Nhập tên thương hiệu"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="bg-blue-500 px-2 text-white cursor-pointer rounded"
          >
            Thêm thương hiệu
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-md border border-gray-300">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-gray-700 font-semibold">
            <tr>
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Tên</th>
              <th className="text-left px-4 py-3">Ngày thêm</th>
              <th className="text-left px-4 py-3">Ngày sửa</th>
              <th className="text-left px-4 py-3">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {brands.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-500">
                  Không có dữ liệu
                </td>
              </tr>
            )}
            {brands.map((item) => (
              <tr
                key={item.id}
                className="border-t border-gray-200 odd:bg-white even:bg-gray-50 hover:bg-blue-50"
              >
                <td className="px-4 py-3">{item.id}</td>
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">
                  {new Date(item.created_at).toLocaleDateString("vi-VN")}
                </td>
                <td className="px-4 py-3">
                  {new Date(item.updated_at).toLocaleDateString("vi-VN") ??
                    "Chưa có"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-4">
                    <button
                      className="text-green-600 hover:text-green-800 transition cursor-pointer"
                      aria-label={`Edit brand ${item.name}`}
                      onClick={() => {
                        setSelectBrand(item);
                        setIsUpdateModalOpen(true);
                      }}
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      className="text-red-600 hover:text-red-800 transition cursor-pointer"
                      aria-label={`Delete brand ${item.name}`}
                      onClick={() => handleDeleteBrand(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between z-20 relative mt-5 px-2 mb-4">
          <div>
            Hiển thị {brands.length} trên {data?.totalItems || 0} thương hiệu
          </div>
          <div className="flex gap-2">
            <button
              disabled={page === 0}
              className="cursor-pointer"
              onClick={() => setPage(page - 1)}
            >
              Trước
            </button>
            {data &&
              Array.from({ length: data.totalPages }, (_, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 border cursor-pointer border-blue-300  rounded ${
                    page === i ? "bg-blue-500 text-white" : ""
                  }`}
                  onClick={() => setPage(i)}
                >
                  {i + 1}
                </button>
              ))}{" "}
            {/* {products.} */}
            <button
              className="cursor-pointer"
              disabled={!data?.brands || page >= data.totalPages - 1}
              onClick={() => setPage(page + 1)}
            >
              Sau
            </button>
          </div>
        </div>
      </div>
      {isCreateModalOpen && (
        <ModalBrand
          initialData={selectBrand}
          isOpen={isCreateModalOpen}
          mode="create"
          onClose={() => setIsCreateModalOpen(false)}
        />
      )}
      {isUpdateModalOpen && selectBrand && (
        <ModalBrand
          initialData={selectBrand}
          isOpen={isUpdateModalOpen}
          mode="edit"
          onClose={() => setIsUpdateModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Brands;
