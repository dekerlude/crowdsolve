export const initialPolls = [
  {
    id: "poll-001",
    question: "Should the gym timings be changed?",
    options: [
      {
        id: "option-1",
        text: "6 AM - 10 PM",
        votes: 64
      },
      {
        id: "option-2",
        text: "8 AM - 10 PM",
        votes: 36
      }
    ],
    totalVotes: 100,
    hasVoted: false
  },
  {
    id: "poll-002",
    question: "What should be the theme for this year's annual party?",
    options: [
      {
        id: "option-1",
        text: "Retro 80s",
        votes: 12
      },
      {
        id: "option-2",
        text: "Bollywood Glam",
        votes: 45
      },
      {
        id: "option-3",
        text: "Masquerade",
        votes: 23
      }
    ],
    totalVotes: 80,
    hasVoted: true,
    selectedOptionId: "option-2"
  }
];
