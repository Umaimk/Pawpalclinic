// Sample content only. PawPals is a fictional clinic; nothing here is real data.

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
  price: string;
}

export interface OpeningHours {
  days: string;
  hours: string;
}

export interface Clinic {
  name: string;
  tagline: string;
  subtitle: string;
  ctaLabel: string;
  bookingHref: string;
  phone: string;
  address: string;
  hours: OpeningHours[];
  services: Service[];
}

export const clinic: Clinic = {
  name: "PawPals Pet Clinic",
  tagline: "Gentle care for every wag, purr and whisker.",
  subtitle:
    "Friendly vets, calm rooms and same-week appointments for dogs, cats and small pets.",
  ctaLabel: "Book a visit",
  bookingHref: "#contact",
  phone: "(555) 010-0199",
  address: "12 Maple Lane, Sampletown",
  hours: [
    { days: "Mon – Fri", hours: "8:00 am – 6:00 pm" },
    { days: "Saturday", hours: "9:00 am – 2:00 pm" },
    { days: "Sunday", hours: "Closed" },
  ],
  services: [
    {
      id: "checkups",
      icon: "🩺",
      title: "Wellness Check-ups",
      description:
        "Full nose-to-tail exams, weight tracking and personalised care plans to keep your pet thriving.",
      price: "From $45",
    },
    {
      id: "vaccines",
      icon: "💉",
      title: "Vaccinations",
      description:
        "Core and lifestyle vaccines in a low-stress setting, with reminders so you never miss a booster.",
      price: "From $30",
    },
    {
      id: "dental",
      icon: "🦷",
      title: "Dental Care",
      description:
        "Gentle cleanings and oral health checks for fresher breath and healthier gums.",
      price: "From $120",
    },
  ],
};
