import { Component, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="container footer-inner">
        <p class="footer-copy">&copy; {{ year }} {{ name() }}. Built with <strong>ASP.NET Core Web API</strong> &amp; <strong>Angular</strong>.</p>
        <div class="footer-links">
          <a href="#top">Top</a>
          <a href="#experience">Career</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .footer {
      border-top: 1px solid var(--border);
      background: var(--bg-elevated);
      padding: 24px 0;
    }

    .footer-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .footer-copy {
      margin: 0;
      font-size: 0.86rem;
      color: var(--text-muted);
    }

    .footer-copy strong {
      color: var(--text-secondary);
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      font-size: 0.85rem;
      color: var(--text-secondary);
    }

    .footer-links a:hover {
      color: var(--accent);
    }
  `
})
export class FooterComponent {
  readonly name = input.required<string>();
  readonly year = new Date().getFullYear();
}
