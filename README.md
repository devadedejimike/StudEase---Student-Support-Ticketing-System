Absolutely! Here's the **complete README.md** in one copy-paste-ready block for your **StudEase** web app:

```markdown
# StudEase

**StudEase** is a modern, responsive **Digital Support System** for managing IT support tickets. It allows students to submit tickets and administrators to manage, track, and resolve them efficiently.

---

## Features

### For Students
- Submit new IT tickets with title, description, and category.
- View all submitted tickets with status tracking.
- Add comments to tickets for additional information or follow-ups.
- Responsive dashboard for easy navigation.

### For Admins
- View all submitted tickets in a centralized dashboard.
- Filter tickets by status: New, In Progress, Solved, Closed.
- Edit ticket status and details.
- View ticket comments and student information.
- Interactive statistics cards to track ticket counts by status.

### General
- Role-based authentication (Student / Admin).
- TailwindCSS with HSL-based design system for light/dark themes.
- Smooth animations and transitions using Tailwind and `tailwindcss-animate`.
- Persistent state for logged-in users using `localStorage`.

---

## Tech Stack

- **Frontend:** React.js, TailwindCSS, React Router
- **UI Components:** Custom reusable components (Card, Badge, Input, Button, Dialog, Select)
- **Icons:** Lucide React
- **State Management:** React Hooks (`useState`, `useEffect`)
- **Notifications:** Custom toast notifications
- **Design System:** Fully HSL-based color variables with dark mode support
- **Build Tool:** Vite / Create React App (depending on setup)

---

## Project Structure

```

src/
├─ api/            # API request functions
├─ components/     # Reusable UI components (Card, Badge, Input, Button, Dialog, Select, Navbar)
├─ hooks/          # Custom hooks (use-toast)
├─ pages/          # Pages (StudentDashboard, AdminDashboard, TicketDetails)
├─ app.css         # Tailwind and design system CSS
├─ index.jsx       # App entry point
└─ tailwind.config.js

````

---

## Getting Started

### Prerequisites

- Node.js >= 18.x
- npm or yarn
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/studease.git
cd studease
````

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Start the development server:

```bash
npm run dev
# or
yarn dev
```

4. Open your browser at `http://localhost:5173` (Vite) or `http://localhost:3000` (CRA).

---

## Usage

* Log in as a **student** to submit tickets and track them.
* Log in as an **admin** to view all tickets, update statuses, and manage comments.
* Use the dashboard filters to quickly view tickets by status.
* Add comments to tickets to communicate updates or clarifications.

---

## Customization

* **Colors & Theme:** All colors are defined in HSL in `app.css` for easy customization.
* **Dark Mode:** Toggle dark mode by adding/removing the `dark` class on `<html>` or `<body>`.
* **Tailwind Extensions:** All extended colors, border radius, and animations are defined in `tailwind.config.js`.

---

## Contributing

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/my-feature`
3. Make your changes.
4. Commit your changes: `git commit -m "Add my feature"`
5. Push to the branch: `git push origin feature/my-feature`
6. Open a Pull Request.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Contact

Developed by **\[DevMichael]**
Email: [devadedejimike@gmail.com](mailto:devadedejimike@gmail.com)
GitHub: [github.com/devadedejimike](https://github.com/devadedejimike)

