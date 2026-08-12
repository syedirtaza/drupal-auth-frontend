import { html, LitElement } from 'lit';
import { api, ApiError, AuthUser, clearSession, getSession } from '../services/api';
import { authStyles } from './shared-styles';

export class AuthDashboard extends LitElement {
  static styles = authStyles;
  static properties = {
    error: { state: true },
    loading: { state: true },
    user: { state: true },
  };

  private error = '';
  private loading = true;
  private user: AuthUser | null = null;

  connectedCallback(): void {
    super.connectedCallback();
    void this.loadUser();
  }

  render() {
    return html`
      <main class="shell">
        <section class="brand" aria-label="Dashboard intro">
          <div class="mark">DA</div>
          <h1>Welcome dashboard.</h1>
          <p class="lede">This protected screen calls <strong>/api/user/me</strong> with the JWT bearer token issued by Drupal.</p>
        </section>
        <section class="panel" aria-label="Dashboard content">
          ${this.loading ? html`<p class="message">Loading your profile...</p>` : this.renderContent()}
        </section>
      </main>
    `;
  }

  private renderContent() {
    if (this.error) {
      return html`
        <div class="stack">
          <p class="message error">${this.error}</p>
          <a class="button-link" href="login.html">Sign in again</a>
        </div>
      `;
    }

    return html`
      <div class="stack">
        <h2>Welcome, ${this.user?.name ?? 'friend'}.</h2>
        <p class="lede">${this.user?.email}</p>
        <p class="meta">Roles: ${this.user?.roles.join(', ') || 'authenticated'}</p>
        <button class="secondary" @click=${this.signOut}>Sign out</button>
      </div>
    `;
  }

  private async loadUser(): Promise<void> {
    if (!getSession()) {
      window.location.replace('login.html');
      return;
    }

    try {
      const response = await api.me();
      this.user = response.user;
    }
    catch (error) {
      clearSession();
      this.error = error instanceof ApiError ? error.message : 'Could not load your dashboard.';
    }
    finally {
      this.loading = false;
    }
  }

  private signOut(): void {
    clearSession();
    window.location.assign('login.html');
  }
}

customElements.define('auth-dashboard', AuthDashboard);
