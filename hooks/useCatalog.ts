import { useEffect, useState } from "react";
import { Product } from "../types/product";

type CatalogState = {
  products: Product[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
};

const PAGE_SIZE = 20;

export function useCatalog() {
  const [state, setState] = useState<CatalogState>({
    products: [],
    loading: true,
    loadingMore: false,
    error: null,
    page: 0,
    hasMore: true,
  });

  useEffect(() => {
    fetch(
      `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=0&select=id,title,description,price,stock,category,thumbnail`,
    )
      .then((res) => res.json())
      .then((data) => {
        setState((prev) => ({
          ...prev,
          products: data.products.map((p: any) => ({
            id: String(p.id),
            name: p.title,
            description: p.description,
            price: p.price,
            stock: p.stock,
            category: p.category,
            imageUrl: p.thumbnail,
          })),
          loading: false,
          hasMore: data.products.length === PAGE_SIZE,
        }));
      })
      .catch(() => {
        setState((prev) => ({ ...prev, loading: false }));
      });
  }, []);

  function loadMore() {
    if (state.loadingMore || !state.hasMore) return;

    const nextSkip = (state.page + 1) * PAGE_SIZE;

    setState((prev) => ({ ...prev, loadingMore: true }));

    fetch(
      `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${nextSkip}&select=id,title,description,price,stock,category,thumbnail`,
    )
      .then((res) => res.json())
      .then((data) => {
        const newProducts = data.products.map((p: any) => ({
          id: String(p.id),
          name: p.title,
          description: p.description,
          price: p.price,
          stock: p.stock,
          category: p.category,
          imageUrl: p.thumbnail,
        }));
        setState((prev) => ({
          ...prev,
          products: [...prev.products, ...newProducts],
          loadingMore: false,
          page: prev.page + 1,
          hasMore: newProducts.length === PAGE_SIZE,
        }));
      })
      .catch(() => {
        setState((prev) => ({ ...prev, loadingMore: false }));
      });
  }

  return { state, loadMore };
}
