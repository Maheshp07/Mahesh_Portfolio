import { Component, input } from '@angular/core';
import { SkillCategory } from '../../models/portfolio.model';

@Component({
  selector: 'app-skills',
  template: `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Capabilities</span>
          <h2 class="section-title">Technical Skills &amp; Strengths</h2>
          <p class="section-subtitle">
            Core technologies, backend patterns, database tuning expertise, and engineering tools from day-to-day enterprise work.
          </p>
        </div>

        <div class="skills-grid">
          @for (group of categories(); track group.name) {
            <div class="skill-card card">
              <div class="skill-header">
                <span class="skill-icon" aria-hidden="true">
                  @switch (group.icon) {
                    @case ('code') {
                      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </svg>
                    }
                    @case ('layers') {
                      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                      </svg>
                    }
                    @case ('server') {
                      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                        <line x1="6" y1="6" x2="6.01" y2="6"></line>
                        <line x1="6" y1="18" x2="6.01" y2="18"></line>
                      </svg>
                    }
                    @case ('database') {
                      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
                        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
                      </svg>
                    }
                    @case ('wrench') {
                      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                      </svg>
                    }
                    @default {
                      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      </svg>
                    }
                  }
                </span>
                <h3 class="skill-title">{{ group.name }}</h3>
              </div>

              <div class="skill-chips">
                @for (item of group.items; track item) {
                  <span class="tag">{{ item }}</span>
                }
              </div>
            </div>
          }
        </div>

        <div class="strengths-card card">
          <h3 class="strengths-title">Key Strengths</h3>
          <div class="strengths-grid">
            @for (strength of strengths(); track strength) {
              <div class="strength-item">
                <svg class="icon check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>{{ strength }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
      margin-bottom: 24px;
    }

    .skill-card {
      padding: 22px;
    }

    .skill-card:hover {
      border-color: var(--accent-border);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .skill-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }

    .skill-icon {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: var(--accent-soft);
      color: var(--accent);
      border: 1px solid var(--accent-border);
      flex-shrink: 0;
    }

    .skill-title {
      margin: 0;
      font-size: 1rem;
      font-weight: 700;
      color: var(--text);
    }

    .skill-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }

    .strengths-card {
      padding: 24px 26px;
      background:
        linear-gradient(120deg, var(--accent-soft), transparent 55%),
        var(--bg-elevated);
      border-color: var(--accent-border);
    }

    .strengths-title {
      margin: 0 0 16px;
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--text);
    }

    .strengths-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px 20px;
    }

    .strength-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 0.92rem;
      color: var(--text-secondary);
      line-height: 1.45;
    }

    .check-icon {
      color: var(--success);
      margin-top: 2px;
    }

    @media (max-width: 960px) {
      .skills-grid,
      .strengths-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 600px) {
      .skills-grid,
      .strengths-grid {
        grid-template-columns: 1fr;
      }
    }
  `
})
export class SkillsComponent {
  readonly categories = input.required<SkillCategory[]>();
  readonly strengths = input.required<string[]>();
}
