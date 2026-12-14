export type Tool = {
  id: string;
  name: string;
  short: string;
  role: string;
  description: string;
};

export const tools: Tool[] = [
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro",
    short: "Pr",
    role: "Montaż",
    description:
      "Cięcia, rytm, korekcja kolorów i dźwięk — od pierwszego klipu do gotowego eksportu.",
  },
  {
    id: "after-effects",
    name: "Adobe After Effects",
    short: "Ae",
    role: "Motion design",
    description:
      "Animacje tekstów, napisy, przejścia i efekty wizualne, które dodają materiałowi charakteru.",
  },
];
