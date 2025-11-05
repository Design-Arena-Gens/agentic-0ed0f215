export type Section = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Chapter = {
  slug: string;
  title: string;
  description: string;
  sections: Section[];
  takeaways: string[];
};

export const chapters: Chapter[] = [
  {
    slug: "introduction",
    title: "Introduction: Success Is A System",
    description:
      "Success is not an event. It is the compounding result of disciplined days, focused work, and a few unbreakable rules.",
    sections: [
      {
        heading: "The Operating System of Results",
        paragraphs: [
          "Outcomes are lagging indicators of your habits. You do not rise to the level of your goals; you fall to the level of your systems.",
          "This book is your compact operating manual: a way to install discipline, protect focus, define rules, and operate from the pillars that make success predictable.",
        ],
      },
      {
        heading: "What You Will Build",
        paragraphs: [
          "A simple daily system you can repeat on bad days. A standard you can hold when motivation fades. A compass to navigate distraction and drift.",
        ],
        bullets: [
          "Clarity: Define the game and the score",
          "Discipline: Do the work especially when it is boring",
          "Focus: Guard attention like a scarce resource",
          "Rules: Replace decisions with defaults",
          "Pillars: Sleep, energy, environment, and review",
        ],
      },
    ],
    takeaways: [
      "Systems beat goals because they run daily.",
      "Standards remove negotiation; action becomes automatic.",
      "Small wins compound; consistency is the strategy.",
    ],
  },
  {
    slug: "pillars-of-success",
    title: "Pillars of Success",
    description:
      "Build on strong foundations: energy, time, environment, and feedback.",
    sections: [
      {
        heading: "Energy: Protect the Power Source",
        paragraphs: [
          "Your calendar is downstream of your chemistry. Sleep 7?9 hours. Hydrate. Move daily.",
          "Batch demanding work when energy peaks; schedule admin when it dips.",
        ],
        bullets: [
          "Sleep window: consistent bedtime and wake time",
          "Protein and fiber at breakfast; caffeine after 90 minutes",
          "10?20 minute walk post meals",
        ],
      },
      {
        heading: "Time: Budget the Irreplaceable",
        paragraphs: [
          "Time blocking beats to-do lists. Allocate hours to priorities, not leftovers.",
          "Plan in weeks, execute in days, adjust in hours.",
        ],
        bullets: [
          "3 blocks daily: Deep Work, Execution, Maintenance",
          "Give everything a slot or it will never happen",
        ],
      },
      {
        heading: "Environment: Design Beats Discipline",
        paragraphs: [
          "Make the right action easy and the wrong action hard.",
          "Clear desk, closed tabs, quiet room. Tools visible, distractions invisible.",
        ],
      },
      {
        heading: "Feedback: Inspect What You Expect",
        paragraphs: [
          "Weekly review turns effort into learning. Keep a scoreboard.",
          "Measure inputs you control and outputs you influence.",
        ],
      },
    ],
    takeaways: [
      "Energy first; everything else is downstream.",
      "If it is not scheduled, it is not real.",
      "You are the architect of your defaults.",
    ],
  },
  {
    slug: "discipline",
    title: "Discipline: Do It Especially When You Don?t Feel Like It",
    description:
      "Motivation starts; discipline finishes. Install systems that survive mood swings.",
    sections: [
      {
        heading: "Standards Over Feelings",
        paragraphs: [
          "Decide once, execute forever. Discipline is choosing what you want most over what you want now.",
        ],
        bullets: [
          "Make your rules explicit and binary",
          "Use checklists for repeatable work",
          "Automate and batch low-value tasks",
        ],
      },
      {
        heading: "Minimum Viable Action",
        paragraphs: [
          "Shrink the task until starting is frictionless. Two-minute rule: begin with a tiny step that proves identity.",
        ],
      },
      {
        heading: "Accountability Loops",
        paragraphs: [
          "Track streaks and keep promises public when stakes matter.",
        ],
      },
    ],
    takeaways: [
      "Discipline is a design problem, not a willpower problem.",
      "Lower the bar to clear the bar daily.",
    ],
  },
  {
    slug: "focus",
    title: "Focus: Attention Is Your Edge",
    description:
      "Guard the scarce. Context switching taxes your brain and your results.",
    sections: [
      {
        heading: "Single-Tasking by Default",
        paragraphs: [
          "Work in 50?90 minute focus blocks. Phone in another room. One tab per task.",
        ],
      },
      {
        heading: "Interruptions: Create Friction",
        paragraphs: [
          "Notifications are someone else?s agenda. Turn them off. Batch messages twice daily.",
        ],
      },
      {
        heading: "Focus Rituals",
        paragraphs: [
          "Same place, same soundtrack, same starter task. Rituals signal ?now we work?.",
        ],
      },
    ],
    takeaways: [
      "Attention compounds. Guard it like capital.",
      "Rituals reduce startup cost and deepen flow.",
    ],
  },
  {
    slug: "rules",
    title: "Rules: Defaults That Make Decisions For You",
    description:
      "Rules remove choice, and with it, hesitation.",
    sections: [
      {
        heading: "Personal Operating Rules",
        paragraphs: [
          "Define clear, binary rules that align with values. Examples below are templates?adapt to fit your reality.",
        ],
        bullets: [
          "No phone in bedroom",
          "First work block before checking messages",
          "Gym on Mon/Wed/Fri at 7am",
          "No meetings before 11am for deep work",
          "Plan the next day before ending today",
        ],
      },
      {
        heading: "Failure Management",
        paragraphs: [
          "Missed once is human; missed twice is a new habit. Build ?restart quickly? protocols.",
        ],
      },
    ],
    takeaways: [
      "Rules are constraints that create freedom.",
      "Design for relapse: quick recovery beats perfect streaks.",
    ],
  },
  {
    slug: "execution",
    title: "Execution: From Plan to Done",
    description: "Turn clarity into calendar and calendar into completion.",
    sections: [
      {
        heading: "Daily Plan in Three Blocks",
        paragraphs: [
          "Deep Work: 1?3 blocks for most important tasks.",
          "Execution: Ship, respond, move projects forward.",
          "Maintenance: Admin, chores, logistics.",
        ],
      },
      {
        heading: "Weekly Review",
        paragraphs: [
          "What worked, what didn?t, what to change. Update rules, not just tasks.",
        ],
      },
    ],
    takeaways: [
      "Plan by blocks, not by wishful lists.",
      "Review converts experience into improvement.",
    ],
  },
  {
    slug: "conclusion",
    title: "Conclusion: Your System, For Life",
    description:
      "Keep it simple, repeatable, and honest. You are always one good day away from momentum.",
    sections: [
      {
        heading: "The Compact",
        paragraphs: [
          "Write your 5 non-negotiable rules. Block your day. Execute the first block before anything else. Review weekly. Iterate.",
        ],
      },
    ],
    takeaways: [
      "Consistency makes luck more likely.",
      "Success is the byproduct of boring, excellent days.",
    ],
  },
];

export const orderedSlugs = chapters.map((c) => c.slug);

export function getChapterBySlug(slug: string) {
  return chapters.find((c) => c.slug === slug);
}
