import { useEffect, useState } from "react";
import { getProducts } from "../../_services/products";

const Search = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isDefaultFilterApplied, setIsDefaultFilterApplied] = useState(false);

  const fetchData = async () => {
    const [productsData] = await Promise.all([getProducts()]);

    setProducts(productsData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!products || products.length === 0 || isDefaultFilterApplied) {
      return;
    }

    const hari = [1, 3, 14];

    const tempProduct = products.filter((product) =>
      hari.includes(product.durasi_hari)
    );

    setFilteredProducts(tempProduct);
    setIsDefaultFilterApplied(true);
  }, [products, isDefaultFilterApplied]);

  const handleClick = async (hari) => {
    let tempProduct = [];

    if (Array.isArray(hari)) {
      tempProduct = products.filter((product) =>
        hari.includes(product.durasi_hari)
      );

      setFilteredProducts(tempProduct);
      return;
    }

    setFilteredProducts(
      products.filter((product) => product.durasi_hari == hari)
    );
  };

  return (
    <>
      <div className="search-navbar">
        <button onClick={() => handleClick([1, 3, 14])}>Daily</button>
        <button onClick={() => handleClick(7)}>Weekly</button>
        <button onClick={() => handleClick(30)}>Monthly</button>
      </div>
      <div className="search-container">
        {filteredProducts
          ?.sort((a, b) => a.harga - b.harga)
          .map((item) => (
            <div className="card" key={item.product_id}>
              <div className="left">
                <h2> {item.nama_produk} </h2>
                <h2> {item.durasi_hari} Hari | Perbarui Otomatis </h2>
              </div>
              <div className="right">
                <h2> Rp {item.harga} </h2>
              </div>
            </div>
          ))}
      </div>
    </>
  );
};

export default Search;
