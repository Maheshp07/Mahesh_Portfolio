# Mahesh Patil — Portfolio Website (ASP.NET Core + Angular)

A clean, responsive personal portfolio website built with **C# / ASP.NET Core Web API** on the backend and **Angular 19** (standalone components + signals + reactive forms) on the frontend.

## Project Structure

```text
Portfolio/
├── backend/
│   └── Portfolio.Api/        # ASP.NET Core Web API (net10.0)
│       ├── Controllers/      # /api/portfolio endpoints
│       ├── Data/             # Resume data (Mahesh Patil)
│       ├── Models/           # DTOs & contact validation models
│       ├── Services/         # Portfolio data + inquiry persistence
│       └── Program.cs        # CORS, rate limiting, static SPA serving
└── frontend/                 # Angular 19 frontend
    ├── proxy.conf.json       # Proxies /api to http://localhost:5000 in dev
    └── src/app/
        ├── components/       # Navbar, Hero, Experience, Projects, Skills, Education, Contact, Footer
        ├── models/           # TypeScript interfaces matching the C# API
        └── services/         # HttpClient service for /api/portfolio
```

## API Endpoints

- `GET /api/health` — API health check
- `GET /api/portfolio` — Complete portfolio payload
- `GET /api/portfolio/profile` — Profile & contact details
- `GET /api/portfolio/experience` — Work history
- `GET /api/portfolio/projects?category=...` — Projects & engineering modules
- `GET /api/portfolio/skills` — Skill categories
- `GET /api/portfolio/education` — Education details
- `GET /api/portfolio/certifications` — Certifications & training
- `POST /api/portfolio/contact` — Validates, rate-limits, and saves contact messages to `backend/Portfolio.Api/App_Data/inquiries.json`

## How to Run Locally

### Option 1: Development mode (two terminals)

1. **Start the ASP.NET Core API** (`http://localhost:5000`):
   ```powershell
   dotnet run --project backend/Portfolio.Api
   ```

2. **Install & start the Angular app** (`http://localhost:4200`):
   ```powershell
   cd frontend
   npm install
   npm start
   ```
   Open `http://localhost:4200` in your browser. All `/api` calls are proxied to `http://localhost:5000`.

### Option 2: Single-server production mode

1. Build Angular:
   ```powershell
   cd frontend
   npm install
   npm run build
   ```
2. Run ASP.NET Core (serves both the Angular app and `/api/*` from `http://localhost:5000`):
   ```powershell
   dotnet run --project backend/Portfolio.Api
   ```

## Updating Resume Data

Edit `backend/Portfolio.Api/Data/ResumeData.cs` to update contact details, experience, projects, skills, education, or certifications.
