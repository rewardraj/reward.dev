export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
}

/** Newest first. Cards are numbered from the list length down to 1. */
export const experience: ExperienceEntry[] = [
  {
    role: "Founder",
    company: "Crymlyn Nigeria Limited",
    period: "Mar 2025 - Present",
    location: "Lagos, Nigeria",
    description:
      "Founded a digital marketplace that connects buyers and sellers across Nigeria, spanning electronics, fashion, vehicles and properties.",
  },
  {
    role: "React Developer",
    company: "Loyalty Partner Solutions",
    period: "Jun 2024 - Present",
    location: "Poland",
    description:
      "Joined as a frontend intern and moved into a full-time role within four months. I build component-based React interfaces and multilingual experiences across three languages.",
  },
  {
    role: "Co-Founder",
    company: "Robiki",
    period: "Jun 2023 - Present",
    location: "Lublin, Poland",
    description:
      "Co-founded and helped build an AI tech startup, contributing to product development and software engineering alongside the product team.",
  },
  {
    role: "Junior Frontend Developer",
    company: "Zoovu",
    period: "Jul 2022 - Oct 2022",
    location: "Poland",
    description:
      "Built interactive interfaces with React and TypeScript, and supported the internal component library behind the company's design system.",
  },
  {
    role: "Senior Digital App Operator",
    company: "Carlcare Service Center",
    period: "May 2019 - Aug 2021",
    location: "Lagos, Nigeria",
    description:
      "Worked across software testing and technical support, contributing to application quality, product improvement and customer experience.",
  },
  {
    role: "Application Tester",
    company: "Carlcare Service Center",
    period: "May 2018 - Apr 2019",
    location: "Lagos, Nigeria",
    description:
      "Tested pre-release versions of the product software to identify functional issues and usability improvements before launch.",
  },
];
