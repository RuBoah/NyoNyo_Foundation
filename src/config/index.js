export const PAYSTACK_CONFIG = {
  publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY ?? "",
  currency: "GHS",
  referencePrefix: "nnl",
};

export const FORMSPREE_CONFIG = {
  formId: import.meta.env.VITE_FORMSPREE_FORM_ID ?? "",
  endpoint: (id) => `https://formspree.io/f/${id}`,
};

export const CONTACT_EMAIL = "info@nyonyoslead.org";
