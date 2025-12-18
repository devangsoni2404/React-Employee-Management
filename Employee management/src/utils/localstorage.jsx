
  const employees = [
    {
      "id": 1,
      "email": "employee1@gmail.com",
      "password": "123",
      "tasks": [
        {
          "taskTitle": "UI Design",
          "taskDescription": "Create dashboard UI",
          "date": "2025-01-10",
          "category": "Design",
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false
        },
        {
          "taskTitle": "Fix Navbar Bug",
          "taskDescription": "Resolve responsive issue",
          "date": "2025-01-12",
          "category": "Development",
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false
        },
        {
          "taskTitle": "Client Review",
          "taskDescription": "Review client feedback",
          "date": "2025-01-15",
          "category": "Meeting",
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true
        }
      ]
    },

    {
      "id": 2,
      "email": "employee2@gmail.com",
      "password": "123",
      "tasks": [
        {
          "taskTitle": "API Integration",
          "taskDescription": "Integrate login API",
          "date": "2025-01-11",
          "category": "Backend",
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false
        },
        {
          "taskTitle": "Database Update",
          "taskDescription": "Optimize queries",
          "date": "2025-01-13",
          "category": "Database",
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false
        },
        {
          "taskTitle": "Error Handling",
          "taskDescription": "Add validations",
          "date": "2025-01-14",
          "category": "Development",
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true
        }
      ]
    },

    {
      "id": 3,
      "email": "employee3@gmail.com",
      "password": "123",
      "tasks": [
        {
          "taskTitle": "Testing",
          "taskDescription": "Perform unit testing",
          "date": "2025-01-10",
          "category": "Testing",
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false
        },
        {
          "taskTitle": "Bug Fixing",
          "taskDescription": "Fix reported bugs",
          "date": "2025-01-12",
          "category": "Development",
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false
        },
        {
          "taskTitle": "Deployment",
          "taskDescription": "Deploy on server",
          "date": "2025-01-16",
          "category": "DevOps",
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true
        }
      ]
    },

    {
      "id": 4,
      "email": "employee4@gmail.com",
      "password": "123",
      "tasks": [
        {
          "taskTitle": "Content Writing",
          "taskDescription": "Write documentation",
          "date": "2025-01-09",
          "category": "Documentation",
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false
        },
        {
          "taskTitle": "Code Review",
          "taskDescription": "Review team code",
          "date": "2025-01-13",
          "category": "Review",
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false
        },
        {
          "taskTitle": "Refactor Code",
          "taskDescription": "Improve performance",
          "date": "2025-01-15",
          "category": "Optimization",
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true
        }
      ]
    },

    {
      "id": 5,
      "email": "employee5@gmail.com",
      "password": "123",
      "tasks": [
        {
          "taskTitle": "Create Reports",
          "taskDescription": "Generate monthly reports",
          "date": "2025-01-08",
          "category": "Reports",
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false
        },
        {
          "taskTitle": "Data Analysis",
          "taskDescription": "Analyze user data",
          "date": "2025-01-11",
          "category": "Analysis",
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false
        },
        {
          "taskTitle": "Presentation",
          "taskDescription": "Prepare PPT for meeting",
          "date": "2025-01-17",
          "category": "Presentation",
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true
        }
      ]
    }
  ];
  
  const admin = [{
    "id": 101,
    "email": "admin@gmail.com",
    "password": "123"
  }];


  export const setLocalStorage = () => {
         localStorage.setItem('employees',JSON.stringify(employees));
         localStorage.setItem('admin',JSON.stringify(admin));
  }


  export const getLocalStorage = () => {
       const employees =  JSON.parse(localStorage.getItem('employees'));
       const admin =  JSON.parse(localStorage.getItem('admin'));

       return {employees,admin};
  }

 

