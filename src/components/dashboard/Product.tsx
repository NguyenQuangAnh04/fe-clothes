import { Edit, Eye, Filter, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { findAllCategoies } from "../../api/categoryService";

import useBrandQuery from "../../hook/brand/useBrandQuery";
import useDeleteProduct from "../../hook/product/useDeleteProduct";
import useProductsQuery from "../../hook/product/useProductsQuery";
import type { CategoryDTO } from "../../types/category";
import { type ProductDTO } from "../../types/product";
import ModalProduct from "./ModalProduct";
import ModalViewProduct from "./ModalViewProduct";

export interface ProductResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  products: ProductDTO[];
}
const Product = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductDTO | null>(
    null
  );
  const [page, setPage] = useState(0);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [filterName, setFilterName] = useState("");
  const [filterBrand, setFilterBrand] = useState<number | undefined>();

  const [filterCategoryId, setFilterCategoryId] = useState<
    number | undefined
  >();
  const { mutateAsync: mutateDeleteProduct } = useDeleteProduct();
  const [brand, setBrand] = useState<number | undefined>();

  const [category, setCategory] = useState<CategoryDTO[]>([]);
  const [sex, setSex] = useState<string>("");
  const [filtexSex, setFilterSex] = useState("");
  const { data: branData } = useBrandQuery(undefined, undefined, 100);
  const { data, error, isError } = useProductsQuery(
    page,
    4,
    filterName,
    filterCategoryId,
    filtexSex ? filtexSex : undefined,
    undefined,
    undefined,
    undefined,
    filterBrand
  );
  const [modalViewProduct, setModalViewProduct] = useState(false);
  const brands = branData?.brands || [];
  useEffect(() => {
    const load = async () => {
      try {
        const res = await findAllCategoies();
        setCategory(res.data.categories || []);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);
  const products = data?.products || [];
  const handleDeleteProduct = async (id: number) => {
    try {
      await mutateDeleteProduct(id);
      toast.success("Xóa sản phẩm thành công!");
    } catch {
      toast.error("Xóa sản phẩm thất bại");
    }
  };
  const handleFilter = () => {
    setFilterName(name);
    setFilterCategoryId(categoryId);
    setFilterSex(sex);
    setFilterBrand(brand);
    setPage(0);
  };
  return (
    <div className="p-4 overflow-y-auto">
      <div className="flex justify-between">
        <div>
          <p className="text-sm ">Quản lý tất cả sản phẩm trong giỏ hàng</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex gap-2 bg-blue-500 px-4 py-1 rounded-lg items-center text-white "
        >
          <Plus size={20} /> Thêm sản phẩm
        </button>
      </div>

      <div className="flex items-center max-w-[300px] w-full mb-4 justify-between shadow-sm border border-gray-200 rounded-lg p-2">
        <div>
          <p>Tổng sản phẩm</p>
          <p className="font-semibold text-xl">{data?.totalItems}</p>
        </div>
        <div className="bg-blue-100 p-3 rounded-full">
          <div className="w-6 h-6 bg-blue-600 rounded"></div>
        </div>
      </div>

      <div className="flex gap-2 justify-between ">
        <div className="relative flex-1">
          <input
            type="text"
            className="py-1 focus:ring-0 focus:outline-none pl-8 border px-4 border-gray-300  rounded w-full "
            name=""
            id=""
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tìm kiếm sản phẩm"
          />
          <button className="absolute left-2 top-1  text-gray-400">
            <Search size={20} />
          </button>
        </div>

        <div className="flex gap-3 ">
          <select
            name=""
            value={categoryId}
            onChange={(e) =>
              setCategoryId(e.target.value ? Number(e.target.value) : undefined)
            }
            id=""
            className="cursor-pointer focus:ring-0 focus:outline-none border border-gray-300 rounded px-4 text-sm "
          >
            <option value="">Tất cả danh mục</option>
            {category
              .filter((item) => item && item.category_name)
              .map((item) => (
                <option value={item.id} key={item.id}>
                  {item.category_name}
                </option>
              ))}
          </select>
          <select
            className="cursor-pointer focus:ring-0 focus:outline-none border border-gray-300 rounded px-4 text-sm"
            onChange={(e) =>
              setBrand(e.target.value ? Number(e.target.value) : undefined)
            }
            value={brand}
          >
            <option value="">Tất cả</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>

          <select
            className="cursor-pointer focus:ring-0 focus:outline-none border border-gray-300 rounded px-4 text-sm"
            onChange={(e) => setSex(e.target.value)}
            value={sex}
          >
            <option value="">Tất cả</option>
            <option value="men">Nam</option>
            <option value="woman">Nữ</option>
          </select>
          <button
            className="cursor-pointer px-4  border border-gray-300 rounded hover:bg-gray-50 flex items-center gap-2"
            onClick={handleFilter}
          >
            <Filter size={20} />
            Lọc
          </button>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg p-2 shadow-sm  mt-5">
        <div className="">
          <table className="w-full ">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Sản phẩm
                </th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Danh mục
                </th>
                {/* <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Giá
                </th> */}
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Tồn kho
                </th>
                {/* <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Trạng thái
                </th> */}
                <th className="text-left py-3 px-4 font-semibold text-gray-700">
                  Ngày tạo
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="">
              {products.map((item, index) => (
                <tr key={index} className="border-gray-200">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image_url || ""}
                        alt={item.productName}
                        className="w-12 h-12 object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-900">
                          {item.productName}
                        </p>
                        <p className="text-sm text-gray-500">ID: {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">{item.categoryName}</td>

                  <td className="px-4 py-4">
                    <span
                      className={`text-sm py-1 px-2 rounded-xl ${
                        item.stock > 0
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.stock} sản phẩm
                    </span>
                  </td>
                  {/* <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-sm rounded-xl ${
                        item.status === "ACTIVE"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100  text-gray-800"
                      }`}
                    >
                      {item.status === ProductStatus.ACTIVE
                        ? "Đang bán"
                        : "Ngừng bán"}
                    </span>
                  </td> */}
                  <td className="px-4 py-2">
                    {new Date(item.createdAt).toLocaleDateString("vi-VN")}
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-3 items-center justify-center">
                      <button
                        className="text-blue-400 cursor-pointer"
                        onClick={() => {
                          setModalViewProduct(true);
                          setSelectedProduct(item);
                        }}
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        className="text-green-400 cursor-pointer"
                        onClick={() => {
                          setShowEditModal(true);
                          setSelectedProduct(item);
                        }}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="text-red-400 cursor-pointer"
                        onClick={() => handleDeleteProduct(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between z-20 relative ">
          <div>
            Hiển thị {products.length} trên {data?.totalItems || 0} sản phẩm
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
              disabled={!data?.products || page >= data.totalPages - 1}
              onClick={() => setPage(page + 1)}
            >
              Sau
            </button>
          </div>
        </div>
      </div>
      {showCreateModal && (
        <ModalProduct
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          mode="create"
        />
      )}

      {showEditModal && (
        <ModalProduct
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          initialData={selectedProduct}
          mode="edit"
        />
      )}

      {modalViewProduct && (
        <ModalViewProduct
          isOpen={modalViewProduct}
          onClose={() => setModalViewProduct(false)}
          initial={selectedProduct}
        />
      )}
      {isError && <p className="text-red-500">{error?.message}</p>}
    </div>
  );
};

export default Product;
