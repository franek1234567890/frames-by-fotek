export type Audience = {
  id: string;
  title: string;
  description: string;
};

export const audiences: Audience[] = [
  {
    id: "local-businesses",
    title: "LOCAL BUSINESSES",
    description:
      "Materiały promocyjne, filmy reklamowe i content prezentujący usługi oraz produkty.",
  },
  {
    id: "creators",
    title: "CREATORS",
    description:
      "Montaż filmów i materiałów do rozwoju kanałów oraz mediów społecznościowych.",
  },
  {
    id: "sport-clubs-coaches",
    title: "SPORT CLUBS & COACHES",
    description:
      "Dynamiczne materiały sportowe, treningowe i promocyjne.",
  },
  {
    id: "personal-brands",
    title: "PERSONAL BRANDS",
    description:
      "Spójny, estetyczny wizerunek i materiały wspierające komunikację marki osobistej.",
  },
];
