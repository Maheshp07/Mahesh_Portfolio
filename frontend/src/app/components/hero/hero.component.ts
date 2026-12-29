import { Component, input } from '@angular/core';
import { HighlightMetric, ProfileInfo } from '../../models/portfolio.model';

@Component({
  selector: 'app-hero',
  template: `
    <section id="top" class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-inner">
        <div class="hero-content">
          <div class="status-pill">
            <span class="pulse-dot" aria-hidden="true"></span>
            <span>{{ profile().experienceSpan }} &middot; {{ profile().location }}</span>
          </div>

          <h1 class="hero-title">
            Hi, I'm <span class="gradient-text">{{ profile().name }}</span>
          </h1>
          <p class="hero-role">{{ profile().role }}</p>

          <p class="hero-summary">{{ profile().summary }}</p>

          <div class="hero-actions no-print">
            <a href="#projects" class="btn btn-primary">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                <path d="M8 21h8M12 17v4"></path>
              </svg>
              <span>View Projects</span>
            </a>
            <a href="#contact" class="btn btn-secondary">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
              <span>Contact Me</span>
            </a>
          </div>

          <div class="quick-contacts">
            <a [href]="'mailto:' + profile().email" class="quick-chip">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
              <span>{{ profile().email }}</span>
            </a>
            <a [href]="'tel:' + profile().phone" class="quick-chip">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <span>{{ profile().phone }}</span>
            </a>
          </div>
        </div>

        <aside class="hero-card card" aria-label="Core stack snapshot">
          <div class="code-window-bar" aria-hidden="true">
            <span class="dot red"></span>
            <span class="dot amber"></span>
            <span class="dot green"></span>
            <span class="file-label">DeveloperProfile.cs</span>
          </div>
          <pre class="code-block"><code><span class="kw">public sealed class</span> <span class="type">Engineer</span>
&#123;
  <span class="kw">public string</span> Name =&gt; <span class="str">"{{ profile().name }}"</span>;
  <span class="kw">public string</span> Role =&gt; <span class="str">"{{ profile().role }}"</span>;
  <span class="kw">public string</span> City =&gt; <span class="str">"Pune"</span>;
  <span class="kw">public string[]</span> Stack =&gt; [
    <span class="str">"C#"</span>, <span class="str">".NET Core"</span>,
    <span class="str">"Web API"</span>, <span class="str">"SQL Server"</span>,
    <span class="str">"Angular 18+"</span>
  ];
&#125;</code></pre>
        </aside>
      </div>

      <div class="container metrics-grid">
        @for (metric of highlights(); track metric.label) {
          <div class="metric-card card">
            <span class="metric-value">{{ metric.value }}</span>
            <span class="metric-label">{{ metric.label }}</span>
            <span class="metric-detail">{{ metric.detail }}</span>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      overflow: hidden;
      padding: 64px 0 56px;
    }

    .hero-glow {
      position: absolute;
      inset: -120px auto auto 50%;
      width: 900px;
      height: 460px;
      transform: translateX(-50%);
      background: radial-gradient(ellipse at center, rgba(79, 70, 229, 0.14), rgba(14, 165, 233, 0.08) 45%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }

    .hero-inner {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 1.35fr 0.85fr;
      align-items: center;
      gap: 44px;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--accent);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      margin-bottom: 18px;
    }

    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--success);
      box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.22);
    }

    .hero-title {
      margin: 0;
      font-size: clamp(2.1rem, 4.5vw, 3.25rem);
      font-weight: 800;
      letter-spacing: -0.04em;
      line-height: 1.12;
      color: var(--text);
    }

    .gradient-text {
      background: linear-gradient(120deg, var(--accent), #0ea5e9);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .hero-role {
      margin: 10px 0 18px;
      font-size: clamp(1.15rem, 2vw, 1.4rem);
      font-weight: 600;
      color: var(--text-secondary);
      letter-spacing: -0.015em;
    }

    .hero-summary {
      margin: 0 0 28px;
      color: var(--text-secondary);
      font-size: 0.99rem;
      line-height: 1.72;
      max-width: 640px;
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 24px;
    }

    .quick-contacts {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .quick-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-secondary);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      transition: border-color 0.15s ease, color 0.15s ease;
    }

    .quick-chip:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .quick-chip .icon {
      width: 15px;
      height: 15px;
      color: var(--accent);
    }

    .hero-card {
      overflow: hidden;
      background: #0f172a;
      border-color: #1e293b;
      box-shadow: var(--shadow-lg);
    }

    .code-window-bar {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 12px 16px;
      background: #1e293b;
      border-bottom: 1px solid #334155;
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }

    .dot.red { background: #ef4444; }
    .dot.amber { background: #f59e0b; }
    .dot.green { background: #10b981; }

    .file-label {
      margin-left: 8px;
      font-family: var(--font-mono);
      font-size: 0.76rem;
      color: #94a3b8;
    }

    .code-block {
      margin: 0;
      padding: 20px 22px;
      overflow-x: auto;
      font-family: var(--font-mono);
      font-size: 0.84rem;
      line-height: 1.7;
      color: #e2e8f0;
    }

    .kw { color: #93c5fd; }
    .type { color: #34d399; }
    .str { color: #fcd34d; }

    .metrics-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-top: 44px;
    }

    .metric-card {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 20px 22px;
    }

    .metric-card:hover {
      border-color: var(--accent-border);
      transform: translateY(-2px);
      box-shadow: var(--shadow-md);
    }

    .metric-value {
      font-size: 1.75rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      color: var(--accent);
      line-height: 1.15;
    }

    .metric-label {
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--text);
    }

    .metric-detail {
      font-size: 0.8rem;
      color: var(--text-muted);
      line-height: 1.4;
    }

    @media (max-width: 960px) {
      .hero-inner {
        grid-template-columns: 1fr;
        gap: 32px;
      }

      .metrics-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 520px) {
      .hero {
        padding: 40px 0 36px;
      }

      .metrics-grid {
        grid-template-columns: 1fr;
      }
    }
  `
})
export class HeroComponent {
  readonly profile = input.required<ProfileInfo>();
  readonly highlights = input.required<HighlightMetric[]>();
}
