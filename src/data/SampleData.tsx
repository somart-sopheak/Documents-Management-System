import { ContentBlock } from '@/utils/module'

export type Permission = {
  module: boolean | '-'
  permission: Record<string, boolean>
}
export const permissionModuleKeys = [
  'userManagement',
  'documentManagement',
  'taskManagement',
  'learningPathManagement',
  'testSkillManagement',
  'contentManagement',
] as const

export const reportModuleKeys = [
  'userReport',
  'taskReport',
  'systemReport',
  'contentReport',
] as const

export const userData = [
  { id: 1, name: 'Jess Leos', img: '' },
  { id: 2, name: 'Robert Bough', img: '' },
  { id: 3, name: 'Bonnie Green', img: '' },
  { id: 4, name: 'Leslie Livingston', img: '' },
  { id: 5, name: 'Michael Cough', img: '' },
  { id: 6, name: 'Joseph Myall', img: '' },
  { id: 7, name: 'Roberta Casas', img: '' },
  { id: 8, name: 'Neil Sims', img: '' },
]

export const roleData = [
  {
    id: 1,
    class: 'admin',
    name: 'Admin',
    accessible: {
      userManagement: ['create', 'edit', 'delete', 'view', 'reset_password', 'assign_role'], // Updated keys
      documentManagement: ['upload', 'download', 'delete'],
      taskManagement: [],
      learningPathManagement: [],
      testSkillManagement: [],
      contentManagement: [],
      userReport: [],
      taskReport: [],
      systemReport: [],
      contentReport: [],
    },
    member: ['John', 'Linda', 'Leak', 'Sok'],
    status: 'Active',
    lastModify: '2025-06-05',
  },
  {
    id: 2,
    name: 'Manager',
    class: 'admin',
    accessible: {
      userManagement: ['view'],
      documentManagement: ['view'],
      taskManagement: [],
      learningPathManagement: [],
      testSkillManagement: [],
      contentManagement: [],
      userReport: [],
      taskReport: [],
      systemReport: [],
      contentReport: [],
    },
    member: ['Alice', 'Bob', 'Charlie', 'David', 'Eve', 'Frank', 'Grace', 'Hannah'],
    status: 'Active',
    lastModify: '2025-05-30',
  },
  {
    id: 3,
    name: 'User',
    class: 'learner',
    accessible: {
      userManagement: ['view'],
      documentManagement: ['view'],
      taskManagement: [],
      learningPathManagement: [], // Note: 'learning_resources' removed or mapped to 'learningPathManagement'
      testSkillManagement: [],
      contentManagement: [],
      userReport: [],
      taskReport: [],
      systemReport: [],
      contentReport: [],
    },
    member: [],
    status: 'Inactive',
    lastModify: '2025-05-15',
  },
  {
    id: 4,
    name: 'Senior',
    class: 'learner',
    accessible: {
      userManagement: [],
      documentManagement: [],
      taskManagement: [],
      learningPathManagement: [],
      testSkillManagement: [],
      contentManagement: [],
      userReport: [],
      taskReport: [],
      systemReport: [],
      contentReport: [],
    },
    member: [],
    status: 'Inactive',
    lastModify: '2025-05-20',
  },
  {
    id: 5,
    name: 'Moderator',
    class: 'admin',
    accessible: {
      userManagement: ['view'],
      documentManagement: ['view'],
      taskManagement: [],
      learningPathManagement: [],
      testSkillManagement: [],
      contentManagement: [],
      userReport: [],
      taskReport: [],
      systemReport: [],
      contentReport: [],
    },
    member: [],
    status: 'Active',
    lastModify: '2025-06-04',
  },
]

// permissionModuleData and reportModuleData remain mostly unchanged, but ensure keys are consistent
export const permissionModuleData = {
  userManagement: {
    module: false,
    permission: {
      create: false,
      edit: false,
      delete: false,
      view: false,
      reset_password: false,
      assign_role: false,
    },
  },
  documentManagement: {
    module: false,
    permission: {
      upload: false,
      download: false,
      delete: false,
      share: false,
      view: false,
      edit: false,
    },
  },
  taskManagement: {
    module: false,
    permission: {
      create: false,
      assign: false,
      complete: false,
      delete: false,
      view: false,
      edit: false,
    },
  },
  learningPathManagement: {
    module: false,
    permission: {
      create: false,
      assign: false,
      complete: false,
      delete: false,
      view: false,
      edit: false,
    },
  },
  testSkillManagement: {
    module: false,
    permission: {
      create: false,
      assign: false,
      complete: false,
      delete: false,
      view: false,
      edit: false,
    },
  },
  contentManagement: {
    module: false,
    permission: {
      create: false,
      assign: false,
      complete: false,
      delete: false,
      view: false,
      edit: false,
    },
  },
}

