export const bookingUrl =
  process.env.NEXT_PUBLIC_BOOKING_URL ??
  "https://phorest.com/book/salons/annobeautystudio";

export const facebookUrl =
  process.env.NEXT_PUBLIC_FACEBOOK_URL ??
  "https://www.facebook.com/anno.beautystudio/";

export const siteData = {
  name: "Annos Beauty",
  legalName: "Anno Beauty Salon",
  phone: "085 132 4911",
  email: "hello@annos.ie",
  legacyEmail: "annobeautyhair14@gmail.com",
  addressLines: ["14 Tullow St", "Graigue", "Carlow", "R93 DH04"],
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d9640.979490469648!2d-6.9297845!3d52.8359725!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xa0c2d6591e418099!2sAnno%20Beauty%20Salon!5e0!3m2!1sen!2suk!4v1666021045993!5m2!1sen!2suk",
  heroImage: "/images/hero.jpg",
  logo: "/images/logo.jpg",
  intro:
    "Hair and beauty appointments in the heart of Carlow, with a welcoming salon experience, beautiful results, and a team that loves making every visit feel special.",
};

export const services = [
  {
    title: "Ladies Hairdressing",
    description:
      "Precision cuts, fresh styling, and salon visits shaped around how you want to look and feel when you leave the chair.",
    image: "/images/service-hairdressing.jpg",
  },
  {
    title: "Colour & Balayage",
    description:
      "Dimensional colour, blonding, root refreshes, and balayage work designed for depth, softness, and long-lasting shine.",
    image: "/images/service-colour.jpg",
  },
  {
    title: "Hair Extensions",
    description:
      "Length, fullness, and styling support for clients who want a fuller finish or a full transformation with a polished look.",
    image: "/images/service-extensions.jpg",
  },
  {
    title: "Waxing & Threading",
    description:
      "Smooth, tidy finishing touches for brows and facial areas with a clean, professional approach to regular upkeep.",
    image: "/images/service-waxing.jpg",
  },
  {
    title: "Lashes & Tinting",
    description:
      "Subtle definition or a more noticeable beauty boost for everyday ease, special occasions, and low-maintenance glam.",
    image: "/images/service-lashes.jpg",
  },
  {
    title: "Children's Hair",
    description:
      "Friendly cuts for younger clients in a salon environment that feels calm, welcoming, and easy for families.",
    image: "/images/service-children.jpg",
  },
];

export const highlights = [
  "Central Carlow location",
  "Online booking through Phorest",
  "Hair and beauty under one roof",
  "Friendly service for new and returning clients",
];

export const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "The quickest way is through the online booking link. If you would like help choosing a service first, you can also send a message through the consultation form.",
  },
  {
    question: "Do you welcome new clients?",
    answer:
      "Yes. The salon actively welcomes both returning customers and new clients looking for trusted hair and beauty appointments in Carlow.",
  },
  {
    question: "Can I ask about the right service before I book?",
    answer:
      "Yes. Use the consultation form to tell the salon what you are looking for and a team member can point you in the right direction.",
  },
];
