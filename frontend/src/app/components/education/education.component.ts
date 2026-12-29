import { Component, input } from '@angular/core';
import { CertificationItem, EducationItem } from '../../models/portfolio.model';

@Component({
  selector: 'app-education',
  template: `
    <section id="education" class="section alt-surface">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Academic &amp; Learning</span>
          <h2 class="section-title">Education &amp; Certifications</h2>
          <p class="section-subtitle">
            Academic foundation in computer applications complemented by continuous technical and professional training.
          </p>
        </div>

        <div class="edu-layout">
          <div class="edu-col">
            <h3 class="col-heading">Education</h3>
            @for (edu of education(); track edu.institution + edu.year) {
              <article class="edu-card card">
                <div class="edu-icon" aria-hidden="true">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                  </svg>
                </div>
                <div class="edu-body">
                  <div class="edu-top">
                    <h4 class="edu-degree">{{ edu.degree }}</h4>
                    <span class="year-pill">{{ edu.year }}</span>
                  </div>
                  <p class="edu-school">{{ edu.institution }}</p>
                  <p class="edu-location">{{ edu.location }}</p>
                  <div class="score-badge">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <circle cx="12" cy="8" r="7"></circle>
                      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                    </svg>
                    <span>{{ edu.score }}</span>
                  </div>
                </div>
              </article>
            }
          </div>

          <div class="cert-col">
            <h3 class="col-heading">Certifications &amp; Training</h3>
            <div class="cert-list">
              @for (cert of certifications(); track cert.title) {
                <article class="cert-card card">
                  <div class="cert-body">
                    <h4 class="cert-title">{{ cert.title }}</h4>
                    <p class="cert-issuer">{{ cert.issuer }}</p>
                  </div>
                  <span class="tag tag-accent">{{ cert.type }}</span>
                </article>
              }
            </div>
          </div>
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

    .edu-layout {
      display: grid;
      grid-template-columns: 1fr 1.15fr;
      gap: 28px;
      align-items: start;
    }

    .col-heading {
      margin: 0 0 14px;
      font-size: 0.92rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-muted);
    }

    .edu-card {
      display: flex;
      gap: 18px;
      padding: 26px;
    }

    .edu-icon {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: var(--accent-soft);
      color: var(--accent);
      border: 1px solid var(--accent-border);
      flex-shrink: 0;
    }

    .edu-icon .icon {
      width: 24px;
      height: 24px;
    }

    .edu-body {
      flex: 1;
      min-width: 0;
    }

    .edu-top {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .edu-degree {
      margin: 0;
      font-size: 1.16rem;
      font-weight: 700;
      color: var(--text);
      line-height: 1.3;
    }

    .year-pill {
      padding: 3px 10px;
      border-radius: 999px;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      font-weight: 600;
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      color: var(--text-secondary);
    }

    .edu-school {
      margin: 6px 0 2px;
      font-weight: 600;
      color: var(--accent);
      font-size: 0.98rem;
    }

    .edu-location {
      margin: 0 0 14px;
      color: var(--text-muted);
      font-size: 0.88rem;
    }

    .score-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 8px;
      background: var(--success-soft);
      color: var(--success);
      font-size: 0.86rem;
      font-weight: 700;
    }

    .cert-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .cert-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 18px 20px;
    }

    .cert-card:hover {
      border-color: var(--accent-border);
      transform: translateY(-1px);
      box-shadow: var(--shadow-md);
    }

    .cert-title {
      margin: 0;
      font-size: 0.98rem;
      font-weight: 700;
      color: var(--text);
    }

    .cert-issuer {
      margin: 3px 0 0;
      font-size: 0.86rem;
      color: var(--text-secondary);
    }

    @media (max-width: 860px) {
      .edu-layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 520px) {
      .edu-card {
        flex-direction: column;
      }

      .cert-card {
        align-items: flex-start;
        flex-direction: column;
      }
    }
  `
})
export class EducationComponent {
  readonly education = input.required<EducationItem[]>();
  readonly certifications = input.required<CertificationItem[]>();
}