export const reportModuleData = {
  userReport: {
    module: false,
    permission: {
      createReport: false,
      viewReport: false,
      editReport: false,
      deleteReport: false,
    },
  },
  taskReport: {
    module: false,
    permission: {
      createReport: false,
      viewReport: false,
      editReport: false,
      deleteReport: false,
    },
  },
  systemReport: {
    module: false,
    permission: {
      createReport: false,
      viewReport: false,
      editReport: false,
      deleteReport: false,
    },
  },
  contentReport: {
    module: false,
    permission: {
      createReport: false,
      viewReport: false,
      editReport: false,
      deleteReport: false,
    },
  },
}

export const documentsData = [
  {
    id: 1,
    name: 'DBX Developer Guide',
    Category: 'frontend',
    tag: ['getting started', 'guide'],
    status: 1,
    last_modify: '2025-06-05',
  },
  {
    id: 2,
    name: 'Key Features Overview',
    Category: 'backend',
    tag: ['getting started', 'guide', 'api'],
    status: 1,
    last_modify: '2025-06-05',
  },
  {
    id: 3,
    name: 'Quick Start Tutorial',
    Category: 'backend',
    tag: ['guide'],
    status: 1,
    last_modify: '2025-06-05',
  },
  {
    id: 4,
    name: 'How do I reset my API Key?',
    Category: 'frontend',
    tag: [],
    status: 0,
    last_modify: '2025-06-05',
  },
]

export const availableTags = [
  'getting started',
  'guide',
  'api',
  'javascript',
  'typescript',
  'framework',
  'laravel',
  'php',
  'node.js',
  'python',
  'dart',
  'flutter',
]

export const employeeData = [
  {
    id: 101,
    name: 'Alice Johnson',
    gmail: 'alice.johnson@company.com',
    phone: '+1-555-987-6543',
    role: 'Admin',
    position: 'Backend Developer',
    start_date: '2024-03-15',
    bank_account: 'US1234567890',
    status: 'active', // Active
    last_modify: '2025-06-10',
    img: '',
  },
  {
    id: 102,
    name: 'Bob Smith',
    gmail: 'bob.smith@company.com',
    phone: '+1-555-456-7890',
    role: 'User',
    position: 'Mobile Developer',
    start_date: '2023-11-01',
    bank_account: 'US0987654321',
    status: 'active', // Active
    last_modify: '2025-06-01',
    img: '',
  },
  {
    id: 103,
    name: 'Clara Lee',
    gmail: 'clara.lee@company.com',
    phone: '+44-20-1234-5678',
    role: 'User',
    position: 'Frontend Developer',
    start_date: '2024-07-01',
    bank_account: 'UK5432109876',
    status: 'inactive', // On Leave
    last_modify: '2025-06-05',
    img: '',
  },
  {
    id: 104,
    name: 'David Patel',
    gmail: 'david.patel@company.com',
    phone: '+91-98765-43210',
    role: 'Admin',
    position: 'DevOps Engineer',
    start_date: '2022-09-10',
    bank_account: 'IN123456789012',
    status: 'active', // Terminated
    last_modify: '2025-03-15',
    img: '',
  },
  {
    id: 105,
    name: 'Emma Wong',
    gmail: 'emma.wong@company.com',
    phone: '+65-9123-4567',
    role: 'User',
    position: 'QA Engineer',
    start_date: '2025-01-01',
    bank_account: 'SG9876543210',
    status: 'inactive', // Active
    last_modify: '2025-06-10',
    img: '',
  },
]

type Module = {
  id: number
  name: string
  category: string
  status: number
  create_date: string
  tag: string[]
  learning_path: number[]
  description: string
  last_modify: string
  content: ContentBlock[]
}

