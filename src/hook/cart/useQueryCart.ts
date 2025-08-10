import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { findByCart } from "../../api/cartService";
import type { CartDTO } from "../../types/Cart";

export default function useQuerytCart() {
  return useQuery<CartDTO, Error>({
    queryKey: ["cart"],
    queryFn: async () => {
      const res = await findByCart();
      return res.data;
    },
    placeholderData: keepPreviousData,
  });
}
