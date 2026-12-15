import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChangePwdComponent } from './shared/components/change-pwd/change-pwd.component';
import { SupportCallbackComponent } from './shared/components/support-callback/support-callback.component';
import { ToastComponent } from './shared/components/toast/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ChangePwdComponent, SupportCallbackComponent, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Vanghee';
}
