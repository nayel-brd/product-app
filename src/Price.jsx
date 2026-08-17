import product from "./product";

function Price() {
  return <p style={{ fontWeight: "bold", color: "green" }}>{product.price}</p>;
}

export default Price;
