export function buildWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildInquiryMessage(values) {
  const lines = [
    "Hello, I would like to inquire about your poultry products and services.",
    "",
    `Name: ${values.fullName}`,
    `Phone: ${values.phone}`,
    values.email ? `Email: ${values.email}` : null,
    `Location: ${values.location}`,
    `Interest: ${values.interest}`,
    values.quantity ? `Quantity: ${values.quantity}` : null,
    `Preferred response: ${values.responseMethod}`,
    "",
    `Message: ${values.message}`,
  ];

  return lines.filter(Boolean).join("\n");
}

