import products from "../src/data/products.js";

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  return res.status(200).json({
    source: "local-preview-catalog",
    count: products.length,
    products,
  });
}
