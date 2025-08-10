import { Search, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { suggest } from "../api/productService";
import SearchAutocomplete from "./SearchAutocomplete";
type ModalSearch = {
  isOpen: boolean;
  close: () => void;
};
export type SuggestionItem = {
  name: string;
  image_url: string;
  price: number;
  slug: string;
};
const ModalSearch: React.FC<ModalSearch> = ({ isOpen, close }) => {
  const [text, setText] = useState<string>("");
  const [suggestion, setSuggestions] = useState<SuggestionItem[]>([]);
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
    const fetchSuggestions = async () => {
      try {
        const response = await suggest(text);
        // Xử lý kết quả, ví dụ:
        setSuggestions(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    if (text) {
      fetchSuggestions();
    } else {
      setSuggestions([]);
    }
  }, [text]);

  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-40" onClick={close}></div>
      <div
        className={`fixed top-[55px] left-0 w-full bg-white z-50 shadow-md transform transition-all `}
      >
        <div className="relative flex justify-between w-full  max-w-[1650px] mx-auto px-3 py-4">
          <input
            type="text"
            name=""
            value={text}
            onChange={(e) => setText(e.target.value)}
            id=""
            className="w-full px-10 py-2 focus:ring-0 focus:outline-none placeholder:text-xl"
            placeholder="Nhập từ khóa tìm kiếm"
          />
          <Search className="absolute top-5 left-2" />
          <button onClick={close}>
            <X />
          </button>
        </div>
        {suggestion.length > 0 && (
          <SearchAutocomplete suggestion={suggestion} />
        )}
      </div>
    </>
  );
};

export default ModalSearch;
