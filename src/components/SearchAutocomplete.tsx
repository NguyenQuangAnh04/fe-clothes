import { useNavigate } from "react-router-dom";
import type { SuggestionItem } from "./ModalSearch";

type SearchAutocompleteProps = {
  suggestion: SuggestionItem[];
};

const SearchAutocomplete: React.FC<SearchAutocompleteProps> = ({
  suggestion,
}) => {
  const naviage = useNavigate();
  return (
    <div className="max-w-[1650px] mx-auto bg-white shadow rounded-md h-[350px] overflow-hidden">
      {suggestion.map((item) => (
        <div
          className="p-2 hover:bg-gray-100 cursor-pointer"
          onClick={() => naviage(`/product-details/${item.slug}`)}
        >
          <div className="flex ">
            <img src={item.image_url} alt="" className="w-[60px] h-[100px]" />
            <div>
              <p>{item.name}</p>
              <p>{item.price}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchAutocomplete;
