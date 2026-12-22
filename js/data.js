
/* =====================================
   CURRENT EMPLOYEE
===================================== */

const currentEmployee = {
    id: 1,
    name: "Purva Aware",
    designation: "Software Engineer Intern",
    department: "Development",
    company: "MHTECHIN",
    email: "purva@mhtechin.com"
};

/* =====================================
   PROJECT DATA
===================================== */

const projects = [
    {
        id: 1,
        name: "MHTECHIN Website Redesign",
        description: "Redesigning the MHTECHIN website with a clean, responsive and professional corporate interface.",
        manager: "MHTECHIN Team",
        progress: 100,
        status: "Completed",
        deadline: "2026-12-18"
    },
    {
        id: 2,
        name: "Employee Management System",
        description: "Developing an employee dashboard with project management, task tracking, team details and reports.",
        manager: "MHTECHIN Team",
        progress: 25,
        status: "In Progress",
        deadline: null
    }
];

/* =====================================
   TASK DATA
===================================== */

const tasks = [
    {
        id: 1,
        title: "MHTECHIN Website Redesign",
        project: "MHTECHIN Website Redesign",
        assignedTo: "Purva Aware",
        priority: "High",
        status: "Completed",
        deadline: null
    },
    {
        id: 2,
        title: "Develop Employee Management System",
        project: "Employee Management System",
        assignedTo: "Purva Aware",
        priority: "High",
        status: "In Progress",
        deadline: null
    }
];

/* =====================================
   TEAM MEMBERS
   Sample entries for UI demonstration.
===================================== */

const teamMembers = [
    {
        id: 1,
        name: "Purva Aware",
        designation: "Software Engineer Intern",
        department: "Development",
        email: "purva@mhtechin.com"
    },
    {
        id: 2,
        name: "Team Member 1",
        designation: "Frontend Developer",
        department: "Development",
        email: "member1@example.com"
    },
    {
        id: 3,
        name: "Team Member 2",
        designation: "Backend Developer",
        department: "Development",
        email: "member2@example.com"
    },
    {
        id: 4,
        name: "Team Member 3",
        designation: "UI/UX Designer",
        department: "Design",
        email: "member3@example.com"
    }
];
