import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  template: `
    <header class="navbar">
      <div class="container nav-inner">
        <a href="#top" class="brand" aria-label="Mahesh Patil Home">
          <span class="brand-badge">MP</span>
          <span class="brand-text">{{ name() }}</span>
        </a>

        <nav class="nav-links" [class.open]="mobileOpen()" aria-label="Primary navigation">
          @for (item of navItems; track item.href) {
            <a [href]="item.href" class="nav-link" (click)="mobileOpen.set(false)">{{ item.label }}</a>
          }
          <button type="button" class="btn btn-primary nav-cta" (click)="printResume(); mobileOpen.set(false)">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 9V2h12v7"></path>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            <span>Resume</span>
          </button>
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="icon-btn"
            [attr.aria-label]="isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
            (click)="toggleTheme.emit()"
          >
            @if (isDark()) {
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
              </svg>
            } @else {
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            }
          </button>

          <button
            type="button"
            class="icon-btn menu-btn"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
            (click)="mobileOpen.set(!mobileOpen())"
          >
            @if (mobileOpen()) {
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12"></path>
              </svg>
            } @else {
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <path d="M3 12h18M3 6h18M3 18h18"></path>
              </svg>
            }
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .navbar {
      position: sticky;
      top: 0;
      z-index: 50;
      background: var(--bg-nav);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 68px;
      gap: 20px;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .brand-badge {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, var(--accent), #0ea5e9);
      color: #ffffff;
      font-size: 0.82rem;
      font-weight: 800;
      letter-spacing: 0.02em;
    }

    .brand-text {
      font-size: 0.98rem;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-left: auto;
    }

    .nav-link {
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-secondary);
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .nav-link:hover {
      background: var(--bg-subtle);
      color: var(--text);
    }

    .nav-cta {
      padding: 8px 14px;
      margin-left: 8px;
      font-size: 0.86rem;
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .icon-btn {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg-elevated);
      color: var(--text-secondary);
      cursor: pointer;
      transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
    }

    .icon-btn:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .menu-btn {
      display: none;
    }

    @media (max-width: 860px) {
      .nav-links {
        display: none;
        position: absolute;
        top: 68px;
        left: 0;
        right: 0;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        padding: 14px 16px 20px;
        background: var(--bg-elevated);
        border-bottom: 1px solid var(--border);
        box-shadow: var(--shadow-md);
      }

      .nav-links.open {
        display: flex;
      }

      .nav-link {
        padding: 10px 12px;
      }

      .nav-cta {
        margin-left: 0;
        margin-top: 8px;
      }

      .menu-btn {
        display: grid;
      }
    }
  `
})
export class NavbarComponent {
  readonly name = input.required<string>();
  readonly isDark = input.required<boolean>();
  readonly toggleTheme = output<void>();
  readonly mobileOpen = signal(false);

  readonly navItems = [
    { label: 'Career', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  printResume(): void {
    window.print();
  }
}
