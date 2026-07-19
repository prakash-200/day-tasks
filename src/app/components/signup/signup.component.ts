import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterLink, FormsModule, NgIf, NgFor],
  template: `
    <div class="auth-page animate-fade-in">
      <div class="auth-container">
        
        <!-- Left Illustration Sidebar -->
        <div class="illustration-side">
          <div class="logo-container">
            <span class="logo-icon">&lt;/&gt;</span>
            <span class="logo-text">beyond_syntax</span>
          </div>
          
          <div class="welcome-heading">
            <h2>Start your journey</h2>
            <h2 class="welcome-highlight">with beyond_syntax</h2>
            <p>Create your account and explore a world of endless possibilities.</p>
          </div>
          
          <!-- 3D Graphic Mockup in CSS -->
          <div class="visual-mockup">
            <div class="mockup-bg-glow"></div>
            <div class="mockup-base">
              <!-- Animated floating card 1 -->
              <div class="float-card profile-card">
                <div class="avatar-ring"></div>
                <div class="card-line short"></div>
                <div class="card-line medium"></div>
                <div class="card-btn">Sign Up</div>
              </div>
              
              <!-- Animated floating card 2 (purple profile icon) -->
              <div class="float-card small-user-card">
                <div class="small-avatar"></div>
              </div>
              
              <!-- Shield Card -->
              <div class="float-card shield-card">
                <div class="shield-icon">✓</div>
              </div>
              
              <!-- Stats Card -->
              <div class="float-card stats-card">
                <div class="bar bar-1"></div>
                <div class="bar bar-2"></div>
                <div class="bar bar-3"></div>
              </div>
              
              <div class="potted-plant">
                <div class="plant-pot"></div>
                <div class="leaf leaf-1"></div>
                <div class="leaf leaf-2"></div>
                <div class="leaf leaf-3"></div>
              </div>
            </div>
          </div>
          
          <!-- Features List -->
          <div class="features-list">
            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Secure</h3>
                <p>Your data is protected with top-notch security</p>
              </div>
            </div>
            
            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Fast</h3>
                <p>Quick and easy account creation</p>
              </div>
            </div>
            
            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Global</h3>
                <p>Join a community from around the world</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Right Form Sidebar -->
        <div class="form-side">
          <div class="form-container">
            <div class="form-header">
              <h1 class="form-title">
                Create <span class="text-gradient-purple">your account</span>
                <span class="sparkle">✨</span>
              </h1>
              <p class="form-subtitle">Join beyond_syntax and start exploring</p>
            </div>
            
            <!-- Alert Display -->
            <div class="alert-box error" *ngIf="errorMessage()">
              {{ errorMessage() }}
            </div>
            <div class="alert-box success" *ngIf="successMessage()">
              {{ successMessage() }}
            </div>
            
            <form (submit)="onSubmit($event)" class="auth-form">
              <!-- Name Input -->
              <div class="input-group">
                <span class="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <input 
                  type="text" 
                  name="fullName" 
                  [(ngModel)]="formData.fullName" 
                  placeholder="Full Name" 
                  required
                />
              </div>
              
              <!-- Email Input -->
              <div class="input-group">
                <span class="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input 
                  type="email" 
                  name="email" 
                  [(ngModel)]="formData.email" 
                  placeholder="Email Address" 
                  required
                />
              </div>
              
              <!-- Phone Input -->
              <div class="input-group">
                <span class="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </span>
                <input 
                  type="tel" 
                  name="phone" 
                  [(ngModel)]="formData.phone" 
                  placeholder="Phone Number (Optional)"
                />
              </div>
              
              <!-- Password Input -->
              <div class="input-group">
                <span class="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                </span>
                <input 
                  [type]="showPassword() ? 'text' : 'password'" 
                  name="password" 
                  [(ngModel)]="formData.password" 
                  placeholder="Create Password" 
                  required
                />
                <button type="button" class="password-toggle" (click)="togglePassword()">
                  <svg *ngIf="!showPassword()" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg *ngIf="showPassword()" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
              
              <!-- Confirm Password Input -->
              <div class="input-group">
                <span class="input-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                </span>
                <input 
                  [type]="showConfirmPassword() ? 'text' : 'password'" 
                  name="confirmPassword" 
                  [(ngModel)]="formData.confirmPassword" 
                  placeholder="Confirm Password" 
                  required
                />
                <button type="button" class="password-toggle" (click)="toggleConfirmPassword()">
                  <svg *ngIf="!showConfirmPassword()" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg *ngIf="showConfirmPassword()" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
              
              <!-- Terms Checkbox -->
              <div class="checkbox-row">
                <label class="checkbox-container">
                  <input type="checkbox" name="agree" [(ngModel)]="formData.agree" required />
                  <span class="checkmark"></span>
                  <span class="checkbox-text">
                    I agree to the <a href="#" class="inline-link" (click)="$event.preventDefault()">Terms of Service</a> and <a href="#" class="inline-link" (click)="$event.preventDefault()">Privacy Policy</a>
                  </span>
                </label>
              </div>
              
              <!-- Submit Button -->
              <button type="submit" class="submit-btn" [disabled]="loading()">
                <span *ngIf="!loading()">Create Account</span>
                <span *ngIf="loading()" class="btn-spinner"></span>
                <span class="btn-arrow" *ngIf="!loading()">→</span>
              </button>
            </form>
            
            <div class="separator">
              <span class="separator-line"></span>
              <span class="separator-text">or</span>
              <span class="separator-line"></span>
            </div>
            
            <!-- Google Signin Button -->
            <button type="button" class="google-btn" (click)="openGooglePopup()">
              <svg class="google-logo" width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            
            <p class="auth-footer">
              Already have an account? <a routerLink="/login" class="footer-link">Login</a>
            </p>
          </div>
        </div>
      </div>
      
      <!-- Simulated Google Login Popup Modal -->
      <div class="google-modal-overlay" *ngIf="showGoogleModal()">
        <div class="google-modal animate-scale-in">
          <div class="google-modal-header">
            <svg class="google-logo-large" width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <h2>Sign in with Google</h2>
            <p>to continue to <strong>beyond_syntax</strong></p>
          </div>
          
          <div class="google-modal-body" *ngIf="!googleSigningIn()">
            <p class="choose-account-title">Choose an account</p>
            
            <div class="google-account-list">
              <div class="google-account-item" (click)="selectGoogleAccount('Alex Mercer', 'alex.mercer@gmail.com')">
                <img class="google-avatar" src="https://api.dicebear.com/7.x/initials/svg?seed=Alex%20Mercer&backgroundColor=7c3aed" alt="Alex" />
                <div class="google-account-details">
                  <span class="google-name">Alex Mercer</span>
                  <span class="google-email">alex.mercer&#64;gmail.com</span>
                </div>
              </div>
              
              <div class="google-account-item" (click)="selectGoogleAccount('Sarah Jenkins', 'sarah.j@gmail.com')">
                <img class="google-avatar" src="https://api.dicebear.com/7.x/initials/svg?seed=Sarah%20Jenkins&backgroundColor=6366f1" alt="Sarah" />
                <div class="google-account-details">
                  <span class="google-name">Sarah Jenkins</span>
                  <span class="google-email">sarah.j&#64;gmail.com</span>
                </div>
              </div>
              
              <div class="google-account-item" (click)="selectGoogleAccount('Demo Student', 'demo.student@beyond.edu')">
                <img class="google-avatar" src="https://api.dicebear.com/7.x/initials/svg?seed=Demo%20Student&backgroundColor=10b981" alt="Demo" />
                <div class="google-account-details">
                  <span class="google-name">Demo Student</span>
                  <span class="google-email">demo.student&#64;beyond.edu</span>
                </div>
              </div>
            </div>
            
            <div class="google-modal-footer">
              <button class="google-cancel-btn" (click)="closeGooglePopup()">Cancel</button>
            </div>
          </div>
          
          <!-- Loading State Inside Google Modal -->
          <div class="google-loading-state" *ngIf="googleSigningIn()">
            <div class="google-spinner"></div>
            <p>Signing you in...</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Auth Page Wrapper */
    .auth-page {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #f0f2f5;
      padding: 1.5rem;
    }
    
    .auth-container {
      display: flex;
      width: 100%;
      max-width: 1000px;
      min-height: 650px;
      background: white;
      border-radius: 20px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.08);
      overflow: hidden;
    }
    
    /* Left Illustration Panel */
    .illustration-side {
      flex: 1;
      background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%);
      color: white;
      padding: 3rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
    }
    
    .illustration-side .logo-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      font-size: 1.25rem;
      z-index: 5;
    }
    
    .illustration-side .logo-icon {
      color: #eedffc;
    }
    
    .welcome-heading {
      margin-top: 1.5rem;
      z-index: 5;
    }
    
    .welcome-heading h2 {
      font-family: 'Outfit', sans-serif;
      font-size: 2.2rem;
      font-weight: 700;
      line-height: 1.1;
    }
    
    .welcome-highlight {
      color: #eedffc;
    }
    
    .welcome-heading p {
      color: rgba(255,255,255,0.8);
      font-size: 0.95rem;
      margin-top: 0.75rem;
      font-weight: 400;
    }
    
    /* Visual CSS Mockup */
    .visual-mockup {
      position: relative;
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 2rem 0;
      z-index: 5;
    }
    
    .mockup-bg-glow {
      position: absolute;
      width: 180px;
      height: 180px;
      background: radial-gradient(circle, rgba(238, 223, 252, 0.25) 0%, transparent 70%);
      filter: blur(10px);
    }
    
    .mockup-base {
      position: relative;
      width: 280px;
      height: 160px;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      backdrop-filter: blur(8px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      transform: rotateX(15deg) rotateY(-15deg);
      transform-style: preserve-3d;
    }
    
    .float-card {
      position: absolute;
      background: white;
      border-radius: 8px;
      box-shadow: 0 8px 16px rgba(0,0,0,0.1);
      animation: float 4s ease-in-out infinite;
    }
    
    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-8px) rotate(1deg); }
      100% { transform: translateY(0px) rotate(0deg); }
    }
    
    .profile-card {
      width: 110px;
      height: 110px;
      top: -30px;
      left: 30px;
      padding: 0.8rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      border: 1px solid rgba(124, 58, 237, 0.1);
    }
    
    .avatar-ring {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #7c3aed;
      border: 3px solid #eedffc;
    }
    
    .card-line {
      height: 5px;
      background: #e5e7eb;
      border-radius: 3px;
    }
    
    .card-line.short { width: 50px; }
    .card-line.medium { width: 70px; }
    
    .card-btn {
      font-size: 0.65rem;
      background: #7c3aed;
      color: white;
      padding: 3px 12px;
      border-radius: 10px;
      font-weight: 600;
    }
    
    .small-user-card {
      width: 44px;
      height: 44px;
      left: -20px;
      top: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #7c3aed;
      color: white;
      border-radius: 10px;
      animation-delay: 1s;
    }
    
    .small-avatar {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: white;
      position: relative;
    }
    
    .small-avatar::after {
      content: '';
      position: absolute;
      width: 10px;
      height: 10px;
      background: #eedffc;
      bottom: -6px;
      left: 5px;
      border-radius: 50%;
    }
    
    .shield-card {
      width: 44px;
      height: 44px;
      right: -15px;
      top: 20px;
      background: #34d399;
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1.2rem;
      animation-delay: 2s;
    }
    
    .stats-card {
      width: 70px;
      height: 48px;
      bottom: -20px;
      right: 30px;
      padding: 0.5rem;
      display: flex;
      align-items: flex-end;
      gap: 5px;
      animation-delay: 1.5s;
    }
    
    .bar {
      flex: 1;
      background: #e5e7eb;
      border-radius: 2px 2px 0 0;
    }
    
    .bar-1 { height: 40%; background: #c084fc; }
    .bar-2 { height: 75%; background: #7c3aed; }
    .bar-3 { height: 100%; background: #6366f1; }
    
    .potted-plant {
      position: absolute;
      bottom: 10px;
      left: 10px;
      width: 30px;
      height: 40px;
    }
    
    .plant-pot {
      position: absolute;
      bottom: 0;
      width: 16px;
      height: 16px;
      background: #eedffc;
      border-radius: 3px 3px 6px 6px;
      left: 7px;
    }
    
    .leaf {
      position: absolute;
      background: #34d399;
      border-radius: 50% 0;
    }
    
    .leaf-1 { width: 14px; height: 14px; bottom: 14px; left: 0; transform: rotate(-25deg); }
    .leaf-2 { width: 14px; height: 14px; bottom: 16px; left: 8px; transform: rotate(15deg); }
    .leaf-3 { width: 10px; height: 10px; bottom: 24px; left: 6px; transform: rotate(-10deg); }
    
    /* Features List */
    .features-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      z-index: 5;
    }
    
    .feature-item {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    
    .feature-icon {
      width: 34px;
      height: 34px;
      background: rgba(255,255,255,0.1);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #eedffc;
      flex-shrink: 0;
    }
    
    .feature-text h3 {
      font-size: 0.85rem;
      font-weight: 600;
      margin: 0;
    }
    
    .feature-text p {
      font-size: 0.75rem;
      color: rgba(255,255,255,0.7);
      margin: 0;
    }
    
    /* Right Form Side */
    .form-side {
      flex: 1.1;
      padding: 3rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .form-container {
      width: 100%;
      max-width: 420px;
    }
    
    .form-header {
      margin-bottom: 2rem;
    }
    
    .form-title {
      font-family: 'Outfit', sans-serif;
      font-size: 1.8rem;
      font-weight: 700;
      color: var(--light-text-primary);
      display: flex;
      align-items: center;
      gap: 0.3rem;
      flex-wrap: wrap;
    }
    
    .sparkle {
      font-size: 1.3rem;
    }
    
    .form-subtitle {
      color: var(--light-text-secondary);
      font-size: 0.9rem;
      margin-top: 0.25rem;
    }
    
    /* Alert Display */
    .alert-box {
      padding: 0.8rem 1rem;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 500;
      margin-bottom: 1.5rem;
      animation: fadeIn var(--transition-fast) forwards;
    }
    
    .alert-box.error {
      background: #fef2f2;
      color: #b91c1c;
      border: 1px solid #fee2e2;
    }
    
    .alert-box.success {
      background: #ecfdf5;
      color: #047857;
      border: 1px solid #d1fae5;
    }
    
    /* Form Elements */
    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .input-group {
      display: flex;
      align-items: center;
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      padding: 0 1rem;
      height: 48px;
      transition: var(--transition-fast);
      position: relative;
    }
    
    .input-group:focus-within {
      border-color: var(--primary-purple);
      box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
    }
    
    .input-icon {
      color: #9ca3af;
      margin-right: 0.75rem;
      display: flex;
      align-items: center;
    }
    
    .input-group input {
      border: none;
      width: 100%;
      height: 100%;
      color: var(--light-text-primary);
      font-size: 0.9rem;
    }
    
    .input-group input::placeholder {
      color: #9ca3af;
    }
    
    .password-toggle {
      border: none;
      background: transparent;
      color: #9ca3af;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
    }
    
    .password-toggle:hover {
      color: var(--light-text-primary);
    }
    
    .checkbox-row {
      margin-top: 0.25rem;
    }
    
    .checkbox-container {
      display: flex;
      align-items: center;
      position: relative;
      cursor: pointer;
      user-select: none;
    }
    
    .checkbox-container input {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;
    }
    
    .checkmark {
      position: relative;
      display: inline-block;
      height: 18px;
      width: 18px;
      background-color: white;
      border: 1.5px solid #d1d5db;
      border-radius: 4px;
      margin-right: 0.75rem;
      flex-shrink: 0;
      transition: var(--transition-fast);
    }
    
    .checkbox-container:hover input ~ .checkmark {
      border-color: var(--primary-purple);
    }
    
    .checkbox-container input:checked ~ .checkmark {
      background-color: var(--primary-purple);
      border-color: var(--primary-purple);
    }
    
    .checkmark:after {
      content: "";
      position: absolute;
      display: none;
    }
    
    .checkbox-container input:checked ~ .checkmark:after {
      display: block;
    }
    
    .checkbox-container .checkmark:after {
      left: 5px;
      top: 1.5px;
      width: 4px;
      height: 8px;
      border: solid white;
      border-width: 0 2px 2px 0;
      transform: rotate(45deg);
    }
    
    .checkbox-text {
      font-size: 0.8rem;
      color: var(--light-text-secondary);
      line-height: 1.3;
    }
    
    .inline-link {
      color: var(--primary-purple);
      font-weight: 500;
    }
    
    .inline-link:hover {
      text-decoration: underline;
    }
    
    /* Submit button */
    .submit-btn {
      width: 100%;
      height: 48px;
      background: linear-gradient(135deg, var(--primary-purple), var(--primary-indigo));
      color: white;
      font-weight: 600;
      border: none;
      border-radius: 10px;
      cursor: pointer;
      font-size: 0.95rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      box-shadow: 0 4px 14px rgba(124, 58, 237, 0.2);
      transition: var(--transition-fast);
      margin-top: 0.5rem;
    }
    
    .submit-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(124, 58, 237, 0.35);
    }
    
    .submit-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
    
    .btn-arrow {
      font-size: 1.1rem;
    }
    
    .btn-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    
    /* Divider Separator */
    .separator {
      display: flex;
      align-items: center;
      text-align: center;
      margin: 1.25rem 0;
    }
    
    .separator-line {
      flex: 1;
      height: 1px;
      background-color: #f3f4f6;
    }
    
    .separator-text {
      color: var(--light-text-muted);
      font-size: 0.8rem;
      padding: 0 0.75rem;
    }
    
    /* Google Button */
    .google-btn {
      width: 100%;
      height: 48px;
      background: white;
      color: var(--light-text-secondary);
      border: 1px solid #e5e7eb;
      border-radius: 10px;
      font-weight: 500;
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      cursor: pointer;
      transition: var(--transition-fast);
    }
    
    .google-btn:hover {
      background: #f9fafb;
      border-color: #d1d5db;
      color: var(--light-text-primary);
    }
    
    .google-logo {
      flex-shrink: 0;
    }
    
    .auth-footer {
      text-align: center;
      font-size: 0.85rem;
      color: var(--light-text-secondary);
      margin-top: 1.5rem;
    }
    
    .footer-link {
      color: var(--primary-purple);
      font-weight: 600;
    }
    
    .footer-link:hover {
      text-decoration: underline;
    }
    
    /* =========================================
       Google Mock Modal Styles
       ========================================= */
    .google-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      z-index: 1000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    
    .google-modal {
      width: 100%;
      max-width: 440px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 12px 30px rgba(0,0,0,0.15);
      padding: 2.5rem;
      font-family: 'Roboto', 'Open Sans', 'Inter', sans-serif;
    }
    
    .google-modal-header {
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .google-logo-large {
      margin-bottom: 0.75rem;
    }
    
    .google-modal-header h2 {
      font-size: 1.4rem;
      font-weight: 500;
      color: #202124;
      margin: 0;
    }
    
    .google-modal-header p {
      font-size: 0.9rem;
      color: #5f6368;
      margin-top: 0.25rem;
    }
    
    .choose-account-title {
      font-size: 0.95rem;
      color: #202124;
      font-weight: 500;
      margin-bottom: 0.75rem;
      border-bottom: 1px solid #f1f3f4;
      padding-bottom: 0.5rem;
    }
    
    .google-account-list {
      display: flex;
      flex-direction: column;
    }
    
    .google-account-item {
      display: flex;
      align-items: center;
      padding: 0.75rem 0.5rem;
      border-bottom: 1px solid #f1f3f4;
      cursor: pointer;
      transition: background 0.15s;
    }
    
    .google-account-item:hover {
      background: #f8f9fa;
    }
    
    .google-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      margin-right: 0.75rem;
    }
    
    .google-account-details {
      display: flex;
      flex-direction: column;
    }
    
    .google-name {
      font-size: 0.85rem;
      font-weight: 500;
      color: #3c4043;
    }
    
    .google-email {
      font-size: 0.75rem;
      color: #5f6368;
    }
    
    .google-modal-footer {
      display: flex;
      justify-content: flex-end;
      margin-top: 2rem;
    }
    
    .google-cancel-btn {
      border: 1px solid #dadce0;
      background: white;
      color: #1a73e8;
      border-radius: 4px;
      font-weight: 500;
      font-size: 0.85rem;
      padding: 0.5rem 1.25rem;
      cursor: pointer;
      transition: background 0.15s;
    }
    
    .google-cancel-btn:hover {
      background: #f8f9fa;
      border-color: #d2e3fc;
    }
    
    /* Google Loading State */
    .google-loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 0 1rem;
    }
    
    .google-spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #f3f3f3;
      border-top: 3px solid #4285F4;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 1.5rem;
    }
    
    .google-loading-state p {
      font-size: 0.9rem;
      color: #5f6368;
    }
    
    /* Responsive */
    @media (max-width: 820px) {
      .auth-container {
        flex-direction: column;
        max-width: 500px;
      }
      
      .illustration-side {
        padding: 2rem;
        min-height: auto;
      }
      
      .visual-mockup {
        display: none; /* Hide complex CSS illustration on mobile to save vertical space */
      }
      
      .form-side {
        padding: 2.5rem 2rem;
      }
    }
  `]
})
export class SignupComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Sign up Form Form Data
  formData = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agree: false
  };

  // Visibilities and State Signals
  showPassword = signal(false);
  showConfirmPassword = signal(false);
  loading = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);
  
  // Google Sign-in Pop-up Simulation State
  showGoogleModal = signal(false);
  googleSigningIn = signal(false);

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  toggleConfirmPassword() {
    this.showConfirmPassword.update(v => !v);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    this.errorMessage.set(null);
    this.successMessage.set(null);

    // Basic Validation
    if (!this.formData.fullName.trim()) {
      this.errorMessage.set('Please enter your full name.');
      return;
    }
    if (!this.formData.email.trim()) {
      this.errorMessage.set('Please enter a valid email.');
      return;
    }
    if (this.formData.password.length < 6) {
      this.errorMessage.set('Password must be at least 6 characters.');
      return;
    }
    if (this.formData.password !== this.formData.confirmPassword) {
      this.errorMessage.set('Passwords do not match.');
      return;
    }
    if (!this.formData.agree) {
      this.errorMessage.set('You must agree to the Terms of Service & Privacy Policy.');
      return;
    }

    this.loading.set(true);

    // Simulate Network Request Delay
    setTimeout(() => {
      const result = this.authService.signup({
        fullName: this.formData.fullName,
        email: this.formData.email,
        phone: this.formData.phone,
        password: this.formData.password
      });

      this.loading.set(false);

      if (result.success) {
        this.successMessage.set('Account created successfully! Redirecting...');
        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 1200);
      } else {
        this.errorMessage.set(result.message);
      }
    }, 1500);
  }

  // Google popup helpers
  openGooglePopup() {
    this.showGoogleModal.set(true);
    this.googleSigningIn.set(false);
  }

  closeGooglePopup() {
    this.showGoogleModal.set(false);
  }

  selectGoogleAccount(name: string, email: string) {
    this.googleSigningIn.set(true);
    
    // Simulate verification delay
    setTimeout(() => {
      this.authService.loginWithGoogle(name, email);
      this.googleSigningIn.set(false);
      this.showGoogleModal.set(false);
      
      this.router.navigate(['/dashboard']);
    }, 1500);
  }
}
