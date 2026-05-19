export function calculateLifePathNumber(
  birthDate: string
) {
  const digits = birthDate.replace(/\D/g, "");

  let total = digits
    .split("")
    .reduce(
      (sum, digit) => sum + Number(digit),
      0
    );

  while (total > 9) {
    total = total
      .toString()
      .split("")
      .reduce(
        (sum, digit) => sum + Number(digit),
        0
      );
  }

  return total;
}

export function getLifePathMeaning(
  number: number
) {
  const meanings: Record<
    number,
    {
      theme: string;
      strength: string;
      growth: string;
      description: string;
    }
  > = {
    1: {
      theme: "Leadership & Independence",
      strength: "Confidence",
      growth: "Patience",
      description:
        "Number 1 is commonly associated with leadership, ambition, initiative, independence, and strong decision-making tendencies.",
    },

    2: {
      theme: "Harmony & Cooperation",
      strength: "Empathy",
      growth: "Self-Confidence",
      description:
        "Number 2 is often connected with emotional awareness, diplomacy, supportive communication, and relationship balance.",
    },

    3: {
      theme: "Creativity & Expression",
      strength: "Communication",
      growth: "Focus",
      description:
        "Number 3 commonly represents creativity, self-expression, imagination, optimism, and communication energy.",
    },

    4: {
      theme: "Structure & Discipline",
      strength: "Reliability",
      growth: "Flexibility",
      description:
        "Number 4 is frequently associated with discipline, responsibility, structure, consistency, and long-term planning.",
    },

    5: {
      theme: "Freedom & Adaptability",
      strength: "Versatility",
      growth: "Consistency",
      description:
        "Number 5 is commonly connected with adaptability, exploration, communication, curiosity, and freedom-oriented thinking.",
    },

    6: {
      theme: "Responsibility & Care",
      strength: "Supportiveness",
      growth: "Boundaries",
      description:
        "Number 6 often represents nurturing energy, emotional awareness, responsibility, care, and relationship harmony.",
    },

    7: {
      theme: "Intuition & Reflection",
      strength: "Analysis",
      growth: "Emotional Openness",
      description:
        "Number 7 is commonly interpreted as reflective, analytical, intuitive, emotionally aware, and spiritually curious.",
    },

    8: {
      theme: "Ambition & Achievement",
      strength: "Leadership",
      growth: "Balance",
      description:
        "Number 8 is often associated with ambition, authority, strategic thinking, discipline, and achievement-oriented energy.",
    },

    9: {
      theme: "Compassion & Wisdom",
      strength: "Empathy",
      growth: "Letting Go",
      description:
        "Number 9 commonly represents compassion, emotional intelligence, wisdom, generosity, and humanitarian awareness.",
    },
  };

  return meanings[number];
}