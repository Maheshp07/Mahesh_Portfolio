import { Component, OnInit, effect, inject, signal } from '@angular/core';
import { PortfolioData } from './models/portfolio.model';
import { PortfolioService } from './services/portfolio.service';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    HeroComponent,
    ExperienceComponent,
    ProjectsComponent,
    SkillsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    @if (portfolio(); as data) {
      <app-navbar
        [name]="data.profile.name"
        [isDark]="isDark()"
        (toggleTheme)="toggleTheme()"
      />
      <main>
        <app-hero [profile]="data.profile" [highlights]="data.highlights" />
        <hr class="divider" />
        <app-experience [experience]="data.experience" />
        <app-projects [projects]="data.projects" />
        <app-skills [categories]="data.skillCategories" [strengths]="data.keyStrengths" />
        <app-education [education]="data.education" [certifications]="data.certifications" />
        <app-contact [profile]="data.profile" />
      </main>
      <app-footer [name]="data.profile.name" />
    } @else if (loading()) {
      <div class="state-screen">
        <div class="spinner" aria-hidden="true"></div>
        <p>Loading portfolio from ASP.NET Core API...</p>
      </div>
    } @else {
      <div class="state-screen">
        <div class="error-box card">
          <h1>Unable to connect to Portfolio API</h1>
          <p>{{ errorMessage() }}</p>
          <p class="hint">
            Make sure the backend is running on <code>http://localhost:5000</code> using
            <code>dotnet run --project backend/Portfolio.Api</code>.
          </p>
          <button type="button" class="btn btn-primary" (click)="loadPortfolio()">Retry</button>
        </div>
      </div>
    }
  `,
  styles: `
    .state-screen {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 24px;
      text-align: center;
      color: var(--text-secondary);
    }

    .spinner {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 3px solid var(--border-strong);
      border-top-color: var(--accent);
      animation: spin 0.8s linear infinite;
    }

    .error-box {
      max-width: 480px;
      padding: 32px;
    }

    .error-box h1 {
      margin: 0 0 10px;
      font-size: 1.35rem;
      color: var(--text);
    }

    .hint {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-bottom: 20px;
    }

    .hint code {
      font-family: var(--font-mono);
      background: var(--bg-subtle);
      padding: 2px 6px;
      border-radius: 5px;
      color: var(--text);
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `
})
export class AppComponent implements OnInit {
  private readonly portfolioService = inject(PortfolioService);

  readonly portfolio = signal<PortfolioData | null>(null);
  readonly loading = signal(true);
  readonly errorMessage = signal('');
  readonly isDark = signal(this.readInitialTheme());

  constructor() {
    effect(() => {
      const dark = this.isDark();
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      try {
        localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
  }

  ngOnInit(): void {
    this.loadPortfolio();
  }

  toggleTheme(): void {
    this.isDark.update(v => !v);
  }

  loadPortfolio(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.portfolioService.getPortfolio().subscribe({
      next: data => {
        this.portfolio.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Could not load data from /api/portfolio.');
      }
    });
  }

  private readInitialTheme(): boolean {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // Ignore storage errors
    }
    return false;
  }
}
