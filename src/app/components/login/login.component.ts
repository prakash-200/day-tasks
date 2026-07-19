import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-login',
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
            <h2>Welcome Back!</h2>
            <p>Log in to continue your journey with <a href="#" class="header-inline-link" (click)="$event.preventDefault()">beyond_syntax</a></p>
          </div>
          
          <!-- 3D Graphic Mockup in CSS -->
          <div class="visual-mockup">
            <div class="mockup-bg-glow"></div>
            <div class="mockup-base">
              <!-- Animated floating card (lock/security key) -->
              <div class="float-card lock-card animate-float-delay-1">
                <div class="padlock">
                  <div class="padlock-loop"></div>
                  <div class="padlock-body"></div>
                </div>
              </div>
              
              <!-- Animated floating card (profile card) -->
              <div class="float-card profile-card animate-float-delay-2">
                <div class="small-avatar"></div>
              </div>
              
              <!-- Laptop CSS Graphic -->
              <div class="laptop-graphic">
                <div class="laptop-screen">
                  <div class="screen-code">&lt;/&gt;</div>
                </div>
                <div class="laptop-keyboard">
                  <div class="keyboard-trackpad"></div>
                </div>
              </div>
              
              <!-- Coffee Cup -->
              <div class="coffee-cup">
                <div class="cup-body">
                  <span class="cup-code">&lt;&gt;</span>
                </div>
                <div class="cup-handle"></div>
                <div class="cup-steam">
                  <span></span>
                  <span></span>
                </div>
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
                <p>Top-notch security</p>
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
                <p>Blazing fast experience</p>
              </div>
            </div>
            
            <div class="feature-item">
              <div class="feature-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Reliable</h3>
                <p>Always here for you</p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Right Form Sidebar -->
        <div class="form-side">
          <div class="form-container">
            
            <!-- Top Right Brand Logo -->
            <div class="form-brand-header">
              <span class="logo-icon">&lt;/&gt;</span>
              <span class="logo-text">beyond_syntax</span>
            </div>

            <div class="form-header">
              <h1 class="form-title">Login to your account</h1>
              <p class="form-subtitle">Glad to see you again! Please login to continue.</p>
            </div>
            
            <!-- Alert Display -->
            <div class="alert-box error" *ngIf="errorMessage()">
              {{ errorMessage() }}
            </div>
            
            <form (submit)="onSubmit($event)" class="auth-form">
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
                  placeholder="Enter your email" 
                  required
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
                  placeholder="Enter your password" 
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
              
              <!-- Remember and Forgot Row -->
              <div class="action-row">
                <label class="checkbox-container">
                  <input type="checkbox" name="remember" [(ngModel)]="formData.remember" />
                  <span class="checkmark"></span>
                  <span class="checkbox-text">Remember me</span>
                </label>
                <a href="#" class="inline-link text-sm" (click)="$event.preventDefault()">Forgot password?</a>
              </div>
              
              <!-- Submit Button -->
              <button type="submit" class="submit-btn" [disabled]="loading()">
                <span *ngIf="!loading()">Login</span>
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
              Don't have an account? <a routerLink="/signup" class="footer-link">Sign up</a>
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
    
    .welcome-heading p {
      color: rgba(255,255,255,0.8);
      font-size: 0.95rem;
      margin-top: 0.5rem;
      font-weight: 400;
    }
    
    .header-inline-link {
      color: #eedffc;
      font-weight: 600;
      text-decoration: underline;
    }
    
    /* Visual CSS Mockup (Laptop & Coffee Cup) */
    .visual-mockup {
      position: relative;
      height: 240px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 2rem 0;
      z-index: 5;
    }
    
    .mockup-bg-glow {
      position: absolute;
      width: 200px;
      height: 200px;
      background: radial-gradient(circle, rgba(238, 223, 252, 0.25) 0%, transparent 70%);
      filter: blur(10px);
    }
    
    .mockup-base {
      position: relative;
      width: 280px;
      height: 170px;
      background: rgba(255, 255, 255, 0.12);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 12px;
      backdrop-filter: blur(8px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
      transform: rotateX(15deg) rotateY(-15deg);
      transform-style: preserve-3d;
    }
    
    /* Laptop CSS Model */
    .laptop-graphic {
      position: absolute;
      width: 140px;
      height: 100px;
      top: 25px;
      left: 65px;
      transform-style: preserve-3d;
      transform: rotateX(-5deg) rotateY(-10deg);
    }
    
    .laptop-screen {
      width: 130px;
      height: 85px;
      background: #0f0b24;
      border: 5px solid #231c44;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 15px rgba(124,58,237,0.4);
      transform: rotateX(-10deg);
      position: relative;
    }
    
    .screen-code {
      font-family: 'Fira Code', monospace;
      color: #a855f7;
      font-weight: 700;
      font-size: 1.5rem;
      text-shadow: 0 0 8px rgba(168,85,247,0.8);
      animation: blink 2s infinite;
    }
    
    @keyframes blink {
      0%, 100% { opacity: 0.6; }
      50% { opacity: 1; }
    }
    
    .laptop-keyboard {
      width: 150px;
      height: 12px;
      background: #1e1b30;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 0 0 6px 6px;
      position: absolute;
      bottom: -8px;
      left: -10px;
      box-shadow: 0 5px 10px rgba(0,0,0,0.3);
      transform: rotateX(85deg);
      transform-origin: top;
    }
    
    .keyboard-trackpad {
      width: 34px;
      height: 6px;
      background: rgba(255,255,255,0.08);
      margin: 2px auto 0;
      border-radius: 1px;
    }
    
    /* Coffee Cup CSS Model */
    .coffee-cup {
      position: absolute;
      width: 28px;
      height: 32px;
      bottom: 25px;
      left: 20px;
      transform-style: preserve-3d;
    }
    
    .cup-body {
      width: 100%;
      height: 100%;
      background: white;
      border-radius: 0 0 8px 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
      position: relative;
    }
    
    .cup-code {
      font-family: 'Fira Code', monospace;
      font-size: 0.6rem;
      color: #7c3aed;
      font-weight: 700;
    }
    
    .cup-handle {
      position: absolute;
      width: 8px;
      height: 16px;
      border: 3px solid white;
      border-left: none;
      border-radius: 0 8px 8px 0;
      top: 6px;
      right: -8px;
    }
    
    .cup-steam {
      position: absolute;
      top: -12px;
      left: 10px;
      display: flex;
      gap: 3px;
    }
    
    .cup-steam span {
      width: 2px;
      height: 8px;
      background: rgba(255,255,255,0.4);
      border-radius: 1px;
      animation: steam 2s infinite ease-in-out;
    }
    
    .cup-steam span:nth-child(2) {
      animation-delay: 0.8s;
    }
    
    @keyframes steam {
      0% { transform: translateY(0) scaleY(1); opacity: 0; }
      50% { transform: translateY(-4px) scaleY(1.3); opacity: 0.7; }
      100% { transform: translateY(-8px) scaleY(1); opacity: 0; }
    }
    
    /* Float cards */
    .float-card {
      position: absolute;
      background: white;
      border-radius: 8px;
      box-shadow: 0 8px 16px rgba(0,0,0,0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      animation: float 4s ease-in-out infinite;
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-6px) rotate(1deg); }
    }
    
    .animate-float-delay-1 {
      animation-delay: 0.5s;
    }
    .animate-float-delay-2 {
      animation-delay: 1.5s;
    }
    
    .lock-card {
      width: 40px;
      height: 40px;
      top: -10px;
      left: 20px;
      background: #7c3aed;
      color: white;
      border-radius: 10px;
    }
    
    .padlock {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    
    .padlock-loop {
      width: 14px;
      height: 10px;
      border: 2px solid white;
      border-bottom: none;
      border-radius: 7px 7px 0 0;
    }
    
    .padlock-body {
      width: 18px;
      height: 12px;
      background: #eedffc;
      border-radius: 2px;
    }
    
    .profile-card {
      width: 44px;
      height: 44px;
      top: 10px;
      right: 15px;
      border-radius: 50%;
      border: 2.5px solid #6366f1;
      overflow: hidden;
    }
    
    .small-avatar {
      width: 100%;
      height: 100%;
      background: #c084fc;
      position: relative;
    }
    
    .small-avatar::after {
      content: '';
      position: absolute;
      width: 24px;
      height: 24px;
      background: #eedffc;
      bottom: -12px;
      left: 8px;
      border-radius: 50%;
    }
    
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
      position: relative;
    }
    
    .form-container {
      width: 100%;
      max-width: 400px;
    }
    
    /* Brand Logo Top Right */
    .form-brand-header {
      position: absolute;
      top: 2rem;
      right: 3rem;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--light-text-secondary);
    }
    
    .form-brand-header .logo-icon {
      color: var(--primary-purple);
    }
    
    .form-header {
      margin-bottom: 2rem;
      margin-top: 1rem; /* spacing for brand header absolute position */
    }
    
    .form-title {
      font-family: 'Outfit', sans-serif;
      font-size: 1.8rem;
      font-weight: 700;
      color: var(--light-text-primary);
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
    
    /* Form Elements */
    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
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
    
    .action-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 0.2rem;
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
      font-size: 0.85rem;
      color: var(--light-text-secondary);
    }
    
    .inline-link {
      color: var(--primary-purple);
      font-weight: 600;
      font-size: 0.85rem;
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
      margin: 1.5rem 0;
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
        display: none;
      }
      
      .form-side {
        padding: 4rem 2rem 2.5rem;
      }
      
      .form-brand-header {
        top: 1.5rem;
        right: 2rem;
      }
    }
  `]
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // Form fields
  formData = {
    email: '',
    password: '',
    remember: false
  };

  // Visibilities and State Signals
  showPassword = signal(false);
  loading = signal(false);
  errorMessage = signal<string | null>(null);
  
  // Google Sign-in Pop-up Simulation State
  showGoogleModal = signal(false);
  googleSigningIn = signal(false);

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    this.errorMessage.set(null);

    // Validation
    if (!this.formData.email.trim()) {
      this.errorMessage.set('Please enter your email.');
      return;
    }
    if (!this.formData.password.trim()) {
      this.errorMessage.set('Please enter your password.');
      return;
    }

    this.loading.set(true);

    // Simulate Network Request Delay
    setTimeout(() => {
      const result = this.authService.login(this.formData.email, this.formData.password);
      this.loading.set(false);

      if (result.success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage.set(result.message);
      }
    }, 1200);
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
