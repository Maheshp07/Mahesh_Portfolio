import { Component, input } from '@angular/core';
import { ExperienceItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-experience',
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Career</span>
          <h2 class="section-title">Professional Experience</h2>
          <p class="section-subtitle">
            Building, optimizing, and modernizing enterprise .NET and Angular applications in production environments.
          </p>
        </div>

        <div class="timeline">
          @for (item of experience(); track item.company + item.period) {
            <article class="timeline-item">
              <div class="timeline-marker" aria-hidden="true"></div>
              <div class="exp-card card">
                <div class="exp-top">
                  <div>
                    <h3 class="exp-role">{{ item.role }}</h3>
                    <p class="exp-company">{{ item.company }}</p>
                  </div>
                  <span class="period-badge">{{ item.period }}</span>
                </div>

                <div class="project-banner">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                  </svg>
                  <span><strong>Core Project:</strong> {{ item.projectTitle }}</span>
                </div>

                <ul class="resp-list">
                  @for (point of item.responsibilities; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>

                <div class="tech-row">
                  @for (tech of item.technologies; track tech) {
                    <span class="tag tag-accent">{{ tech }}</span>
                  }
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .timeline {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 24px;
      padding-left: 28px;
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 7px;
      top: 10px;
      bottom: 10px;
      width: 2px;
      background: var(--border-strong);
      border-radius: 99px;
    }

    .timeline-item {
      position: relative;
    }

    .timeline-marker {
      position: absolute;
      left: -28px;
      top: 26px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: var(--accent);
      border: 3px solid var(--bg);
      box-shadow: 0 0 0 2px var(--accent-border);
    }

    .exp-card {
      padding: 28px 30px;
    }

    .exp-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 18px;
    }

    .exp-role {
      margin: 0;
      font-size: 1.32rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .exp-company {
      margin: 4px 0 0;
      font-size: 1rem;
      font-weight: 600;
      color: var(--accent);
    }

    .period-badge {
      display: inline-flex;
      align-items: center;
      padding: 5px 12px;
      border-radius: 999px;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      font-weight: 600;
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      white-space: nowrap;
    }

    .project-banner {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--text);
      font-size: 0.92rem;
      margin-bottom: 20px;
    }

    .project-banner .icon {
      color: var(--accent);
    }

    .resp-list {
      margin: 0 0 22px;
      padding-left: 20px;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px 28px;
      color: var(--text-secondary);
      font-size: 0.93rem;
      line-height: 1.6;
    }

    .resp-list li::marker {
      color: var(--accent);
    }

    .tech-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
    }

    @media (max-width: 820px) {
      .resp-list {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 560px) {
      .timeline {
        padding-left: 0;
      }

      .timeline::before,
      .timeline-marker {
        display: none;
      }

      .exp-card {
        padding: 20px;
      }
    }
  `
})
export class ExperienceComponent {
  readonly experience = input.required<ExperienceItem[]>();
}
