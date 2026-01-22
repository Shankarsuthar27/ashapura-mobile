export const SHOP_WHATSAPP_NUMBER = "+919950993697"; 

export function toWaNumber(num: string) {
  // wa.me wants digits only
  return num.replace(/[^\d]/g, "");
}

export function buildWhatsAppLink(message: string, number = SHOP_WHATSAPP_NUMBER) {
  const wa = toWaNumber(number);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${wa}?text=${encoded}`;
}
