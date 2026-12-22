/** Contact details and links shared by every language. */
export const site = {
  name: "Zad Al Tiyjan",
  domain: "zadjan.com",
  phoneDisplay: "+966 0538879666",
  phoneHref: "tel:+966538879666",
  /** wa.me number: country code + number, no "+" and no leading 0. */
  whatsappNumber: "966538879666",
  email: "info@zadjan.com",
  /** Number shown under "Call US" in the contact section (as on the current site). */
  contactPhone: "+966541078936",
  /** Link for the "Company Profile" buttons (e.g. "/company-profile.pdf" in /public). */
  companyProfileUrl: "#",
  /** Link for the "Home Foundation Profile" button. */
  homeFoundationProfileUrl: "#",
  /** Google Maps embed URL for the footer map. */
  mapEmbedUrl: "https://maps.google.com/maps?q=Riyadh%2C%20Saudi%20Arabia&z=13&output=embed",
  /** Office location map shown under the contact form on the solution pages. */
  officeMapEmbedUrl:
    "https://maps.google.com/maps?q=Ahmad%20Ibn%20Abdul%20Samad%2C%20As%20Sulay%2C%20Riyadh%2014265&t=m&z=11&output=embed",
  copyrightYear: 2026,
  social: {
    twitter: "#",
    instagram: "#",
    snapchat: "#",
    facebook: "#",
  },
} as const;
