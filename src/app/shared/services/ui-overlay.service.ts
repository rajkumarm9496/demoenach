import { Injectable, signal } from '@angular/core';

/**
 * Coordinates the app-wide overlays that can be triggered from the header on
 * every page: Service request and Change password. Both overlay components
 * live once at the app root and simply read these signals, so any
 * page/component can open them via this service.
 */
@Injectable({ providedIn: 'root' })
export class UiOverlayService {
  readonly serviceRequestOpen = signal(false);
  readonly changePasswordOpen = signal(false);

  openServiceRequest(): void {
    this.serviceRequestOpen.set(true);
  }
  closeServiceRequest(): void {
    this.serviceRequestOpen.set(false);
  }

  openChangePassword(): void {
    this.changePasswordOpen.set(true);
  }
  closeChangePassword(): void {
    this.changePasswordOpen.set(false);
  }
}
