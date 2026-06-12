import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Login } from './login';

describe('Login', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login]
    }).compileComponents();
  });

  it('should block invalid submit with validation messages', () => {
    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();

    const form = (fixture.nativeElement as HTMLElement).querySelector('form');
    form?.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Email is required.');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Password is required.');
  });

  it('should show frontend-only success after valid submit', fakeAsync(() => {
    const fixture = TestBed.createComponent(Login);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const email = compiled.querySelector('input[type="email"]') as HTMLInputElement;
    const password = compiled.querySelector('input[type="password"]') as HTMLInputElement;
    email.value = 'ari@syd-erp.local';
    email.dispatchEvent(new Event('input'));
    password.value = 'password';
    password.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    compiled.querySelector('form')?.dispatchEvent(new Event('submit'));
    tick(450);
    fixture.detectChanges();

    expect(compiled.textContent).toContain('Backend authentication is not connected yet.');
  }));
});
