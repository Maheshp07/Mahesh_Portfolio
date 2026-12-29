import { Component, computed, input, signal } from '@angular/core';
import { ProjectItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-projects',
  template: `
    <section id="projects" class="section alt-surface">
      <div class="container">
        <div class="section-header projects-header">
          <div>
            <span class="section-eyebrow">Projects &amp; Modules</span>
            <h2 class="section-title">Featured Engineering Work</h2>
            <p class="section-subtitle">
              Production systems and key engineering modules delivered at Clover Infotech across .NET Core, SQL Server, and Angular.
            </p>
          </div>

          <div class="filter-bar no-print" role="tablist" aria-label="Filter projects by category">
            @for (cat of categories(); track cat) {
              <button
                type="button"
                role="tab"
                class="filter-pill"
                [class.active]="selectedCategory() === cat"
                [attr.aria-selected]="selectedCategory() === cat"
                (click)="selectedCategory.set(cat)"
              >
                {{ cat }}
              </button>
            }
          </div>
        </div>

        <div class="projects-grid">
          @for (project of filteredProjects(); track project.id) {
            <article class="project-card card" [class.featured]="project.isFeatured && selectedCategory() === 'All'">
              <div class="project-meta">
                <span class="category-chip">{{ project.category }}</span>
                <span class="project-period">{{ project.period }}</span>
              </div>

              <h3 class="project-title">{{ project.title }}</h3>
              <p class="project-org">{{ project.role }} &middot; {{ project.organization }}</p>
              <p class="project-summary">{{ project.summary }}</p>

              <div class="impact-box">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                  <polyline points="16 7 22 7 22 13"></polyline>
                </svg>
                <span><strong>Impact:</strong> {{ project.impact }}</span>
              </div>

              <ul class="project-highlights">
                @for (h of project.highlights; track h) {
                  <li>{{ h }}</li>
                }
              </ul>

              <div class="project-tech">
                @for (tech of project.technologies; track tech) {
                  <span class="tag">{{ tech }}</span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .alt-surface {
      background: var(--bg-subtle);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .projects-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      flex-wrap: wrap;
    }

    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .filter-pill {
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: var(--bg-elevated);
      color: var(--text-secondary);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }

    .filter-pill:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .filter-pill.active {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }

    .project-card {
      display: flex;
      flex-direction: column;
      padding: 26px 28px;
    }

    .project-card:hover {
      border-color: var(--accent-border);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .project-card.featured {
      grid-column: 1 / -1;
      border-color: var(--accent-border);
      background:
        linear-gradient(135deg, var(--accent-soft), transparent 48%),
        var(--bg-elevated);
    }

    .project-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }

    .category-chip {
      font-family: var(--font-mono);
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--accent);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      padding: 3px 10px;
      border-radius: 6px;
    }

    .project-period {
      font-family: var(--font-mono);
      font-size: 0.76rem;
      color: var(--text-muted);
    }

    .project-title {
      margin: 0;
      font-size: 1.24rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .project-card.featured .project-title {
      font-size: 1.45rem;
    }

    .project-org {
      margin: 4px 0 12px;
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--text-muted);
    }

    .project-summary {
      margin: 0 0 16px;
      color: var(--text-secondary);
      font-size: 0.94rem;
      line-height: 1.65;
    }

    .impact-box {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 11px 14px;
      border-radius: var(--radius-sm);
      background: var(--success-soft);
      color: var(--text);
      font-size: 0.88rem;
      margin-bottom: 16px;
    }

    .impact-box .icon {
      color: var(--success);
      margin-top: 2px;
    }

    .project-highlights {
      margin: 0 0 20px;
      padding-left: 18px;
      color: var(--text-secondary);
      font-size: 0.9rem;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .project-highlights li::marker {
      color: var(--accent);
    }

    .project-tech {
      margin-top: auto;
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      padding-top: 14px;
      border-top: 1px solid var(--border);
    }

    @media (max-width: 820px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }

      .project-card.featured {
        grid-column: auto;
      }
    }

    @media (max-width: 560px) {
      .project-card {
        padding: 20px;
      }
    }
  `
})
export class ProjectsComponent {
  readonly projects = input.required<ProjectItem[]>();
  readonly selectedCategory = signal<string>('All');

  readonly categories = computed(() => {
    const unique = new Set(this.projects().map(p => p.category));
    return ['All', ...Array.from(unique)];
  });

  readonly filteredProjects = computed(() => {
    const current = this.selectedCategory();
    if (current === 'All') {
      return this.projects();
    }
    return this.projects().filter(p => p.category === current);
  });
}
