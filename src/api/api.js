import axios from "axios";

export async function getProducts() {
  let products = await axios.get(
    "https://fakestoreapiserver.reactbd.org/api/amazonproducts"
  );
  return products;
}
