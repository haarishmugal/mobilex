import { checkPincodeServiceability } from "../src/utils/pricing.js";

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const pin = req.query?.pin || "";
  const result = checkPincodeServiceability(pin);
  return res.status(result.valid ? 200 : 400).json(result);
}
