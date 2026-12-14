export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Contact",
    description: "Opowiadasz mi o swoim pomyśle i potrzebach.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "Ustalamy zakres projektu, materiały, styl i oczekiwany efekt.",
  },
  {
    step: "03",
    title: "Editing",
    description: "Przygotowuję montaż i dopracowuję szczegóły.",
  },
  {
    step: "04",
    title: "Feedback",
    description: "Wprowadzamy uzgodnione zmiany.",
  },
  {
    step: "05",
    title: "Delivery",
    description: "Otrzymujesz gotowy materiał przygotowany do publikacji.",
  },
];
