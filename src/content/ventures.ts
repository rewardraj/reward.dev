import crymlynImage from "../assets/crymlyn.webp";

export interface Venture {
  name: string;
  role: string;
  description: string;
  image?: string;
  url?: string;
}

export const ventures: Venture[] = [
  {
    name: "Crymlyn",
    role: "Founder",
    description:
      "A marketplace built for Nigeria. Shoppers find electronics, fashion, vehicles and properties in one place, and sellers get the tools to list and sell to them, on the web and in the app.",
    image: crymlynImage,
    url: "https://crymlyn.com",
  },
  {
    name: "Robiki",
    role: "Co-Founder",
    description:
      "An AI tech startup in Lublin, Poland. I co-founded it and helped build the product, working across software engineering and product development with the team.",
  },
];
