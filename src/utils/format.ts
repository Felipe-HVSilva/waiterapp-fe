export function formatCurrency(price: number) {
  return new Intl.NumberFormat("pt-br", {
    style: "currency",
    currency: "brl",
  }).format(price);
}
