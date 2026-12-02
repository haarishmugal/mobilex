import { useContext } from "react";
import cartContext from "./cartContext.js";

export function useCart() {
  return useContext(cartContext);
}
