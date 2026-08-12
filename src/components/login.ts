import { html, LitElement } from 'lit';
import { api, ApiError, saveSession } from '../services/api';
import { authStyles } from './shared-styles';

export class AuthLogin extends LitElement {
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
          <h1>Sign in with JWT.</h1>
          <p class="lede">The frontend sends credentials to Drupal, stores the signed bearer token locally, and uses it for protected API calls.</p>
        </section>
        <section class="panel" aria-label="Login form">
          <form @submit=${this.submit}>
            <label>Email or username <input name="identifier" autocomplete="username" required /></label>
            <label>Password <input name="password" type="password" autocomplete="current-password" required /></label>
            ${this.error ? html`<p class="message error">${this.error}</p>` : null}
            <button ?disabled=${this.loading}>${this.loading ? 'Signing in...' : 'Sign in'}</button>
            <div class="row meta">
              <a href="forgot-password.html">Forgot password?</a>
              <a href="register.html">Create account</a>
            </div>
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
      const session = await api.login({
        identifier: String(data.get('identifier') ?? ''),
        password: String(data.get('password') ?? ''),
      });
      saveSession(session);
      window.location.assign('dashboard.html');
    }
    catch (error) {
      this.error = error instanceof ApiError ? error.message : 'Login failed.';
    }
    finally {
      this.loading = false;
    }
  }
}

customElements.define('auth-login', AuthLogin);
