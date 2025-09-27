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
- TailwindCSS with HSL-based design system.
- Smooth animations and transitions using Tailwind and `tailwindcss-animate`.
- Persistent state for logged-in users using `localStorage`.

---

## Tech Stack

- **Frontend:** React.js, TailwindCSS, React Router
- **UI Components:** Custom reusable components (Card, Badge, Input, Button, Dialog, Select)
- **Icons:** Lucide React
- **State Management:** React Hooks (`useState`, `useEffect`)
- **Notifications:** Custom toast notifications
- **Design System:** Fully HSL-based color variables
- **Build Tool:** Vite 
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

---

## Usage

* Register as a **student** to be able to login
* Log in as a **student** to submit tickets and track them.
* Log in as an **admin** to view all tickets, update statuses, and manage comments.
* Use the dashboard filters to quickly view tickets by status.
* Add comments to tickets to communicate updates or clarifications.

---

## Customization

* **Colors & Theme:** All colors are defined in HSL in `app.css` for easy customization.
* **Tailwind Extensions:** All extended colors, border radius, and animations are defined in `tailwind.config.js`.

---



## Contact

Developed by **\[DevMichael]**
Email: [devadedejimike@gmail.com](mailto:devadedejimike@gmail.com)
GitHub: [github.com/devadedejimike](https://github.com/devadedejimike)

