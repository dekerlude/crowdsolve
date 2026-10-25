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
  },
  ...[
    ['Lift making noise', 'Maintenance', 'Block A, Lift 1', 'Residents hear a loud grinding sound between floors.'],
    ['Garbage near entrance', 'Cleanliness', 'Block C Entrance', 'Waste bags have been left beside the entrance since yesterday.'],
    ['Parking gate not closing', 'Security', 'Main Gate', 'The vehicle gate stays open after cars pass through.'],
    ['Low water pressure', 'Water', 'Block C, 2nd Floor', 'Water pressure is very low in the morning.'],
    ['Broken garden tap', 'Water', 'Central Garden', 'The outdoor tap is dripping continuously.'],
    ['Pothole by clubhouse', 'Maintenance', 'Clubhouse Road', 'A deep pothole is difficult to see after dark.'],
    ['Flickering lobby light', 'Electricity', 'Block B Lobby', 'The lobby light flickers throughout the evening.'],
    ['Playground slide needs repair', 'Maintenance', 'Children’s Park', 'A loose panel on the slide could be unsafe for children.'],
    ['Stray dog near parking', 'Security', 'Block A Parking', 'A stray dog has been sleeping near the vehicle ramp.'],
    ['Dry leaves on walkway', 'Cleanliness', 'Garden Walkway', 'Leaves are covering the walking path after the storm.'],
    ['Water pooling by lift', 'Water', 'Block B, Ground Floor', 'Water is collecting near the ground-floor lift.'],
    ['Basement light is out', 'Electricity', 'Basement Level 1', 'The light near parking space 18 is not working.'],
    ['Loose railing', 'Maintenance', 'Block C Staircase', 'The handrail on the third floor moves when used.'],
    ['Unmarked visitor vehicle', 'Security', 'Visitor Parking', 'A vehicle has been parked in the visitor area for several days.'],
    ['Overflowing recycling bin', 'Cleanliness', 'Block A Service Area', 'The recycling bin is full and needs collection.'],
    ['Leaking sprinkler', 'Water', 'South Lawn', 'The garden sprinkler leaks even when switched off.'],
    ['Gym fan not working', 'Electricity', 'Clubhouse Gym', 'The ceiling fan in the gym does not turn on.'],
    ['Loose paving stones', 'Maintenance', 'North Entrance', 'Several paving stones are loose near the north entrance.']
  ].map(([title, category, location, description], index) => ({
    id: `issue-00${index + 3}`, title, category, location, description,
    severity: index % 4 === 0 ? 'High' : 'Medium', status: index % 5 === 0 ? 'Resolved' : 'Reported',
    upvotes: 2 + index, upvotedBy: [], commentList: [], reportedBy: `user-00${index % 3 + 1}`,
    createdAt: new Date(Date.UTC(2026, 9, 1 + index, 9)).toISOString()
  }))
];
