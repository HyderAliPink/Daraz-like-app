import { useState, useEffect } from "react";

export const useProducts = (category = "") => {
  const [Products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const GetProdcuts = async () => {
      try {
        setLoading(true);
        setProducts([]);
        // console.log(category);

        const url = category
          ? `https://fakestoreapi.com/products/category/${category}`
          : `https://fakestoreapi.com/products`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("failed to get items");
        }
        const data = await response.json();
        console.log(data);
        // data.map((item)=> {
        // console.log(item.category);
        // })

        setProducts(data);
        // setLoading(false);
      } catch (e) {
        console.log(e.message);
      } finally {
        setLoading(false);
      }
    };
    GetProdcuts();
  }, [category]);

  return { Products, loading };
};
