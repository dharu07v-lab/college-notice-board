# CampusPulse — College Digital Notice Board

A responsive blue-and-white College Digital Notice Board web application built with **React**, **TypeScript**, and **Vite**.

> **Demonstration Notice:** This frontend application uses temporary sample data stored in local React state. Authentication and cloud storage are **not** connected yet.

## Features

- **Login & Registration Screens**: Form validation, Student/Admin role selection, and one-click demo access for both Student (`student@college.edu` / `password123`) and Admin (`admin@college.edu` / `password123`) accounts.
- **Student Dashboard**:
  - Summary cards (Active Notices, Urgent Alerts, Unread, Saved Bookmarks)
  - Urgent notice spotlight strip
  - Live keyword search, category pills, priority filter, sort options, and Saved Only toggle
  - Notice cards with title, description preview, category badge, priority label, dates, bookmark toggle, and unread indicator
  - Full Notice Detail modal with Read/Unread & Bookmark controls
- **Admin Dashboard**:
  - Publishing overview stats & Student Board preview toggle
  - Create & Edit Notice modal form with validation (title, category, priority, target audience, department, event/deadline date, description, pin toggle)
  - Card Grid and Table management views
  - Functional Pin/Unpin, Duplicate, Edit, Delete (with confirmation modal), and Reset Sample Data actions
- **Responsive Design**: Clean blue-and-white layout tailored for desktop, tablet, and mobile viewports.

## Project Structure

```text
src/
├── components/
│   ├── auth/
│   │   ├── AuthScreen.tsx
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── common/
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   ├── DemoBanner.tsx
│   │   ├── Icons.tsx
│   │   ├── Modal.tsx
│   │   └── ToastContainer.tsx
│   ├── dashboard/
│   │   ├── AdminDashboard.tsx
│   │   └── StudentDashboard.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   └── notices/
│       ├── ConfirmDeleteModal.tsx
│       ├── NoticeCard.tsx
│       ├── NoticeDetailModal.tsx
│       ├── NoticeFiltersBar.tsx
│       ├── NoticeFormModal.tsx
│       └── StatsOverview.tsx
├── context/
│   └── AppContext.tsx
├── data/
│   └── sampleData.ts
├── styles/
│   └── global.css
├── types/
│   └── notice.ts
├── utils/
│   ├── dateUtils.ts
│   └── noticeUtils.ts
├── App.tsx
└── main.tsx
```

## Getting Started

1. Ensure [Node.js](https://nodejs.org/) (v18 or later) is installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
