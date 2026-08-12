import { html, LitElement } from 'lit';
import { api, ApiError } from '../services/api';
import { authStyles } from './shared-styles';

export class AuthForgotPassword extends LitElement {
  static styles = authStyles;
  static properties = {
    error: { state: true },
    loading: { state: true },
    message: { state: true },
    resetUrl: { state: true },
  };

  private error = '';
  private loading = false;
  private message = '';
  private resetUrl = '';

  render() {
    return html`
      <main class="shell">
        <section class="brand" aria-label="Password help intro">
          <div class="mark">DA</div>
          <h1>Reset access safely.</h1>
          <p class="lede">Drupal creates a short-lived reset token, emails the reset URL, and keeps the response generic to avoid account discovery.</p>
        </section>
        <section class="panel" aria-label="Forgot password form">
          <form @submit=${this.submit}>
            <label>Email <input name="email" type="email" autocomplete="email" required /></label>
            ${this.message ? html`<p class="message">${this.message}</p>` : null}
            ${this.resetUrl ? html`<p class="message">Local reset link: <a href=${this.resetUrl}>choose a new password</a></p>` : null}
            ${this.error ? html`<p class="message error">${this.error}</p>` : null}
            <button ?disabled=${this.loading}>${this.loading ? 'Sending...' : 'Send reset link'}</button>
            <p class="meta"><a href="login.html">Back to sign in</a></p>
          </form>
        </section>
      </main>
    `;
  }

  private async submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);

    this.loading = true;
    this.error = '';
    this.message = '';
    this.resetUrl = '';
    try {
      const response = await api.forgotPassword(String(data.get('email') ?? ''));
      this.message = response.message;
      this.resetUrl = response.resetUrl ?? '';
    }
    catch (error) {
      this.error = error instanceof ApiError ? error.message : 'Could not start password reset.';
    }
    finally {
      this.loading = false;
    }
  }
}

customElements.define('auth-forgot-password', AuthForgotPassword);
