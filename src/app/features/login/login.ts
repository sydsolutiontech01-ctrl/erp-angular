import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly formBuilder = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    remember: [false]
  });

  protected showPassword = false;
  protected submitted = false;
  protected loading = false;
  protected successMessage = '';

  protected submit(): void {
    this.submitted = true;
    this.successMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    window.setTimeout(() => {
      this.auth.login();
      this.loading = false;
      this.successMessage = 'Login validated on the frontend. Backend authentication is not connected yet.';
      void this.router.navigateByUrl('/dashboard');
    }, 450);
  }

  protected hasError(controlName: 'email' | 'password', error: string): boolean {
    const control = this.loginForm.controls[controlName];
    return control.hasError(error) && (control.touched || this.submitted);
  }
}
