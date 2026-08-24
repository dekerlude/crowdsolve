export const initialIssues = [
  {
    id: "issue-001",
    title: "Water Leakage Near Parking",
    category: "Water",
    description: "Water is leaking near the Block B parking entrance. It is creating a puddle.",
    location: "Block B Parking",
    severity: "High",
    status: "In Progress",
    upvotes: 24,
    commentList: [
      { id: "c1", authorName: "Rahul Verma", content: "I almost slipped there yesterday!" },
      { id: "c2", authorName: "Aarti Sharma", content: "Maintenance team is checking it." }
    ],
    reportedBy: "user-002",
    createdAt: "2026-08-19T10:30:00"
  },
  {
    id: "issue-002",
    title: "Corridor Light Broken",
    category: "Electricity",
    description: "The light on the 3rd floor corridor in Block A is flickering and sometimes completely off.",
    location: "Block A, 3rd Floor",
    severity: "Low",
    status: "Reported",
    upvotes: 5,
    commentList: [
      { id: "c3", authorName: "Simran Kaur", content: "It's really dark at night." }
    ],
    reportedBy: "user-003",
    createdAt: "2026-08-20T08:15:00"
  }
];
