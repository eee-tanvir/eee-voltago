# Voltago Industries - EEE Landing Page

A professional, responsive landing page for an Electrical & Electronics Engineering (EEE) industrial products company. Built with **pure HTML, CSS, and Vanilla JavaScript** — no frameworks, no backend.

## Live Demo

> Deploy this as a static site on [GitHub Pages](https://pages.github.com/).

## Features

### Landing Page (`index.html`)
- Sticky responsive navbar with hamburger menu
- Hero section with animated background
- About section with animated stat counters
- Product catalog with category filters and search
- Product detail modal
- Services section (Sales, Installation, Maintenance)
- Why Choose Us feature grid
- Testimonials carousel
- Contact form with localStorage persistence
- Fully responsive across all devices

### Admin Panel (`admin.html`)
- Secure login (hardcoded: `admin` / `admin123`)
- Dashboard with live stats
- Add / Edit / Delete products
- View and manage customer inquiries
- All data stored in browser `localStorage`
- Products added here auto-appear on the landing page

## Project Structure

```
├── index.html          # Landing page
├── admin.html          # Admin panel
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   ├── script.js       # Landing page logic
│   └── admin.js        # Admin panel logic
├── assets/             # Images & icons
└── README.md
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/voltago-eee.git
   ```
2. Open `index.html` in your browser — no server needed.
3. Go to `admin.html` and log in to manage products.

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox, Animations)
- Vanilla JavaScript (ES5+)
- [Font Awesome 6](https://fontawesome.com/) via CDN
- [Google Fonts](https://fonts.google.com/) (Inter + Space Grotesk)

## GitHub Pages Deployment

1. Push this repo to GitHub.
2. Go to **Settings > Pages**.
3. Select the branch (usually `main`) and root (`/`).
4. Your site will be live at `https://yourusername.github.io/repo-name/`.

## License

MIT — free to use and modify.
