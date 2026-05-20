import image from '../../assets/taro.png'

export default {
  meta: {
    slug: 'taro',
    title: 'Taro',
    subtitle: 'Leveraging AI video analysis to help students understand their own learning',
    description: 'Turning learning behaviors into actionable feedback using AI video analysis.',
    company: 'Mindcet MVP Studio',
    role: 'End-to-End',
    skills: 'Research, Product Design, Stakeholders presentations',
    productType: 'B2C · AI-Based · EdTech',
    chips: ['B2C', 'EdTech', 'Web', 'AI'],
    timeline: '6 Weeks',
    image,
  },

  sections: [
    {
      title: 'The Brief',
      subtitle: 'Is there something here?',
      blocks: [
        {
          type: 'paragraphs',
          content: [
            "My project at Mindcet's MVP Studio began differently from most design briefs. Rather than handing me a problem to solve, they handed me a technological capability and asked:",
            { text: 'Is there something real here?', emphasis: true },
            'The brief was: explore how video AI analysis could create genuine value in the world of independent learning.',
          ],
        },
      ],
    },

    {
      title: 'From Assumption to Evidence',
      blocks: [
        {
          type: 'paragraphs',
          content: [
            "Independent learning is a real pain — but not a well-defined one. There's no single moment of failure, just a persistent sense of uncertainty. Through interviews and a survey with 54 respondents, a recurring pattern emerged across learners: they couldn't see their own process clearly.",
            'I distilled this into one focused problem:',
          ],
        },
        {
          type: 'callout',
          content:
            'A lack of visibility into the learning process itself and the blind spots that come with it.',
        },
      ],
    },

    {
      title: 'Who Actually Has This Problem',
      blocks: [
        {
          type: 'paragraphs',
          content: ['At first, we defined 3 types of student:'],
        },
        {
          type: 'student-types',
          items: [
            { icon: '📚', text: "Puts in a lot of effort, but doesn't see the results" },
            { icon: '🎯', text: 'Wants to succeed, but struggles with focus and motivation' },
            { icon: '💭', text: "Learns and understands in the moment, but it doesn't stick" },
          ],
        },
        {
          type: 'paragraphs',
          content: [
            "After additional research, we realized that the learners whose pain video analysis could actually address have one thing in common:",
          ],
        },
        {
          type: 'callout',
          content: 'They study intensively, for long hours, in front of a screen.',
        },
        {
          type: 'paragraphs',
          content: [
            'Within that group, two segments stood out — each with a distinct character and a different set of real-world challenges:',
          ],
        },
      ],
    },

    {
      centered: false,
      blocks: [
        {
          type: 'personas',
          items: [
            {
              label: 'Persona 1',
              name: 'The Stuck Problem Solver',
              field: 'STEM · Exact sciences student',
              quote:
                "I've been sitting on this problem for a long time, but I can't tell if I'm actually making progress or just going in circles.",
              pains: [
                'Gets stuck on exercises for a long time without realising it',
                "Can't tell if their approach is right or when to move on",
                'A constant low-level sense of uncertainty',
              ],
            },
            {
              label: 'Persona 2',
              name: 'The Overloaded Reader',
              field: 'Humanities · Social sciences student',
              quote:
                "I read a lot, but I'm not sure what really stayed with me from the material.",
              pains: [
                'Heavy reading load with no way to verify comprehension',
                "Finishes chapters without knowing what actually landed",
                'Learning becomes passive without noticing',
              ],
            },
          ],
        },
      ],
    },

    {
      title: 'The Product Principle',
      blocks: [
        {
          type: 'paragraphs',
          content: ['With the problem clear, I framed a core product idea:'],
        },
        {
          type: 'concept',
          name: 'Reflective Mirror',
          desc: "Surface what the learner can't see about their own behavior, so they can actually improve it.",
        },
      ],
    },

    {
      blocks: [
        {
          type: 'bordered-card',
          title: 'Grounding Decisions in Learning Science',
          content: [
            {
              text: 'I translated principles from Self-Regulated Learning theory and formative feedback research into concrete product mechanics:',
            },
            {
              text: 'Intent before the session → behavior in real time → data-driven reflection at the end.',
              flow: true,
            },
            {
              text: 'This shaped what we measure, how we present it, and how the feedback is written.',
            },
          ],
        },
      ],
    },

    {
      title: 'Final Design',
      subtitle: 'Three moments, one loop',
      blocks: [
        {
          type: 'paragraphs',
          content: [
            'The product — Taro — is structured around three distinct moments in a learning session, each serving the Reflective Mirror principle.',
            { text: 'Before you start.', emphasis: true },
            "You set an intent: what you're working on, for how long, and what success looks like. This primes self-awareness before the camera even turns on.",
            { text: 'While you work.', emphasis: true },
            "The camera runs in the background, analyzing engagement signals — gaze stability, posture shifts, distraction events. No interruptions. You don't manage a timer; you just work.",
            { text: 'When you finish.', emphasis: true },
            "A session report surfaces what the AI observed: focus rhythm, the moments attention dropped, and how your stated intent compared to your actual behavior. The feedback is written in language from learning science — specific, non-judgmental, and actionable.",
          ],
        },
        {
          type: 'callout',
          content:
            '[NEEDS: screenshots of the intent-setting screen, in-session indicator, and end-of-session report]',
        },
      ],
    },

    {
      title: 'Impact',
      blocks: [
        {
          type: 'paragraphs',
          content: [
            'Taro was developed as a 6-week MVP sprint at Mindcet MVP Studio. The deliverable was a validated concept and high-fidelity prototype — not a shipped product.',
            'The studio evaluation assessed both product-market fit signals and design quality. User testing sessions with students from the target segments confirmed that the three-phase loop resonated: participants understood the intent before they saw the features explained.',
          ],
        },
        {
          type: 'callout',
          content:
            '[NEEDS: studio evaluation rating, usability test scores, or any direct outcome quotes from the Mindcet debrief]',
        },
      ],
    },

    {
      title: 'Learnings',
      blocks: [
        {
          type: 'paragraphs',
          content: [
            "Working from a technology capability instead of a problem brief was a different kind of challenge. The question 'is there something real here?' forced me to generate the problem, not just respond to one.",
            'The most valuable shift was the segment narrowing. Starting with "independent learners" as a user group is too broad to design anything meaningful for. The insight that the product only applies to people who study for long hours in front of a screen cut the design space in half — and made every subsequent decision cleaner.',
            'Applying learning science theory to product mechanics was unfamiliar territory. Translating formative feedback research into a specific three-phase UX structure required reading outside the design canon. I found it made the product logic easier to defend in stakeholder presentations — the decisions had a source beyond personal taste.',
            'Finally: naming the concept mattered. "Reflective Mirror" gave the whole team a shared reference point. When a feature debate came up, the question became "does this serve the mirror?" — a faster filter than any framework.',
          ],
        },
      ],
    },
  ],
}
