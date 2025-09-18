const employees = [
  {
    "id": 1,
    "name": "Ahmed Khan",
    "email": "employee1@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Fix login bug",
        "description": "Resolve issue with user login validation",
        "date": "2025-08-20",
        "category": "Bug Fix",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update dashboard UI",
        "description": "Redesign the main dashboard for better UX",
        "date": "2025-08-18",
        "category": "UI/UX",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Write API documentation",
        "description": "Prepare detailed API usage docs",
        "date": "2025-08-21",
        "category": "Documentation",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 2,
    "name": "Fatima Noor",
    "email": "employee2@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Database optimization",
        "description": "Improve query performance for orders table",
        "date": "2025-08-19",
        "category": "Database",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code review",
        "description": "Review pull request for payment module",
        "date": "2025-08-20",
        "category": "Review",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 3,
    "name": "Bilal",
    "email": "employee3@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 2,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Team meeting",
        "description": "Weekly sync with the development team",
        "date": "2025-08-21",
        "category": "Meeting",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Prepare project report",
        "description": "Summarize progress for client presentation",
        "date": "2025-08-22",
        "category": "Reporting",
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Fix CSS alignment issue",
        "description": "Resolve UI alignment in the settings page",
        "date": "2025-08-19",
        "category": "UI/UX",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "name": "Ayesha Siddiqui",
    "email": "employee4@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Implement search feature",
        "description": "Add search functionality in product listing",
        "date": "2025-08-20",
        "category": "Feature",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Testing signup flow",
        "description": "Perform QA on the new signup process",
        "date": "2025-08-19",
        "category": "Testing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 5,
    "name": "Zainab Ali",
    "email": "employee5@example.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Research new framework",
        "description": "Evaluate Next.js 15 features",
        "date": "2025-08-21",
        "category": "Research",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Update dependencies",
        "description": "Upgrade outdated npm packages",
        "date": "2025-08-18",
        "category": "Maintenance",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Fix unit tests",
        "description": "Resolve failing test cases in CI pipeline",
        "date": "2025-08-20",
        "category": "Testing",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  }
]

const admin = {
  "id": 1,
  "name": "Muhammad Ali",
  "email": "admin@example.com",
  "password": "123"
}



export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees));
    localStorage.setItem('admin',JSON.stringify(admin));
}
export const getLocalStorage=()=>{
    const employees=JSON.parse(localStorage.getItem('employees'))||[];
    const admin=JSON.parse(localStorage.getItem('admin'))||{};
    return{employees,admin};
}