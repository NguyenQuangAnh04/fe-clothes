import type { AxiosError } from "axios";
import { Minus, Plus, Upload, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { findAllCategoies } from "../../api/categoryService";

import useCreateProduct from "../../hook/product/useCreateProduct";
import useUpdateProduct from "../../hook/product/useUpdateProduct";
import useUploadMainProduct from "../../hook/product/useUploadMainProduct";
import useUploadVariant from "../../hook/variant/useUploadVariant";
import type { CategoryDTO } from "../../types/category";
import { ProductStatus, type ProductDTO } from "../../types/product";
import useBrandQuery from "../../hook/brand/useBrandQuery";

type ModalProduct = {
  isOpen: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: ProductDTO | null;
};

const defaultFormData: ProductDTO = {
  id: 0,
  productName: "",
  sex: "",
  description: "",
  status: ProductStatus.ACTIVE,
  slug: "",
  brand:"",
  price: 0,
  stock: 0,
  createdAt: "",
  image_url: "",
  categoryName: "",
  categoryId: 0,
  variants: [],
};
const ModalProduct = ({ isOpen, onClose, mode, initialData }: ModalProduct) => {
  const [activeTab, setActiveTab] = useState("general");
  const [mainImagePreview, setMainImagePreview] = useState<string>("");
  const [formData, setFormData] = useState<ProductDTO>(defaultFormData);
  const [category, setCategory] = useState<CategoryDTO[]>([]);
  const [files, setFiles] = useState<File[][]>([]);
  const [fileMain, setFileMain] = useState<File[]>([]);
  const [deletedVariantIds, setDeletedVariantIds] = useState<number[]>([]);
  const { mutateAsync: mutateUploadMainProduct } = useUploadMainProduct();
  const { mutateAsync: mutateUploadVariant } = useUploadVariant();
  const { mutateAsync: mutateCreateProduct } = useCreateProduct();
  const { mutateAsync: mutateUpdateProduct } = useUpdateProduct();
    const { data: branData } = useBrandQuery(undefined, undefined, 100);

  const [isLoading, setIsLoading] = useState(false);
  const handleInputChange = (field: keyof ProductDTO, value: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  useEffect(() => {
    const getCategory = async () => {
      const res = await findAllCategoies();
      setCategory(res.data.categories);
    };
    getCategory();
  }, []);
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    if (!formData.categoryId) {
      toast.error("Vui lòng chọn danh mục sản phẩm!");
      return;
    } // Chỉ upload main image nếu có ảnh
    try {
      const res = await mutateCreateProduct(formData);
      const productId = res.productId;
      const variantIds: number[] = res.variantIds;

      if (fileMain && fileMain.length > 0) {
        await mutateUploadMainProduct({ file: fileMain[0], productId });
      }

      // Chỉ upload variant images nếu có file thực sự
      const hasVariantImages =
        files && files.some((arr) => Array.isArray(arr) && arr.length > 0);
      if (hasVariantImages) {
        const form = new FormData();
        variantIds.forEach((id) => form.append("variantIds", String(id)));
        files.forEach((filesOfVariant, i) => {
          console.log(i);
          if (Array.isArray(filesOfVariant) && filesOfVariant.length > 0) {
            filesOfVariant.forEach((file) => {
             if (variantIds.length == 1) {
               form.append(`files[${0}]`, file);
             } else {
               form.append(`files[${i}]`, file);
             }
            });
          }
        });
        await mutateUploadVariant(form);
      }

      toast.success("Thêm sản phẩm thành công!");
      onClose();
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      toast.error(error.response?.data?.message || "Thêm sản phẩm thất bại");
      console.error(error.response?.data?.message);
    } finally {
      setIsLoading(false);
    }
  };
  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await mutateUpdateProduct({
        product: formData,
        deletedVariantIds,
      });
      const productId = res.data.productId;
      const variantIds: number[] = res.data.variantId;

      if (fileMain.length > 0) {
        await mutateUploadMainProduct({ file: fileMain[0], productId });
      }
      const hasAnyVariantFiles = files.some((file) => file && file.length > 0);
      if (hasAnyVariantFiles) {
        const form = new FormData();
        if (variantIds) {
          variantIds.forEach((item) => form.append("variantIds", String(item)));
        }

        files.forEach((filesOfVariant, i) => {
          if (filesOfVariant && filesOfVariant.length > 0) {
            filesOfVariant.forEach((file) => {
              if (variantIds.length == 1) {
                form.append(`files[${0}]`, file);
              } else {
                form.append(`files[${i}]`, file);
              }
            });
          }
        });
        console.log(form);
        await mutateUploadVariant(form);
        console.log("đã gọi vào trong đây");
      }
      toast.success("Cập nhật sản phẩm thành công!");
      onClose();
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      toast.error(
        error.response?.data?.message
          ? error.response?.data?.message
          : "Cập nhật sản phẩm thất bại"
      );
    } finally {
      setIsLoading(false);
      setDeletedVariantIds([]);
    }
  };
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen]);
  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialData) {
      setFormData(initialData);
      if (initialData.image_url) {
        setMainImagePreview(initialData.image_url);
      }
    } else if (mode === "create") {
      setFormData(defaultFormData);
      setMainImagePreview("");
    }
  }, [isOpen, mode, initialData]);
  const updateVariant = (index: number, field: string, value: unknown) => {
    const update = formData.variants.map((variant, i) =>
      i === index ? { ...variant, [field]: value } : variant
    );
    handleInputChange("variants", update);
  };
  const addVariant = () => {
    const newVariant = {
      size: "",
      color: "",
      quantity: 0,
      price: 0,
      images: [],
    };
    handleInputChange("variants", [...formData.variants, newVariant]);
  };

  const removeVariant = (index: number) => {
    const variant = formData.variants[index];
    if (variant) {
      setDeletedVariantIds((prev) => [...prev, variant.id]);
    }

    handleInputChange(
      "variants",
      formData.variants.filter((_, i) => i !== index)
    );
  };
  const handleMainImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileMain([file]);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setMainImagePreview(result);
        handleInputChange("image_url", result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleVariantImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    variantIndex: number
  ) => {
    const files = e.target.files;
    if (!files?.length) return;
    const newFiles = Array.from(files);
    setFiles((prev) => {
      const copy = [...prev];
      if (!copy[variantIndex]) {
        copy[variantIndex] = [];
      }
      copy[variantIndex] = [...copy[variantIndex], ...newFiles];
      return copy;
    });

    const newImages = newFiles.map((file) => ({
      image_url: URL.createObjectURL(file),
    }));

    const currentImages = formData.variants[variantIndex].images || [];
    updateVariant(variantIndex, "images", [...currentImages, ...newImages]);
    e.target.value = "";
  };
  const handleDeleteImageMain = () => {
    setMainImagePreview("");
    handleInputChange("image_url", null);
    setFileMain([]);
  };
  const removeVariantImage = (variantIndex: number, imageIndex: number) => {
    const currentVariant = formData.variants[variantIndex];
    if (currentVariant.images) {
      const updatedImages = currentVariant.images.map((image, index) =>
        index === imageIndex ? { ...image, image_url: null } : image
      );
      updateVariant(variantIndex, "images", updatedImages);
      setFiles((prev) => {
        const copy = [...prev];
        if (copy[variantIndex]) {
          copy[variantIndex] = copy[variantIndex].filter(
            (_, i) => i !== imageIndex
          );
        }
        return copy;
      });
    }
  };
  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 ">
      <div className="max-w-4xl bg-white w-full max-h-[90vh] overflow-hidden rounded">
        <div className="flex justify-between items-center p-6 ">
          <h2 className="text-4xl border-b-gray-500">Thêm sản phẩm mới</h2>
          <button onClick={onClose}>X</button>
        </div>
        <div className="flex border-b ">
          <button
            onClick={() => setActiveTab("general")}
            className={`px-6 py-2 font-medium ${
              activeTab === "general"
                ? "text-blue-600 border-b-2 border-blue-600"
                : ""
            }`}
          >
            Thông tin chung
          </button>

          <button
            onClick={() => setActiveTab("variants")}
            className={`px-6 py-2 font-medium ${
              activeTab === "variants"
                ? "text-blue-600 border-b-2 border-blue-600"
                : ""
            }`}
          >
            Biến thể
          </button>
        </div>

        <div className="w-full p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
          <form>
            {activeTab === "general" && (
              <div className="space-y-6">
                <div className="">
                  <h2 className="text-sm text-gray-400">Tên sản phẩm</h2>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) =>
                      handleInputChange("productName", e.target.value)
                    }
                    className="w-full p-2 focus:ring-0 focus:outline-none border border-gray-200 rounded-xl"
                    placeholder="Nhập tên sản phẩm"
                  />
                </div>
                <div className="mt-5">
                  <h2 className="text-sm text-gray-400 ">Mô tả sản phẩm</h2>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      handleInputChange("description", e.target.value)
                    }
                    rows={4}
                    className="w-full p-2 focus:ring-0 focus:outline-none border border-gray-200 rounded-xl"
                    placeholder="Nhập mô tả sản phẩm"
                  />
                </div>
                <div className="mt-5">
                  <h2 className="text-sm text-gray-400 ">Giá sản phẩm</h2>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    className="w-full p-2 focus:ring-0 focus:outline-none border border-gray-200 rounded-xl"
                    placeholder="Nhập giá sản phẩm"
                  />
                </div>

                <div className="mt-5">
                  <h2 className="text-sm text-gray-400 ">Giới tính</h2>
                  <select
                    name=""
                    id=""
                    className="max-w-[100px] border border-gray-300 px-4 focus:ring-0 focus:outline-none"
                    onChange={(e) => {
                      handleInputChange("sex", e.target.value);
                    }}
                  >
                    <option value="men">Nam</option>
                    <option value="woman">Nữ</option>
                  </select>
                </div>
                <div className="mt-5">
                  <h2 className="text-sm text-gray-400 ">Danh mục</h2>
                  <select
                    value={formData.categoryId}
                    onChange={(e) =>
                      handleInputChange("categoryId", Number(e.target.value))
                    }
                    className="w-full focus:ring-0 focus:outline-none border border-gray-200 rounded-xl p-2"
                  >
                    <option value="">Chọn danh mục</option>
                    {category.map((categoris, index) => (
                      <option value={categoris.id} key={index}>
                        {categoris.category_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-5">
                  <h2 className="text-sm text-gray-400 ">Thương hiệu</h2>
                  <select
                    value={formData.brand}
                    onChange={(e) => handleInputChange("brand", e.target.value)}
                    className="w-full focus:ring-0 focus:outline-none border border-gray-200 rounded-xl p-2"
                  >
                    <option value="">Chọn danh mục</option>
                    {branData?.brands.map((brand, index) => (
                      <option value={brand.name} key={index}>
                        {brand.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mt-5">
                  <h2 className="block text-sm text-gray-400 ">
                    Hình ảnh sản phẩm
                  </h2>
                  <div>
                    <label className="cursor-pointer">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleMainImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {mainImagePreview.trim() &&
                    mainImagePreview.trim() !== "" && (
                      <div className="mt-5  gap-4 flex justify-center items-center">
                        <div className="relative r">
                          <img
                            src={mainImagePreview}
                            className="w-50 h-50 object-contain rounded-lg flex items-center justify-center"
                          />
                          <button
                            className="absolute -right-2 -top-2 rounded-full  cursor-pointer"
                            onClick={() => handleDeleteImageMain()}
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </div>
                    )}
                </div>
              </div>
            )}

            {activeTab === "variants" && (
              <div>
                <div className="flex justify-between items-center">
                  <h1>Biến thể sản phẩm</h1>
                  <button
                    type="button"
                    onClick={() => addVariant()}
                    className="flex items-center gap-3 bg-blue-500 text-white py-2 px-4 rounded"
                  >
                    <Plus size={16} />
                    <span>Thêm sản phẩm</span>
                  </button>
                </div>

                {formData.variants.map((variant, index) => (
                  <div className="border border-gray-300 px-4 py-2 rounded mt-5">
                    <div className="flex justify-between items-center">
                      <h4>Biến thể {index + 1}</h4>
                      <button
                        onClick={() => removeVariant(index)}
                        className="bg-red-500 w-5 h-5 rounded-full text-white flex items-center justify-center"
                      >
                        <Minus size={16} />
                      </button>
                    </div>

                    <div className="grid grid-cols-3  space-x-2">
                      <div>
                        <h2 className="text-sm text-gray-500">Size</h2>
                        <input
                          type="text"
                          name=""
                          value={variant.size}
                          onChange={(e) =>
                            updateVariant(index, "size", e.target.value)
                          }
                          id=""
                          className="w-full focus:ring-0 px-2 py-1 focus:outline-none border border-gray-300 rounded"
                          placeholder="S,M,L ..."
                        />
                      </div>
                      <div>
                        <h2 className="text-sm text-gray-500">Màu sắc</h2>
                        <input
                          type="text"
                          name=""
                          value={variant.color}
                          onChange={(e) =>
                            updateVariant(index, "color", e.target.value)
                          }
                          id=""
                          className="w-full focus:ring-0 px-2 py-1 focus:outline-none border border-gray-300 rounded"
                          placeholder="Đỏ, xanh ..."
                        />
                      </div>
                      <div>
                        <h2 className="text-sm text-gray-500">Số lượng</h2>
                        <input
                          type="number"
                          value={variant.quantity}
                          onChange={(e) =>
                            updateVariant(
                              index,
                              "quantity",
                              Number(e.target.value)
                            )
                          }
                          name=""
                          id=""
                          className="w-full focus:ring-0 px-2 py-1 focus:outline-none border border-gray-300 rounded"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                      <h2 className="text-sm text-gray-500">Ảnh sản phẩm</h2>
                      <label
                        htmlFor={`variant-upload-${index}`}
                        className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <Upload size={16} />
                        <span className="text-sm">Chọn ảnh</span>
                      </label>

                      {/* Hidden File Input */}
                      <input
                        type="file"
                        id={`variant-upload-${index}`}
                        accept="image/*"
                        multiple
                        onChange={(e) => handleVariantImageUpload(e, index)}
                        className="hidden"
                      />
                      {variant.images && variant.images.length > 0 && (
                        <div className="grid grid-cols-4 gap-3 mt-3">
                          {variant.images.map(
                            (image, imageIndex) =>
                              image.image_url &&
                              image.image_url !== null &&
                              image.image_url.trim() !== "" && (
                                <div key={imageIndex} className="relative">
                                  <img
                                    src={image.image_url}
                                    className="w-full h-50 object-cover rounded"
                                  />

                                  <button
                                    className="absolute top-0 right-0 cursor-pointer w-4 h-4 text-black bg-white rounded-full flex items-center justify-center shadow-lg "
                                    onClick={(e) => {
                                      e.preventDefault();
                                      removeVariantImage(index, imageIndex);
                                    }}
                                  >
                                    <X />
                                  </button>
                                </div>
                              )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>

        {/* Footer */}

        <div className="flex justify-end p-5 gap-5">
          <button
            onClick={onClose}
            className="bg-red-500 px-4 py-2 text-white rounded cursor-pointer"
          >
            Hủy
          </button>

          <button
            className="bg-green-500 px-4 py-2 text-white rounded cursor-pointer flex items-center justify-center min-w-[120px]"
            type="button"
            onClick={(e) =>
              mode === "create" ? handleAddProduct(e) : handleEditProduct(e)
            }
            disabled={isLoading}
          >
            {isLoading ? (
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
            ) : null}
            {mode === "create" ? "Thêm sản phẩm" : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalProduct;
