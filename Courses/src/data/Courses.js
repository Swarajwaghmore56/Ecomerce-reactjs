const courses = [
  {
    id: 1,
    title: "React Basics",
    instructor: "John Doe",
    description: "Learn React from scratch",
    lessons: [
      { id: 1, title: "Introduction", content: "React is a JS library..." },
      { id: 2, title: "Components", content: "Components are building blocks..." }
    ]
  },
  {
    id: 2,
    title: "Advanced React",
    instructor: "Jane Smith",
    description: "Hooks, Router, State management",
    lessons: [
      { id: 1, title: "Hooks", content: "useState, useEffect..." },
      { id: 2, title: "Routing", content: "React Router DOM..." }
    ]
  }
];

export default courses;