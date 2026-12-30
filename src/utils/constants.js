export const TOTAL_DAYS = 50;
export const DEMO_UNLOCKED_DAYS = 5;

export const initialProfile = { username: "Yash", email: "yash@example.com" };
export const demoSolved = [1, 2, 3]; // Sample only; no progress is sent to a server.

export const navItems = [
  ["dashboard", "Dashboard"],
  ["roadmap", "50-Day Roadmap"],
  ["revision-sheet", "Revision Sheet"],
  ["progress", "Progress"],
  ["rulebook-prizes", "Rulebook & Prizes"],
  ["profile", "Profile"],
];

// The roadmap mirrors the 50-day plan. Question records use the same
// field names as the backend so API integration can be added without
// reshaping the UI later.
const phases = [
  {
    name: "Programming Fundamentals",
    range: [1, 5],
    description: "Build confidence with the basics.",
  },
  {
    name: "Arrays",
    range: [6, 17],
    description: "Learn the patterns behind array problems.",
  },
  {
    name: "Strings",
    range: [18, 22],
    description: "Practice common string operations and patterns.",
  },
  {
    name: "Linked Lists",
    range: [23, 27],
    description: "Understand pointers and node manipulation.",
  },
  {
    name: "Stack & Queue",
    range: [28, 32],
    description: "Work with linear data structures.",
  },
  {
    name: "Recursion & Backtracking",
    range: [33, 37],
    description: "Break problems into smaller decisions.",
  },
  {
    name: "Binary Search",
    range: [38, 42],
    description: "Search efficiently across sorted spaces.",
  },
  {
    name: "Trees",
    range: [43, 46],
    description: "Get comfortable with tree traversal.",
  },
  {
    name: "Graphs",
    range: [47, 50],
    description: "Explore graph representation and traversal.",
  },
];

const dayTitles = [
  "Programming basics",
  "Conditions & loops",
  "Functions",
  "Time complexity basics",
  "Basic problem solving",
  "Array traversal",
  "Searching in arrays",
  "Largest and smallest element",
  "Reverse an array",
  "Second largest element",
  "Remove duplicates",
  "Rotate an array",
  "Move zeroes",
  "Missing number",
  "Two sum",
  "Maximum subarray sum",
  "Best time to buy and sell",
  "String traversal",
  "Reverse a string",
  "Palindrome check",
  "Character frequency",
  "Anagram check",
  "Linked list introduction",
  "Insert a node",
  "Delete a node",
  "Reverse a linked list",
  "Middle of linked list",
  "Stack basics",
  "Queue basics",
  "Valid parentheses",
  "Next greater element",
  "Implement queue using stack",
  "Recursion basics",
  "Factorial using recursion",
  "Fibonacci using recursion",
  "Generate subsets",
  "Combination sum basics",
  "Binary search basics",
  "Search insert position",
  "First and last position",
  "Search in rotated array",
  "Square root using binary search",
  "Tree traversal",
  "Maximum depth of tree",
  "Invert binary tree",
  "Level order traversal",
  "Graph representation",
  "BFS traversal",
  "DFS traversal",
  "Connected components",
];

export const roadmapDays = Array.from({ length: 50 }, (_, index) => {
  const day = index + 1;
  const phase = phases.find(({ range }) => day >= range[0] && day <= range[1]);
  const topic = phase.name;

  return {
    day,
    topic,
    title: dayTitles[index],
    isUnlocked: day <= 5, // Demo state only. Backend will decide this after integration.
    compulsoryQuestion: {
      _id: `demo-compulsory-${day}`,
      title: dayTitles[index],
      description: `Practice ${dayTitles[index].toLowerCase()} and explain your approach before coding.`,
      difficulty: day <= 17 ? "Easy" : "Medium",
      topic,
      day,
      questionType: "compulsory",
      platform: day % 3 === 0 ? "GFG" : "LeetCode",
      problemLink: "https://leetcode.com/problemset/",
      solutionLink: "",
      isActive: true,
    },
    optionalQuestions: [
      {
        _id: `demo-optional-${day}-1`,
        title: `Extra practice: ${dayTitles[index]}`,
        description: "A related problem to strengthen the same concept.",
        difficulty: "Easy",
        topic,
        day,
        questionType: "optional",
        platform: "LeetCode",
        problemLink: "https://leetcode.com/problemset/",
        solutionLink: "",
        isActive: true,
      },
    ],
  };
});

export const phasesList = phases;
