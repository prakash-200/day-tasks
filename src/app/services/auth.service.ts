import { Injectable, signal, computed, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface User {
  fullName: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  provider?: 'local' | 'google';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUserSignal = signal<User | null>(null);
  
  // Expose read-only signals
  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUserSignal() !== null);
  
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.loadSession();
  }

  private loadSession() {
    if (!this.isBrowser) return;
    try {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        this.currentUserSignal.set(JSON.parse(storedUser));
      }
    } catch (e) {
      console.error('Failed to load user session', e);
    }
  }

  private getRegisteredUsers(): any[] {
    if (!this.isBrowser) return [];
    try {
      const usersStr = localStorage.getItem('registered_users');
      return usersStr ? JSON.parse(usersStr) : [];
    } catch (e) {
      return [];
    }
  }

  private saveRegisteredUsers(users: any[]) {
    if (!this.isBrowser) return;
    localStorage.setItem('registered_users', JSON.stringify(users));
  }

  signup(userData: { fullName: string; email: string; phone?: string; password?: string }): { success: boolean; message: string } {
    if (!this.isBrowser) return { success: false, message: 'Platform not supported' };
    
    const users = this.getRegisteredUsers();
    const emailLower = userData.email.toLowerCase();
    
    const userExists = users.some(u => u.email.toLowerCase() === emailLower);
    if (userExists) {
      return { success: false, message: 'Email is already registered!' };
    }

    const newUser = {
      fullName: userData.fullName,
      email: emailLower,
      phone: userData.phone || '',
      password: userData.password, // In a real app we would hash it, this is mock auth.
      avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(userData.fullName)}`,
      provider: 'local' as const
    };

    users.push(newUser);
    this.saveRegisteredUsers(users);

    // Auto-login after signup
    const sessionUser: User = {
      fullName: newUser.fullName,
      email: newUser.email,
      phone: newUser.phone,
      avatarUrl: newUser.avatarUrl,
      provider: 'local'
    };
    
    this.currentUserSignal.set(sessionUser);
    localStorage.setItem('currentUser', JSON.stringify(sessionUser));
    
    return { success: true, message: 'Registration successful!' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    if (!this.isBrowser) return { success: false, message: 'Platform not supported' };
    
    const users = this.getRegisteredUsers();
    const emailLower = email.toLowerCase();
    
    const user = users.find(u => u.email.toLowerCase() === emailLower);
    if (!user) {
      return { success: false, message: 'Account not found. Please sign up.' };
    }

    if (user.password !== password) {
      return { success: false, message: 'Incorrect password. Please try again.' };
    }

    const sessionUser: User = {
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      provider: 'local'
    };

    this.currentUserSignal.set(sessionUser);
    localStorage.setItem('currentUser', JSON.stringify(sessionUser));
    
    return { success: true, message: 'Login successful!' };
  }

  loginWithGoogle(fullName: string, email: string): void {
    if (!this.isBrowser) return;

    const emailLower = email.toLowerCase();
    const sessionUser: User = {
      fullName: fullName,
      email: emailLower,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}&backgroundColor=7c3aed`,
      provider: 'google'
    };

    // If they don't exist in registered users, save them as well
    const users = this.getRegisteredUsers();
    const userExists = users.some(u => u.email.toLowerCase() === emailLower);
    if (!userExists) {
      users.push({
        fullName: fullName,
        email: emailLower,
        provider: 'google',
        avatarUrl: sessionUser.avatarUrl
      });
      this.saveRegisteredUsers(users);
    }

    this.currentUserSignal.set(sessionUser);
    localStorage.setItem('currentUser', JSON.stringify(sessionUser));
  }

  logout(): void {
    if (!this.isBrowser) return;
    this.currentUserSignal.set(null);
    localStorage.removeItem('currentUser');
  }
}
