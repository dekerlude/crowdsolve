const daysFromNow = days => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

export const events = [
  {
    id: "event-001",
    title: "Community Garden Meetup",
    date: daysFromNow(7),
    time: "19:00",
    location: "Community Ground",
    description: "An evening to meet neighbors, share ideas, and enjoy the community garden together.",
    interestedCount: 124,
    isInterested: false
  },
  {
    id: "event-002",
    title: "Neighborhood Cleanup",
    date: daysFromNow(14),
    time: "07:00",
    location: "Clubhouse Roof",
    description: "Help tidy the shared paths and garden. Gloves and bags will be available at the clubhouse.",
    interestedCount: 18,
    isInterested: true,
    isInterestedBy: ["user-001"]
  }
];
