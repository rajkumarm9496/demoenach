import { Injectable, signal } from '@angular/core';

/**
 * Local, hardcoded credential check for the current login flow. There's no
 * backend yet — this is a placeholder gate so routes behave like a real
 * authenticated app while the API layer is worked out separately. The only
 * thing that should need to change when the API arrives is the body of
 * `login()`; callers (LoginComponent, the route guard) don't need to change.
 */
const SESSION_KEY = 'vanghee_authenticated';
const VALID_MOBILE = '9791868666';
const VALID_PASSWORD = 'Raj@1234';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isLoggedIn = signal<boolean>(sessionStorage.getItem(SESSION_KEY) === '1');

  /** Returns true and marks the session authenticated on a credential match; never logs the password. */
  login(mobile: string, password: string): boolean {
    const isValid = mobile.trim() === VALID_MOBILE && password === VALID_PASSWORD;
    if (isValid) {
      this.isLoggedIn.set(true);
      sessionStorage.setItem(SESSION_KEY, '1');
    }
    return isValid;
  }

  logout(): void {
    this.isLoggedIn.set(false);
    sessionStorage.removeItem(SESSION_KEY);
  }
}
