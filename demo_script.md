# Demo Script: Team Task Manager

## Introduction (30s)
"Hello! This is the Team Task Manager, a full-stack application designed for teams to collaborate efficiently. It's built with Spring Boot, React, and MySQL, and features a robust Role-Based Access Control system."

## Authentication (30s)
"We'll start by signing up as an Admin. I'll enter my credentials and select the Admin role. Once logged in, you can see our JWT-based authentication system in action, which keeps our sessions secure and stateless."

## Project Management (1m)
"As an Admin, I have the power to create projects. I'll create a 'Q2 Marketing Campaign' project. Now, I can assign tasks to my team members. Let's create a task called 'Draft Social Media Copy', set a due date, and assign it to one of our members."

## Member Perspective (1m)
"Now, let's log in as a Member. You'll notice I can't create projects—that's our backend RBAC enforcement. However, I can see the tasks assigned to me. I'll update the status of my task from 'Pending' to 'In Progress' and eventually 'Completed'."

## Dashboard & Conclusion (30s)
"Back on the dashboard, we see real-time statistics. We have 1 total task, 1 completed, and 0 overdue. If a task was past its due date, it would be highlighted in red as Overdue. This gives managers an instant overview of team performance. This app is fully dockerized and ready for Railway deployment. Thank you!"
