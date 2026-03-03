# Collaborative Coding Platform

A high-performance, real-time collaborative development environment built on the **MERN stack** and fully typed with **TypeScript**. This platform enables developers to create projects, manage file structures, and write code together in a synchronized workspace.

## Tech Stack

- **Frontend:** React.js (TSX), Tailwind CSS
- **Backend:** Node.js, Express.js (TypeScript)
- **Database:** MongoDB (Mongoose)
- **Real-time:** Socket.io
- **Code Editor:** Monaco Editor (VS Code Engine)
- **Authentication:** JWT, Bcrypt

---

## Core Features

- **Full TypeScript Implementation:** End-to-end type safety for both Frontend and Backend, ensuring robust code and easier debugging.
- **Real-time Collaborative Editing:** Multi-user simultaneous editing powered by Socket.io, allowing for seamless pair programming.
- **Professional Editor:** Integrated **Monaco Editor** for a desktop-class coding experience with syntax highlighting.
- **Project & File Management:** Create, list, and manage complex project file structures directly from the dashboard.
- **Integrated Live Chat:** Real-time communication channel within each project for instant team coordination.
- **Secure Auth:** Protected routes and secure user sessions using JWT and password hashing.

---

## System Architecture

The application uses a dual-layer communication approach:

1. **REST API (TS):** Handles heavy lifting like user authentication, project metadata, and database CRUD operations.
2. **WebSockets (Socket.io):** Manages the low-latency "live" state, broadcasting code changes and chat messages to all connected peers instantly.

---

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (Local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository:**Bash
    
    `git clone https://github.com/your-username/collab-code-platform.git`