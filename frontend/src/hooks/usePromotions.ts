
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { Promotion } from "../types";
import toast from "react-hot-toast";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

interface FetchParams {
  search?: string;
  filter?: string; 
  pageParam?: number;
}

const fetchPromotions = async ({
  search,
  filter,
  pageParam = 1,
}: FetchParams): Promise<{ data: Promotion[]; nextPage: number | null }> => {
  const params = new URLSearchParams({
    page: pageParam.toString(),
    search: search || "",
    filter: filter || "",
  });
  const res = await fetch(`${API_BASE}/promotions?${params}`);
  if (!res.ok) throw new Error("Failed to fetch promotions");
  return res.json();
};

export const usePromotions = (search: string, filter: string) => {
  return useInfiniteQuery({
    queryKey: ["promotions", search, filter],
    queryFn: ({ pageParam }) => fetchPromotions({ search, filter, pageParam }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
  });
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, isFavorite }: { id: string; isFavorite: boolean }) => {
      if (isFavorite) {
        return await favoritePromotion(id);
      } else {
        return await unfavoritePromotion(id);
      }
    },
    onMutate: async ({ id, isFavorite }) => {
      await queryClient.cancelQueries({ queryKey: ['promotions'] });

      const previousData = queryClient.getQueryData(['promotions']);

      queryClient.setQueryData(['promotions'], (old: any) => {
        if (!old) return old;

        return {
          ...old,
          pages: old.pages.map((page: any) => ({
            ...page,
            data: page.data.map((promo: Promotion) =>
              promo.id === id ? { ...promo, isFavorite } : promo
            ),
          })),
        };
      });

      return { previousData };
    },
    onError: (err, variables, context) => {
      queryClient.setQueryData(['promotions'], context?.previousData);
      toast.error(err.message);
    },
    onSuccess: () => {
      toast.success('Favorite updated!');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['promotions'] });
    },
  });
};

const favoritePromotion = async (id: string) => {
  const res = await fetch(`${API_BASE}/promotions/${id}/favorite`, {
    method: "POST", 
    headers: { "Content-Type": "application/json" },
    
  });
  if (!res.ok) throw new Error("Failed to add favorite");
  return res.json();
};

const unfavoritePromotion = async (id: string) => {
  const res = await fetch(`${API_BASE}/promotions/${id}/favorite`, {
    method: "DELETE", 

  });
  if (!res.ok) throw new Error("Failed to remove favorite");
  return res.json();
};