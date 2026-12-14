export type Audience = {
  id: string;
  title: string;
  description: string;
};

export const audiences: Audience[] = [
  {
    id: "local-businesses",
    title: "Local businesses",
    description:
      "Materiały promocyjne, filmy reklamowe i content prezentujący usługi oraz produkty.",
  },
  {
    id: "creators",
    title: "Creators",
    description:
      "Montaż filmów i materiałów do rozwoju kanałów oraz mediów społecznościowych.",
  },
  {
    id: "sport-clubs-coaches",
    title: "Sport clubs & coaches",
    description:
      "Dynamiczne materiały sportowe, treningowe i promocyjne.",
  },
  {
    id: "personal-brands",
    title: "Personal brands",
    description:
      "Spójny, estetyczny wizerunek i materiały wspierające komunikację marki osobistej.",
  },
];
