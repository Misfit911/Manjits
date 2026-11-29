export const VAT_RATE = 0.2;

export const ILLUSTRATIVE_DELIVERY_EX_VAT = 18;

export function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}

export function formatGbp(value: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(value);
}

export function lineTotal(unitPriceExVat: number, quantity: number) {
  return roundMoney(unitPriceExVat * quantity);
}

export function goodsTotals(subtotalExVat: number) {
  const vat = roundMoney(subtotalExVat * VAT_RATE);
  const totalIncVat = roundMoney(subtotalExVat + vat);
  return { subtotalExVat: roundMoney(subtotalExVat), vat, totalIncVat };
}

export function checkoutTotals(subtotalExVat: number, includeDelivery: boolean) {
  const deliveryExVat = includeDelivery ? ILLUSTRATIVE_DELIVERY_EX_VAT : 0;
  const taxable = roundMoney(subtotalExVat + deliveryExVat);
  const vat = roundMoney(taxable * VAT_RATE);
  const totalIncVat = roundMoney(taxable + vat);
  return {
    subtotalExVat: roundMoney(subtotalExVat),
    deliveryExVat,
    vat,
    totalIncVat,
  };
}