export const moduleData: Module[] = [
  {
    id: 1,
    name: 'Python for Data Science',
    category: 'Backend',
    status: 1,
    create_date: '2025-02-10',
    tag: ['Python', 'Getting Started', 'Guide'],
    learning_path: [201, 202, 203, 204, 205, 207],
    description: 'Master Python for data analysis, visualization, and machine learning.',
    last_modify: '2025-06-08',
    content: [
      {
        type: 'header',
        level: 1,
        content: 'Introduction to Python',
      },
      {
        type: 'paragraph',
        content:
          'Python is a high-level, interpreted programming language known for its simplicity and readability. It supports multiple programming paradigms including procedural, object-oriented, and functional programming.',
      },
      {
        type: 'table',
        headers: ['Name', 'Age', 'Occupation'],
        rows: [
          ['Alice', '30', 'Engineer'],
          ['Bob', '25', 'Designer'],
          ['Charlie', '35', 'Teacher'],
        ],
      },
      {
        type: 'header',
        level: 1,
        content: 'Why Learn Python?',
      },
      {
        type: 'list',
        items: [
          'Easy to learn and read',
          'Used in data science, web development, automation, AI/ML',
          'Large community and ecosystem',
          'Cross-platform compatibility',
        ],
      },
      {
        type: 'code',
        language: 'python',
        code: `print("Hello, World!")\n\n# A simple function\ndef add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)`,
      },
      {
        type: 'header',
        level: 1,
        content: 'Quiz Time!',
      },
      {
        type: 'mcq',
        question: 'Which of the following is NOT a valid variable name in Python?',
        options: ['_myVar', '2ndVar', 'my_var', 'MyVar', 'asda'],
        correctAnswer: 'B',
      },
      {
        type: 'true_false',
        question: 'Which of the following is NOT a valid variable name in Python?',
        correctAnswer: 'true',
      },
      {
        type: 'code_question',
        question: 'Which of the following is NOT a valid variable name in Python?',
        codeSnippet: `print("Hello, World!")\n\n# A simple function\ndef add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)`,
        correctAnswer: 'hello',
        language: 'python',
      },
      {
        type: 'mcq',
        question: 'Which of the following is NOT a valid variable name in Python?',
        codeSnippet: `print("Hello, World!")\n\n# A simple function\ndef add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)`,
        correctAnswer: 'A',
        options: ['A', 'B', 'C', 'D'],
        language: 'python',
      },
    ],
  },
  {
    id: 2,
    name: 'Cloud Computing Essentials',
    category: 'Backend',
    status: 1,
    create_date: '2025-04-05',
    tag: ['Dart', 'Guide', 'API'],
    learning_path: [203],
    description: 'Learn the fundamentals of cloud computing and major platforms.',
    last_modify: '2025-06-09',
    content: [
      {
        type: 'header',
        level: 1,
        content: 'Getting Started with Node.js',
      },
      {
        type: 'paragraph',
        content:
          'Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser. It’s commonly used for backend services (APIs, microservices).',
      },
      {
        type: 'header',
        level: 1,
        content: 'Core Concepts',
      },
      {
        type: 'list',
        items: [
          'Event-driven architecture',
          'Non-blocking I/O',
          'NPM package manager',
          'Single-threaded event loop',
        ],
      },
      {
        type: 'code',
        language: 'javascript',
        code: `const http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Hello World\\n');\n});\n\nserver.listen(3000, () => {\n  console.log('Server running at http://localhost:3000/');\n});`,
      },
      {
        type: 'header',
        level: 1,
        content: 'Quick Quiz',
      },
      {
        type: 'mcq',
        question: 'Which module is used to create an HTTP server in Node.js?',
        options: ['fs', 'http', 'express', 'path'],
        correctAnswer: 'B',
      },
    ],
  },
  {
    id: 3,
    name: 'GraphQL API Development',
    category: 'Frontend',
    status: 1,
    create_date: '2025-03-15',
    tag: ['PHP', 'API', 'Laravel'],
    learning_path: [204, 205],
    description: 'Build and optimize APIs using GraphQL with real-world examples.',
    last_modify: '2025-06-07',
    content: [
      {
        type: 'header',
        level: 1,
        content: 'React Fundamentals',
      },
      {
        type: 'paragraph',
        content:
          'React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage application state efficiently using hooks and context.',
      },
      {
        type: 'header',
        level: 2,
        content: 'Key Features of React',
      },
      {
        type: 'list',
        items: [
          'Component-based architecture',
          'Virtual DOM',
          'Unidirectional data flow',
          'JSX syntax',
          'Rich ecosystem (e.g., Redux, Router)',
        ],
      },
      {
        type: 'code',
        language: 'javascript',
        code: `import React from 'react';\n\nfunction Greeting({ name }) {\n  return <h1>Hello, {name}!</h1>;\n}\n\nexport default Greeting;`,
      },
      {
        type: 'header',
        level: 3,
        content: 'Test Your Knowledge',
      },
      {
        type: 'mcq',
        question: 'What does JSX stand for?',
        options: [
          'JavaScript XML',
          'JavaScript Extension',
          'Java Syntax Extension',
          'JavaScript and XML',
        ],
        correctAnswer: 'D',
      },
    ],
  },
  {
    id: 4,
    name: 'Machine Learning Basics',
    category: 'Frontend',
    status: 2,
    create_date: '2025-05-20',
    tag: ['Typescript', 'Python', 'Javascript'],
    learning_path: [206],
    description: 'Introduction to machine learning concepts and algorithms.',
    last_modify: '2025-06-10',
    content: [],
  },
  {
    id: 5,
    name: 'Legacy Java Systems',
    category: 'Frontend',
    status: 3,
    create_date: '2024-12-01',
    tag: ['Node.js', 'Getting Started', 'Dart'],
    learning_path: [207],
    description: 'Maintain and upgrade legacy Java applications.',
    last_modify: '2025-05-30',
    content: [],
  },
  {
    id: 6,
    name: 'Python for Data Science',
    category: 'Backend',
    status: 1,
    create_date: '2025-06-09',
    tag: ['Python', 'Getting Started', 'Guide'],
    learning_path: [201, 202],
    description: 'Master Python for data analysis, visualization, and machine learning.',
    last_modify: '2025-06-08',
    content: [],
  },
  {
    id: 7,
    name: 'Python for Data Science',
    category: 'Backend',
    status: 1,
    create_date: '2025-06-03',
    tag: ['Python', 'Getting Started', 'Guide'],
    learning_path: [201, 202],
    description: 'Master Python for data analysis, visualization, and machine learning.',
    last_modify: '2025-06-08',
    content: [],
  },
  {
    id: 8,
    name: 'Python for Data Science',
    category: 'Backend',
    status: 1,
    create_date: '2025-05-10',
    tag: ['Python', 'Getting Started', 'Guide'],
    learning_path: [201, 202],
    description: 'Master Python for data analysis, visualization, and machine learning.',
    last_modify: '2025-06-08',
    content: [],
  },
]

