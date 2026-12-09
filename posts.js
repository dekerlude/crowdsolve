export const initialPosts = [
  {
    id: "post-001",
    authorId: "user-003",
    authorName: "Rahul Verma",
    authorBlock: "A",
    content: "Does anyone know when the gym closes today? I heard they were changing the timings.",
    category: "General",
    likes: 12,
    commentList: [
      { id: "c1", authorName: "Simran Kaur", content: "It closes at 10 PM now." },
      { id: "c2", authorName: "Rahul Verma", content: "Thanks!" }
    ],
    createdAt: "2026-08-20T17:30:00"
  },
  {
    id: "post-002",
    authorId: "user-002",
    authorName: "Aarti Sharma",
    authorBlock: "B",
    content: "Found a set of keys near the children's park. Left them with the main gate security.",
    category: "Lost & Found",
    likes: 34,
    commentList: [
      { id: "c3", authorName: "Neha Gupta", content: "Those might be mine, checking now!" }
    ],
    createdAt: "2026-08-20T14:20:00"
  }
];
