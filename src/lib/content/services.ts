export type ServiceIconName =
  | "edit"
  | "reels"
  | "motion"
  | "camera"
  | "ideas"
  | "social";

export type Service = {
  id: string;
  index: string;
  title: string;
  icon: ServiceIconName;
  description: string;
};

export const services: Service[] = [
  {
    id: "video-editing",
    index: "01",
    title: "Video editing",
    icon: "edit",
    description:
      "Montaż krótkich i długich materiałów wideo. Dynamiczne cięcia, dopasowanie muzyki, korekcja kolorów i dopracowanie całego materiału.",
  },
  {
    id: "reels-shorts",
    index: "02",
    title: "Reels & shorts",
    icon: "reels",
    description:
      "Tworzenie krótkich i dynamicznych materiałów na Instagram Reels, TikTok i YouTube Shorts.",
  },
  {
    id: "motion-design",
    index: "03",
    title: "Motion design",
    icon: "motion",
    description:
      "Animacje tekstów, napisy, przejścia, efekty wizualne i elementy motion design.",
  },
  {
    id: "video-recording",
    index: "04",
    title: "Video recording",
    icon: "camera",
    description:
      "Nagrywanie materiałów wideo na potrzeby firm, twórców i mediów społecznościowych. Szczegóły i dostępność ustalane indywidualnie.",
  },
  {
    id: "content-creation",
    index: "05",
    title: "Content creation",
    icon: "ideas",
    description:
      "Pomoc w wymyślaniu pomysłów, planowaniu materiałów i tworzeniu contentu.",
  },
  {
    id: "social-media",
    index: "06",
    title: "Social media",
    icon: "social",
    description:
      "Pomoc w budowaniu profili i częściowe prowadzenie profili w mediach społecznościowych.",
  },
];