export const learningPathData = [
  {
    id: 201,
    title: 'Data Science Fundamentals',
    create_date: '2025-01-20',
    last_modify: '2025-06-08',
    description:
      'A comprehensive path to learn data science with Python, covering data analysis and machine learning basics.',
    step: [1, 2, 3], // Includes "Python for Data Science" and "Machine Learning Basics"
    level: 'Intermediate',
    tag: ['Data Science', 'Python', 'Analytics'],
    assignee: ['Dr. Alice Thompson'],
    category: 'Backend',
    status: 1,
  },
  {
    id: 202,
    title: 'Advanced Data Processing',
    create_date: '2025-02-01',
    last_modify: '2025-06-09',
    description:
      'Deep dive into advanced data processing techniques using Python and related tools.',
    step: [1], // Includes "Python for Data Science"
    level: 'Advanced',
    tag: ['Python', 'Data Processing', 'Big Data'],
    assignee: ['Prof. Bob Carter'],
    category: 'Frontend',
    status: 1,
  },
  {
    id: 203,
    title: 'Cloud Computing Starter',
    create_date: '2025-03-10',
    last_modify: '2025-06-09',
    description: 'Introduction to cloud computing platforms and their applications.',
    step: [2], // Includes "Cloud Computing Essentials"
    level: 'Beginner',
    tag: ['Cloud', 'JavaScript', 'Azure'],
    assignee: ['Eng. Sarah Lee', 'John Sey'],
    category: 'Frontend',
    status: 1,
  },
  {
    id: 204,
    title: 'Modern Web Development',
    create_date: '2025-02-25',
    last_modify: '2025-06-07',
    description: 'Learn modern web development with GraphQL and related technologies.',
    step: [3], // Includes "GraphQL API Development"
    level: 'Advanced',
    tag: ['Web Development', 'GraphQL', 'API'],
    assignee: ['Dev. John Smith'],
    category: 'Backend',
    status: 2,
  },
  {
    id: 205,
    title: 'Full-Stack Development',
    create_date: '2025-03-01',
    last_modify: '2025-06-08',
    description:
      'A complete path for full-stack development, combining front-end and back-end skills.',
    step: [3], // Includes "GraphQL API Development"
    level: 'Intermediate',
    tag: ['Full-Stack', 'Web Development', 'API'],
    assignee: ['Dev. Emily Davis'],
    category: 'Full-Stack',
    status: 2,
  },
  {
    id: 206,
    title: 'AI and Machine Learning Intro',
    create_date: '2025-04-15',
    last_modify: '2025-06-10',
    description: 'Get started with AI and machine learning concepts and practical applications.',
    step: [4], // Includes "Machine Learning Basics"
    level: 'Beginner',
    tag: ['AI', 'Machine Learning', 'Python'],
    assignee: ['Dr. Michael Brown'],
    category: 'Backend',
    status: 1,
  },
  {
    id: 207,
    title: 'Legacy Systems Maintenance',
    create_date: '2024-11-15',
    last_modify: '2025-05-30',
    description: 'Learn to maintain and update legacy Java systems effectively.',
    step: [5], // Includes "Legacy Java Systems"
    level: 'Intermediate',
    tag: ['Java', 'Legacy Systems', 'Maintenance'],
    assignee: ['Eng. Laura Wilson'],
    category: 'Backend',
    status: 2,
  },
]
