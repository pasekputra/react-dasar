import { useEffect, useState } from "react";
import Product from "./product";

export default function ProductList() {
  //   memasukkan array kosong
  const [products, setProducts] = useState([]);
  const [load, setLoad] = useState(false);

  function handleClick() {
    setLoad(true);
  }

  useEffect(() => {
    console.info("call use efect with []");
  }, []);

  //   mngambil data menggunakan useEfect
  //   melakukan render setelah selesai -> biar bisa selesai
  useEffect(
    () => {
      console.info("call use effect");

      // loaded -> refresh
      // mengecek apakah pernah di loaded/tidak
      if (load) {
        // promise
        // memanggil
        fetch("/product.json")
          //   konversi ke json
          .then((response) => response.json())
          // menyimpan data produk ke dalam state products
          .then((data) => setProducts(data));
      }
    },
    // varam
    [load] // dependecy array, ketika load berubah maka useEffect akan dipanggil ulang
  );

  return (
    <>
      <h1>Product List</h1>

      {/* ketika tmbol d klick hasil productnya muncul */}
      <button onClick={handleClick}>Load Product</button>

      {/* menampilkan data product */}
      {products.map((product) => (
        // mengirim data product melalui iterasi/map
        // mengambil key
        <Product product={product} key={product.id} />
      ))}
    </>
  );
}
