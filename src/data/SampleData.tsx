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
    name: 'Admin',
    accessible: 5,
    member: 5,
    status: 'Active',
    lastModify: '2025-06-05',
  },
  {
    id: 2,
    name: 'Manager',
    accessible: 3,
    member: 8,
    status: 'Active',
    lastModify: '2025-05-30',
  },
  {
    id: 3,
    name: 'User',
    accessible: 3,
    member: 0,
    status: 'Inactive',
    lastModify: '2025-05-15',
  },
  {
    id: 4,
    name: 'User',
    accessible: 0,
    member: 0,
    status: 'Inactive',
    lastModify: '2025-05-20',
  },
  {
    id: 5,
    name: 'Moderator',
    accessible: 3,
    member: 0,
    status: 'Active',
    lastModify: '2025-06-04',
  },
]

export const permissionModuleData = {
  userManagement: {
    module: false, // Main module toggle
    permission: {
      createUser: false,
      editUser: false,
      deleteUser: false,
      viewUsers: false,
      resetPassword: false,
      assignRoles: false,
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
      viewAll: false,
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
      viewAll: false,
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
      viewAll: false,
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
      viewAll: false,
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

export const documentData = [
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
