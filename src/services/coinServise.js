import api from "./api";

export async function getCoinBalance() {
  const response = await api.get("/coins/balance");
  return response.data.coins;
}