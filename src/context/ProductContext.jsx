
import { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [myProducts, setMyProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem("liastore-products");
      return savedProducts ? JSON.parse(savedProducts) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("liastore-products", JSON.stringify(myProducts));
  }, [myProducts]);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: `local-${Date.now()}`,
      rating: 5,
      isMine: true,
    };

    setMyProducts((prev) => [...prev, newProduct]);
  };

  const editProduct = (id, updatedProduct) => {
    setMyProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, ...updatedProduct }
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setMyProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  return (
    <ProductContext.Provider
      value={{
        myProducts,
        addProduct,
        editProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useMyProducts = () => {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "useMyProducts harus digunakan di dalam ProductProvider"
    );
  }

  return context;
};
