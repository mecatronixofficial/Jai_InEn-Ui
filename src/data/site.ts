export const siteConfig = {
  logo: "https://res.cloudinary.com/ddpfxvydm/image/upload/v1791957927/Jai_Export_Enterprises_Logo_prz084.png",
  name: "Jai Export Enterprises",
  tagline: "Woven in Karur. Worn across India.",
  description:
    "JAI EXPORT ENTERPRISES is a leading home textile manufacturer and exporter based in Karur, Tamil Nadu, India. The company serves international markets with a wide range of high-quality home textile products, including table linens, kitchen textiles, bedding, living room furnishings, and outdoor textile collections.",
  ceo: "Jai",
  established: "1996",
  gstSince: "Jul 2017",
  legalStatus: "Proprietorship",
  natureOfBusiness: "Manufacturer",
  additionalBusiness: [
    "Wholesale Business",
    "Retail Business",
    "Factory / Manufacturing",
  ],
  address: {
    line1: "Jai Export Enterprises",
    line2: "Plot No C26, The Karur Textile Park",
    city: "Karur",
    state: "Tamil Nadu",
    country: "India",
    pincode: "639003",
  },
  locationlink: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d31344.324759596137!2d78.007774!3d10.884517!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baa2767bf887187%3A0x356467cc91137d85!2sJai%20Export%20Enterprises!5e0!3m2!1sen!2sin!4v1780039449875!5m2!1sen!2sin",
  phone: "+91 98430 56507",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919843056507",
  whatsappDisplay: "+91 98430 56507",
  email: "info@jai-india.com",
  workingHours: "Mon – Sat: 9.30 AM – 6.00 PM",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919843056507"}`,
  },
};

export const stats = [
  { value: 30, suffix: "+", label: "Years of Manufacturing" },
  { value: 500, suffix: "+", label: "Wholesale Partners" },
  { value: 50000, suffix: "+", label: "Meters of Fabric Woven Monthly" },
  { value: 7, suffix: "", label: "Core Product Categories" },
];

export const whyChooseUs = [
  {
    icon: "FaIndustry",
    title: "Manufacturing Strength",
    description:
      "Equipped with modern sewing machinery, advanced processing facilities and specialized quality-control checks at every stage of production.",
  },
  {
    icon: "FaTshirt",
    title: "Diverse Portfolio",
    description:
      "Comprehensive production capabilities across Table Linen, Kitchen Linen, Living Linen, Bed Linen and Outdoor Textile.",
  },
  {
    icon: "FaWeight",
    title: "Quality Assurance",
    description:
      "An experienced management team and textile experts ensure all shipments comply with international quality benchmarks.",
  },
  {
    icon: "FaShippingFast",
    title: "Seamless Logistics",
    description:
      "End-to-end supply chain management supported by advanced global freight forwarders guarantees prompt sea and air deliveries.",
  },
];

export const manufacturingProcess = [
  {
    step: "01",
    title: "Yarn Selection",
    description:
      "Premium cotton yarn sourced from regional spinning mills, graded for fineness and strength.",
  },
  {
    step: "02",
    title: "Weaving",
    description:
      "Powerloom and skilled handloom weaving — each technique chosen to suit the end product.",
  },
  {
    step: "03",
    title: "Dyeing & Finishing",
    description:
      "Colour-fast dyeing, calendering and softening to deliver the feel customers come back for.",
  },
  {
    step: "04",
    title: "Quality Control",
    description:
      "Every roll inspected for GSM, weave density, colour bleed and finish before despatch.",
  },
  {
    step: "05",
    title: "Packing & Despatch",
    description:
      "Sorted, labelled and packed to wholesale or retail standards, ready for pan-India shipping.",
  },
];

export const latestUpdates = [
  {
    id: "u1",
    title: "Festival Collection — Diwali drop is live",
    excerpt:
      "Cotton dhotis, premium bed sheets and bright gamcha range now in stock for festival orders.",
    date: "2026-05-10T09:00:00Z",
    tag: "Collection",
  },
  {
    id: "u2",
    title: "Bulk wholesale enquiry channel on WhatsApp",
    excerpt:
      "Faster quotes for wholesale customers — share your requirement and we'll respond within hours.",
    date: "2026-04-22T11:30:00Z",
    tag: "Service",
  },
  {
    id: "u3",
    title: "New handloom lungi range from local weavers",
    excerpt:
      "Partnered with three new handloom cooperatives to expand our authentic Erode lungi range.",
    date: "2026-03-15T10:00:00Z",
    tag: "Product",
  },
];

export const faqs = [
  {
    id: "ordering",
    question: "How can I place an order?",
    answer: "Share your requirements with our team by WhatsApp or email. We will confirm availability, quantities, pricing and delivery details.",
  },
  {
    id: "wholesale",
    question: "Do you accept wholesale and bulk orders?",
    answer: "Yes. We support wholesale, retail and custom bulk requirements. Contact us with the product, quantity and destination for a tailored quotation.",
  },
  {
    id: "custom",
    question: "Can products be made to specification?",
    answer: "We can discuss custom sizes, colours, materials, packaging and documentation depending on the product and order quantity.",
  },
  {
    id: "shipping",
    question: "Where do you deliver?",
    answer: "We arrange deliveries across India and support international shipments through established freight partners.",
  },
];
