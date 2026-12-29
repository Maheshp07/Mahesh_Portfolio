import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfileInfo } from '../../models/portfolio.model';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section id="contact" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Contact</span>
          <h2 class="section-title">Get In Touch</h2>
          <p class="section-subtitle">
            {{ profile().availabilityNote }}
          </p>
        </div>

        <div class="contact-layout">
          <div class="contact-cards">
            <div class="info-card card">
              <div class="info-icon" aria-hidden="true">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </div>
              <div class="info-body">
                <span class="info-label">Email</span>
                <a [href]="'mailto:' + profile().email" class="info-value">{{ profile().email }}</a>
              </div>
              <button
                type="button"
                class="copy-btn no-print"
                (click)="copyText(profile().email, 'email')"
                [attr.aria-label]="'Copy email address'"
              >
                {{ copiedField() === 'email' ? 'Copied' : 'Copy' }}
              </button>
            </div>

            <div class="info-card card">
              <div class="info-icon" aria-hidden="true">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div class="info-body">
                <span class="info-label">Phone</span>
                <a [href]="'tel:' + profile().phone" class="info-value">{{ profile().phone }}</a>
              </div>
              <button
                type="button"
                class="copy-btn no-print"
                (click)="copyText(profile().phone, 'phone')"
                [attr.aria-label]="'Copy phone number'"
              >
                {{ copiedField() === 'phone' ? 'Copied' : 'Copy' }}
              </button>
            </div>

            <div class="info-card card">
              <div class="info-icon" aria-hidden="true">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div class="info-body">
                <span class="info-label">Location</span>
                <span class="info-value">{{ profile().location }}</span>
              </div>
            </div>
          </div>

          <form class="contact-form card no-print" [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
            <h3 class="form-title">Send a Message</h3>
            <p class="form-desc">Messages are validated and saved directly via the ASP.NET Core Web API.</p>

            @if (submitSuccess()) {
              <div class="alert alert-success" role="status">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>{{ submitSuccess() }}</span>
              </div>
            }

            @if (submitError()) {
              <div class="alert alert-error" role="alert">
                <span>{{ submitError() }}</span>
              </div>
            }

            <div class="form-row">
              <div class="field">
                <label for="contact-name">Your Name</label>
                <input id="contact-name" type="text" formControlName="name" placeholder="Jane Doe" autocomplete="name" />
                @if (showError('name')) {
                  <span class="field-error">Please enter your name (at least 2 characters).</span>
                }
              </div>

              <div class="field">
                <label for="contact-email">Email Address</label>
                <input id="contact-email" type="email" formControlName="email" placeholder="you@company.com" autocomplete="email" />
                @if (showError('email')) {
                  <span class="field-error">Please enter a valid email address.</span>
                }
              </div>
            </div>

            <div class="field">
              <label for="contact-subject">Subject <span class="optional">(optional)</span></label>
              <input id="contact-subject" type="text" formControlName="subject" placeholder="Senior .NET Developer Role" />
            </div>

            <div class="field">
              <label for="contact-message">Message</label>
              <textarea id="contact-message" rows="4" formControlName="message" placeholder="Write your message here..."></textarea>
              @if (showError('message')) {
                <span class="field-error">Please enter a message (at least 10 characters).</span>
              }
            </div>

            <button type="submit" class="btn btn-primary submit-btn" [disabled]="submitting()">
              @if (submitting()) {
                <span>Sending...</span>
              } @else {
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
                <span>Send Message</span>
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: `
    .contact-layout {
      display: grid;
      grid-template-columns: 0.9fr 1.15fr;
      gap: 24px;
      align-items: start;
    }

    .contact-cards {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .info-card {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 18px 20px;
    }

    .info-icon {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border-radius: 10px;
      background: var(--accent-soft);
      color: var(--accent);
      border: 1px solid var(--accent-border);
      flex-shrink: 0;
    }

    .info-body {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1;
    }

    .info-label {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-muted);
    }

    .info-value {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--text);
      overflow-wrap: anywhere;
    }

    a.info-value:hover {
      color: var(--accent);
    }

    .copy-btn {
      padding: 5px 12px;
      border-radius: 8px;
      border: 1px solid var(--border-strong);
      background: var(--bg-subtle);
      color: var(--text-secondary);
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color 0.15s ease, color 0.15s ease;
    }

    .copy-btn:hover {
      border-color: var(--accent);
      color: var(--accent);
    }

    .contact-form {
      padding: 26px 28px;
    }

    .form-title {
      margin: 0;
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--text);
    }

    .form-desc {
      margin: 4px 0 20px;
      font-size: 0.88rem;
      color: var(--text-muted);
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-bottom: 14px;
    }

    label {
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text);
    }

    .optional {
      font-weight: 400;
      color: var(--text-muted);
    }

    input,
    textarea {
      width: 100%;
      padding: 10px 13px;
      border-radius: 9px;
      border: 1px solid var(--border-strong);
      background: var(--bg);
      color: var(--text);
      font-size: 0.92rem;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }

    input:focus,
    textarea:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-soft);
    }

    textarea {
      resize: vertical;
      min-height: 110px;
    }

    .field-error {
      font-size: 0.78rem;
      color: var(--danger);
    }

    .alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      border-radius: 9px;
      font-size: 0.88rem;
      font-weight: 500;
      margin-bottom: 16px;
    }

    .alert-success {
      background: var(--success-soft);
      color: var(--success);
      border: 1px solid rgba(16, 185, 129, 0.25);
    }

    .alert-error {
      background: var(--danger-soft);
      color: var(--danger);
      border: 1px solid rgba(239, 68, 68, 0.25);
    }

    .submit-btn {
      width: 100%;
      margin-top: 4px;
    }

    .submit-btn:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    @media (max-width: 860px) {
      .contact-layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 560px) {
      .form-row {
        grid-template-columns: 1fr;
      }

      .contact-form {
        padding: 20px;
      }
    }
  `
})
export class ContactComponent {
  readonly profile = input.required<ProfileInfo>();

  private readonly fb = inject(FormBuilder);
  private readonly portfolioService = inject(PortfolioService);

  readonly copiedField = signal<'email' | 'phone' | null>(null);
  readonly submitting = signal(false);
  readonly submitSuccess = signal<string | null>(null);
  readonly submitError = signal<string | null>(null);
  private readonly submittedOnce = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(160)]],
    subject: ['', [Validators.maxLength(120)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]]
  });

  showError(controlName: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submittedOnce());
  }

  copyText(value: string, field: 'email' | 'phone'): void {
    navigator.clipboard?.writeText(value).then(() => {
      this.copiedField.set(field);
      setTimeout(() => {
        if (this.copiedField() === field) {
          this.copiedField.set(null);
        }
      }, 1800);
    });
  }

  onSubmit(): void {
    this.submittedOnce.set(true);
    this.submitSuccess.set(null);
    this.submitError.set(null);

    if (this.form.invalid) {
      return;
    }

    this.submitting.set(true);
    const raw = this.form.getRawValue();

    this.portfolioService.submitContact({
      name: raw.name,
      email: raw.email,
      subject: raw.subject || undefined,
      message: raw.message
    }).subscribe({
      next: res => {
        this.submitting.set(false);
        this.submitSuccess.set(res.message);
        this.form.reset();
        this.submittedOnce.set(false);
      },
      error: err => {
        this.submitting.set(false);
        if (err?.status === 429) {
          this.submitError.set('Too many messages sent recently. Please wait a minute and try again.');
        } else {
          this.submitError.set('Could not reach the API server. Please make sure the ASP.NET Core backend is running or email directly.');
        }
      }
    });
  }
}
