import { html, LitElement } from 'lit';
import { api, ApiError, saveSession } from '../services/api';
import { authStyles } from './shared-styles';

export class AuthRegister extends LitElement {
  static styles = authStyles;
  static properties = {
    error: { state: true },
    loading: { state: true },
  };

  private error = '';
  private loading = false;

  render() {
    return html`
      <main class="shell">
        <section class="brand" aria-label="Product intro">
          <div class="mark">DA</div>
          <h1>Create your Drupal account.</h1>
          <p class="lede">Register against the Drupal 11 backend, receive a signed JWT session, and continue into the protected dashboard.</p>
        </section>
        <section class="panel" aria-label="Registration form">
          <form @submit=${this.submit}>
            <label>Full name <input name="name" autocomplete="name" /></label>
            <label>Email <input name="email" type="email" autocomplete="email" required /></label>
            <label>Password <input name="password" type="password" minlength="12" autocomplete="new-password" required /></label>
            ${this.error ? html`<p class="message error">${this.error}</p>` : null}
            <button ?disabled=${this.loading}>${this.loading ? 'Creating account...' : 'Register'}</button>
            <p class="meta">Already registered? <a href="login.html">Sign in</a></p>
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
    try {
      const session = await api.register({
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        password: String(data.get('password') ?? ''),
      });
      saveSession(session);
      window.location.assign('dashboard.html');
    }
    catch (error) {
      this.error = error instanceof ApiError ? error.message : 'Registration failed.';
    }
    finally {
      this.loading = false;
    }
  }
}

customElements.define('auth-register', AuthRegister);
