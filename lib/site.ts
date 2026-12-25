export const site = {
  name: "Metronome",
  tagline: "Never miss a business call",
  city: "Vadodara, Gujarat",
  demoUrl: "",
  sampleCalls: true, // false hides the "Hear Metronome answer" section
  whatsapp: {
    number: "919173162407",
    text: "Hi Metronome, I'd like a free demo for my business.",
  },
  people: [
    { name: "Anish Sukhramani", phone: "+91 91731 62407", email: "anishsukhramani@gmail.com", bio: "" },
    { name: "Shrey Patel", phone: "+91 72038 21061", email: "", bio: "" },
  ],
  pricing: null as null | {
    plans: { name: string; price: number; minutes: number }[];
    note: string;
  },
};

export const whatsappLink = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.text)}`;
export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
