# FOSSEE Workshop Booking - Frontend React Redesign

This repository showcases the Progressive React rewrite of the legacy Django FOSSEE Workshop Booking frontend. Utilizing Vite and Tailwind CSS v4, this redesign focuses heavily on performance, mobile accessibility, and cinematic data visualization.

---

## 1. Design Principles (Clarity, Hierarchy, and Mobile-First)
The UI heavily prioritizes **Clarity and Data Hierarchy**:
* **Visual Isolation:** Key actionable components (like the 'Next Workshop' in the hero, or pending proposals in the Instructor Dashboard) use elevated backdrop filtering (`backdrop-blur-xl`) and contrasting dark/light themes.
* **Component Level Semantics:** Content is logically segmented using HTML5 semantic containers (`<nav>`, `<header>`, `<main>`, `<section>`). 
* **Accessibility Base:** Interactive elements respect a minimum `44px` by `44px` hit target to ensure absolute usability on all touch devices, satisfying AAA mobile-first standards without compromising desktop scaling.

## 2. Responsiveness Strategy
* **Tailwind Default Breakpoints:** Followed a strict mobile-first pattern, defaulting base styling to narrow viewports and augmenting them using `md:` and `lg:` directives. 
* **Fluid Grids over Fixed Bounds:** Rather than explicitly hard-coding viewport layouts, CSS grid logic (e.g. `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) dictates layout flow for the Workshop Listings. 
* **Liquid Charts:** Integrated `ResponsiveContainer` from `recharts` to stretch charts fluidly across their parent wrappers (up to 100% width/height) eliminating horizontal overflow or cut-off labels on smart-phone limits. 

## 3. Toolchain & Format Trade-offs
* **Vite vs. Create-React-App:** Selected Vite as the build pipeline for its esbuild unbundled compilation, cutting down hot-module replacement and compilation overhead by almost 80%.
* **Tailwind v4 vs CSS-in-JS:** Transitioned immediately to Tailwind CSS v4's CSS-only API. It massively reduces dependency debt by dropping Node.js plugins, yielding faster startup times and direct `@theme` integration. 
* **SVG Map vs Leaflet/Mapbox:** Elected to use a highly optimized, stylized abstract SVG for the "India Map" statistics module. Loading an entire mapping library (like react-leaflet + topographical JSON) would unnecessarily bloat the payload given that we only needed to show aggregate regional hotspots. The abstract SVG loads instantly and is completely accessible via ARIA fallbacks.

## 4. Most Challenging Obstacle
**Migrating Legacy Statistics to Real-Time State.**
The most difficult transition was restructuring how the initial Django templates dumped complex aggregations directly into Django template tags vs. an asynchronous React state. Designing the `Charts.jsx` and `IndiaMap.jsx` to respond elegantly to missing data while mapping visual tooltips (instead of just printing rows iteratively) required converting standard model attributes into a deeply interactive client-side dictionary structure. This forced implementing Screen Reader (`sr-only`) backup tables to ensure complex data didn't become invisible to non-visual users relying on screen readers.

---

## 5. Visual Showcase
*Check out the live demo of the frontend redesign here:* **[Live Demo Hosted on Vercel](#)**

### Before and After
*Legacy Dashboard vs. the entirely fluid, modernized React Architecture.*

| Before (Django Template) | After (React + Tailwind v4) |
| :---: | :---: |
| ![Before UI](./public/screenshots/before.png) | ![After UI](./public/screenshots/after.png) |

---

## 6. Setup Instructions

The application utilizes a decoupled architecture. You must run both the Django backend and the React frontend simultaneously.

### Part 1: Django Backend
1. Ensure your Python environment is active (e.g. `venv`).
2. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run migrations to initialize the local `db.sqlite3` database:
   ```bash
   python manage.py makemigrations
   python manage.py makemigrations cms
   python manage.py migrate
   ```
4. Start the backend Django server (runs on `http://127.0.0.1:8000/` by default):
   ```bash
   python manage.py runserver 0.0.0.0:8000
   ```

### Part 2: React Frontend (Vite)
1. Open a new terminal instance and step into the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Set the Environment Variable connecting React to Django (Standard deployment practice). Create a `.env` file in the `frontend` root:
   ```env
   VITE_API_URL=http://127.0.0.1:8000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
*(The React app will instantly boot up, typically on `http://localhost:5173/`)*
