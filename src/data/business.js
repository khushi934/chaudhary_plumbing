export const BUSINESS = {
  name: "Chaudhary Plumbing Works",
  phone: "+917752914486",
  whatsapp: "+917752914486",
  streetAddress: "Choangri, Naseebganj, Kohra",
  city: "Basti",
  state: "Uttar Pradesh",
  postalCode: "272150",
  country: "India",
  address: "Choangri, Naseebganj, Kohra, Basti, Uttar Pradesh - 272150, India",
  siteUrl: "https://www.chaudharyplumbingworks.tech",
  businessHours: "Sun-Mon: 8:00 AM - 8:00 PM, Tue: 8:00 AM - 4:00 PM, Wed-Sat: 8:00 AM - 8:00 PM"
};

export const getWhatsappUrl = (serviceName = null) => {
  const baseMessage = "Hello Chaudhary Plumbing Works, I need plumbing services in Basti.";
  const endMessage = " Please contact me.";
  const message = serviceName
    ? `${baseMessage} I am interested in your ${serviceName} service.${endMessage}`
    : `${baseMessage}${endMessage}`;

  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
};
