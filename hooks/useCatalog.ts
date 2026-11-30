import { useEffect, useState } from 'react';
import { Product } from '../types/product';

type CatalogState = {
  products: Product[];
  loading: boolean;
  error: string | null;
};

export function useCatalog() {
  const [state, setState] = useState<CatalogState>({
    products: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = require('../data/products.json');
        setState({
          products: raw,
          loading: false,
          error: null,
        });
      } catch (e) {
        setState((prev) => ({ ...prev, loading: false }));
      }
    }, 600);
  }, []);

  return { state };
}
