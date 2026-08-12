import { html, LitElement } from 'lit';
import { api, ApiError } from '../services/api';
import { authStyles } from './shared-styles';

export class AuthResetPassword extends LitElement {
  static styles = authStyles;
  static properties = {
    error: { state: true },
    loading: { state: true },
    message: { state: true },
  };

  private error = '';
  private loading = false;
  private message = '';

  render() {
    const params = new URLSearchParams(window.location.search);
    const uid = params.get('uid') ?? '';
    const token = params.get('token') ?? '';

    return html`
      <main class="shell">
        <section class="brand" aria-label="Reset password intro">
          <div class="mark">DA</div>
          <h1>Choose a new password.</h1>
          <p class="lede">The reset form submits the UID, reset token, and new password to Drupal, where the token is verified before the password is changed.</p>
        </section>
        <section class="panel" aria-label="Reset password form">
          <form @submit=${this.submit}>
            <label>User ID <input name="uid" inputmode="numeric" .value=${uid} required /></label>
            <label>Reset token <input name="token" .value=${token} required /></label>
            <label>New password <input name="password" type="password" minlength="12" autocomplete="new-password" required /></label>
            ${this.message ? html`<p class="message">${this.message}</p>` : null}
            ${this.error ? html`<p class="message error">${this.error}</p>` : null}
            <button ?disabled=${this.loading}>${this.loading ? 'Updating...' : 'Update password'}</button>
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
    try {
      const response = await api.resetPassword({
        uid: Number(data.get('uid')),
        token: String(data.get('token') ?? ''),
        password: String(data.get('password') ?? ''),
      });
      this.message = response.message;
      form.reset();
    }
    catch (error) {
      this.error = error instanceof ApiError ? error.message : 'Could not reset password.';
    }
    finally {
      this.loading = false;
    }
  }
}

customElements.define('auth-reset-password', AuthResetPassword);
