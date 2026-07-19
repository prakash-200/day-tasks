import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgClass, NgStyle, NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgClass, NgStyle, NgIf, NgFor],
  template: `
    <div class="dashboard-wrapper animate-fade-in">
      
      <!-- =========================================
           1. Left Sidebar Navigation
           ========================================= -->
      <aside class="sidebar" [class.mobile-open]="sidebarOpen()">
        <div class="sidebar-brand">
          <span class="brand-icon">&lt;/&gt;</span>
          <span class="brand-text">beyond_syntax</span>
          <button class="mobile-close-btn" (click)="toggleSidebar()">×</button>
        </div>
        
        <div class="sidebar-scroll">
          <!-- Overview Menu -->
          <div class="menu-section">
            <span class="menu-label">Overview</span>
            <ul class="menu-list">
              <li [class.active]="activeTab() === 'dashboard'" (click)="setActiveTab('dashboard')">
                <span class="menu-icon">⚏</span>
                Dashboard
              </li>
              <li [class.active]="activeTab() === 'inbox'" (click)="setActiveTab('inbox')">
                <span class="menu-icon">✉</span>
                Inbox
                <span class="badge-count">3</span>
              </li>
              <li [class.active]="activeTab() === 'analytics'" (click)="setActiveTab('analytics')">
                <span class="menu-icon">📊</span>
                Analytics
              </li>
              <li [class.active]="activeTab() === 'projects'" (click)="setActiveTab('projects')">
                <span class="menu-icon">📁</span>
                Projects
              </li>
              <li [class.active]="activeTab() === 'courses'" (click)="setActiveTab('courses')">
                <span class="menu-icon">🕮</span>
                Courses
              </li>
            </ul>
          </div>
          
          <!-- Contacts Menu -->
          <div class="menu-section">
            <span class="menu-label">Contacts</span>
            <div class="contact-list">
              <div class="contact-item">
                <img class="contact-avatar" src="https://api.dicebear.com/7.x/initials/svg?seed=Alex%20Instructor&backgroundColor=7c3aed" alt="Alex" />
                <div class="contact-info">
                  <span class="contact-name">Alex</span>
                  <span class="contact-role">Instructor</span>
                </div>
              </div>
              <div class="contact-item">
                <img class="contact-avatar" src="https://api.dicebear.com/7.x/initials/svg?seed=Support%20Team&backgroundColor=6366f1" alt="Support" />
                <div class="contact-info">
                  <span class="contact-name">Support Team</span>
                  <span class="contact-status active">Online</span>
                </div>
              </div>
              <div class="contact-item">
                <img class="contact-avatar" src="https://api.dicebear.com/7.x/initials/svg?seed=Student%20Support&backgroundColor=10b981" alt="Student Support" />
                <div class="contact-info">
                  <span class="contact-name">Student Helpers</span>
                  <span class="contact-status">Away</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Settings / Logout Footer -->
          <div class="sidebar-footer">
            <ul class="menu-list">
              <li [class.active]="activeTab() === 'settings'" (click)="setActiveTab('settings')">
                <span class="menu-icon">⚙</span>
                Settings
              </li>
              <li class="logout-item" (click)="handleLogout()">
                <span class="menu-icon">➔</span>
                Log Out
              </li>
            </ul>
          </div>
        </div>
      </aside>

      <!-- =========================================
           2. Center / Main Workspace
           ========================================= -->
      <main class="main-workspace">
        <!-- Top Navbar -->
        <header class="topbar">
          <div class="topbar-left">
            <button class="mobile-menu-toggle" (click)="toggleSidebar()">☰</button>
            <div class="search-container">
              <span class="search-icon">🔍</span>
              <input type="text" placeholder="Search courses, lessons, documentation..." />
            </div>
          </div>
          
          <div class="topbar-right">
            <!-- Notification Toggle -->
            <div class="notification-wrapper">
              <button class="icon-btn" (click)="toggleNotifications()">
                <span class="bell-icon">🔔</span>
                <span class="notification-indicator"></span>
              </button>
              
              <!-- Notifications Popover -->
              <div class="popover-dropdown" *ngIf="showNotifications()">
                <div class="dropdown-header">Notifications</div>
                <div class="dropdown-body">
                  <div class="dropdown-item">
                    <span class="item-dot"></span>
                    <div class="item-text">
                      <p><strong>Alex</strong> added a new lesson on Angular Basics</p>
                      <span>10 minutes ago</span>
                    </div>
                  </div>
                  <div class="dropdown-item">
                    <span class="item-dot"></span>
                    <div class="item-text">
                      <p>Module 2 test is available to complete</p>
                      <span>2 hours ago</span>
                    </div>
                  </div>
                  <div class="dropdown-item unread">
                    <span class="item-dot purple"></span>
                    <div class="item-text">
                      <p>Welcome to beyond_syntax platform!</p>
                      <span>1 day ago</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="user-greeting">
              <img class="header-avatar" [src]="userAvatar()" alt="User" />
              <span class="header-username">{{ userName() }}</span>
            </div>
          </div>
        </header>

        <!-- Dynamic View Content (Dashboard Default View) -->
        <div class="workspace-content animate-fade-in-up">
          
          <!-- Promo Banner Card -->
          <div class="promo-card">
            <div class="promo-content">
              <span class="promo-badge">NEW COURSE</span>
              <h2>Sharper Your Skill With</h2>
              <h2 class="bold-text text-gradient-purple">Professional Online Courses</h2>
              <p>Explore high-quality project-driven video classes led by developers. Master key syntax rules, algorithms, and application architecture.</p>
              <button class="promo-btn" (click)="triggerPromoClick()">Join Class</button>
            </div>
            <div class="promo-graphics">
              <div class="graphic-circle outer"></div>
              <div class="graphic-circle inner"></div>
              <span class="star star-1">✦</span>
              <span class="star star-2">✦</span>
              <span class="star star-3">✦</span>
            </div>
          </div>
          
          <!-- Stats Metics Row -->
          <section class="stats-row">
            <div class="stat-card">
              <div class="stat-icon purple">🕮</div>
              <div class="stat-details">
                <span class="stat-title">Active Courses</span>
                <span class="stat-value">3</span>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-icon blue">⏱</div>
              <div class="stat-details">
                <span class="stat-title">Hours Learned</span>
                <span class="stat-value">12.5h</span>
              </div>
            </div>
            
            <div class="stat-card">
              <div class="stat-icon green">🏅</div>
              <div class="stat-details">
                <span class="stat-title">Certificates</span>
                <span class="stat-value">1</span>
              </div>
            </div>
          </section>
          
          <!-- Courses Summary carousel/grid -->
          <section class="courses-section">
            <div class="section-header">
              <h3>Courses Summary</h3>
              <div class="navigation-arrows">
                <button class="arrow-btn" (click)="showAlert('Scrolling left')">⟨</button>
                <button class="arrow-btn" (click)="showAlert('Scrolling right')">⟩</button>
              </div>
            </div>
            
            <div class="courses-grid">
              <!-- Course Card 1 -->
              <div class="course-card" (click)="launchCourse('Angular Basics')">
                <div class="course-banner purple-gradient">
                  <div class="course-category">Angular</div>
                  <span class="course-banner-text">&lt;/&gt;</span>
                </div>
                <div class="course-body">
                  <span class="course-lessons">14 Lessons</span>
                  <h4 class="course-title">Introduction to Angular Basics</h4>
                  <div class="course-progress-row">
                    <div class="progress-track">
                      <div class="progress-bar" style="width: 78%"></div>
                    </div>
                    <span class="progress-percent">78%</span>
                  </div>
                </div>
              </div>
              
              <!-- Course Card 2 -->
              <div class="course-card" (click)="launchCourse('Frontend Patterns')">
                <div class="course-banner indigo-gradient">
                  <div class="course-category">Architecture</div>
                  <span class="course-banner-text">🏗</span>
                </div>
                <div class="course-body">
                  <span class="course-lessons">8 Lessons</span>
                  <h4 class="course-title">Frontend Architecture & Patterns</h4>
                  <div class="course-progress-row">
                    <div class="progress-track">
                      <div class="progress-bar" style="width: 45%"></div>
                    </div>
                    <span class="progress-percent">45%</span>
                  </div>
                </div>
              </div>
              
              <!-- Course Card 3 -->
              <div class="course-card" (click)="launchCourse('CSS Animations')">
                <div class="course-banner dark-gradient">
                  <div class="course-category">CSS</div>
                  <span class="course-banner-text">✨</span>
                </div>
                <div class="course-body">
                  <span class="course-lessons">10 Lessons</span>
                  <h4 class="course-title">Advanced CSS Layouts & Animations</h4>
                  <div class="course-progress-row">
                    <div class="progress-track">
                      <div class="progress-bar" style="width: 90%"></div>
                    </div>
                    <span class="progress-percent">90%</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          <!-- Recent Task / Activity Section -->
          <section class="tasks-section">
            <h3>Recent Activity</h3>
            <div class="tasks-list">
              <div class="task-row">
                <span class="task-checkbox checked">✓</span>
                <div class="task-details">
                  <h4>Completed Module 2 Quiz</h4>
                  <p>Score: 90% • Angular Basics</p>
                </div>
                <span class="task-date">Today</span>
              </div>
              
              <div class="task-row">
                <span class="task-checkbox pending">▶</span>
                <div class="task-details">
                  <h4>Build Responsive Layout Project</h4>
                  <p>Step 4: Media queries • CSS Animations</p>
                </div>
                <span class="task-date">In Progress</span>
              </div>
              
              <div class="task-row">
                <span class="task-checkbox locked">🔒</span>
                <div class="task-details">
                  <h4>Component Communication Lesson</h4>
                  <p>Inputs and Outputs • Angular Basics</p>
                </div>
                <span class="task-date">Locked</span>
              </div>
            </div>
          </section>
        </div>
      </main>

      <!-- =========================================
           3. Right Sidebar (User Panel)
           ========================================= -->
      <aside class="right-panel">
        
        <!-- User Bio widget -->
        <div class="user-bio-widget">
          <div class="avatar-container">
            <div class="avatar-progress-ring">
              <svg width="90" height="90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" stroke="#f3f4f6" stroke-width="6" fill="transparent" />
                <circle cx="50" cy="50" r="44" stroke="var(--primary-purple)" stroke-width="6" 
                        stroke-dasharray="276" stroke-dashoffset="69" stroke-linecap="round" fill="transparent" />
              </svg>
            </div>
            <img class="large-avatar" [src]="userAvatar()" alt="Avatar" />
            <span class="level-badge">Lv.4</span>
          </div>
          
          <h3 class="user-fullname">{{ userName() }}</h3>
          <span class="user-role-label">Junior Developer</span>
          
          <div class="social-links-row">
            <a href="#" class="social-badge" (click)="$event.preventDefault()">GitHub</a>
            <a href="#" class="social-badge" (click)="$event.preventDefault()">LinkedIn</a>
          </div>
        </div>
        
        <!-- Weekly learning activity CSS Bar Chart -->
        <div class="activity-widget">
          <h4 class="widget-title">Weekly Learning Activity</h4>
          <div class="chart-container">
            <div class="chart-bar-wrapper" *ngFor="let day of weeklyStats()">
              <div class="chart-bar-hover-val">{{ day.hours }}h</div>
              <div class="chart-bar-track">
                <div class="chart-bar-fill" [style.height.%]="day.percentage"></div>
              </div>
              <span class="chart-day-label">{{ day.label }}</span>
            </div>
          </div>
        </div>
        
        <!-- Next Target / Suggested Section -->
        <div class="suggested-widget">
          <h4 class="widget-title">Suggested Modules</h4>
          <div class="suggested-list">
            <div class="suggested-item" (click)="showAlert('Starting RxJS Basics')">
              <div class="suggested-item-icon">🔀</div>
              <div class="suggested-item-info">
                <h5>RxJS Operators Basics</h5>
                <p>Learn reactive streams basics</p>
              </div>
              <button class="suggested-btn">➔</button>
            </div>
            
            <div class="suggested-item" (click)="showAlert('Starting Angular Signals')">
              <div class="suggested-item-icon">⚡</div>
              <div class="suggested-item-info">
                <h5>State in Angular Signals</h5>
                <p>Advanced signals deep dive</p>
              </div>
              <button class="suggested-btn">➔</button>
            </div>
          </div>
        </div>
        
      </aside>
      
    </div>
  `,
  styles: [`
    .dashboard-wrapper {
      display: grid;
      grid-template-columns: var(--sidebar-width) 1fr 320px;
      min-height: 100vh;
      background: #f8f9fa;
      color: var(--light-text-primary);
      position: relative;
    }
    
    /* =========================================
       Sidebar Navigation Styling
       ========================================= */
    .sidebar {
      background: white;
      border-right: 1px solid #e5e7eb;
      height: 100vh;
      position: sticky;
      top: 0;
      display: flex;
      flex-direction: column;
      z-index: 100;
      transition: var(--transition-normal);
    }
    
    .sidebar-brand {
      height: var(--topbar-height);
      display: flex;
      align-items: center;
      padding: 0 1.5rem;
      border-bottom: 1px solid #f3f4f6;
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      font-size: 1.15rem;
      gap: 0.4rem;
    }
    
    .sidebar-brand .brand-icon {
      color: var(--primary-purple);
    }
    
    .mobile-close-btn {
      display: none;
      border: none;
      background: transparent;
      font-size: 1.8rem;
      cursor: pointer;
      color: var(--light-text-secondary);
      margin-left: auto;
    }
    
    .sidebar-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    .menu-section {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .menu-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--light-text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      padding-left: 0.75rem;
    }
    
    .menu-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }
    
    .menu-list li {
      display: flex;
      align-items: center;
      padding: 0.65rem 0.8rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--light-text-secondary);
      cursor: pointer;
      gap: 0.75rem;
      transition: var(--transition-fast);
      position: relative;
    }
    
    .menu-list li:hover {
      background: #f3f4f6;
      color: var(--light-text-primary);
    }
    
    .menu-list li.active {
      background: rgba(124, 58, 237, 0.08);
      color: var(--primary-purple);
      font-weight: 600;
    }
    
    .menu-icon {
      font-size: 1.1rem;
      opacity: 0.8;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 20px;
    }
    
    .badge-count {
      background: var(--primary-purple);
      color: white;
      font-size: 0.7rem;
      padding: 1px 6px;
      border-radius: 10px;
      margin-left: auto;
      font-weight: 600;
    }
    
    .contact-list {
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
      padding-top: 0.25rem;
    }
    
    .contact-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.4rem 0.75rem;
      border-radius: 8px;
      cursor: pointer;
      transition: var(--transition-fast);
    }
    
    .contact-item:hover {
      background: #f9fafb;
    }
    
    .contact-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }
    
    .contact-info {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    
    .contact-name {
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--light-text-primary);
    }
    
    .contact-role {
      font-size: 0.7rem;
      color: var(--light-text-muted);
    }
    
    .contact-status {
      font-size: 0.7rem;
      color: var(--light-text-muted);
      display: flex;
      align-items: center;
      gap: 4px;
    }
    
    .contact-status.active::before {
      content: '';
      display: inline-block;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--color-success);
    }
    
    .sidebar-footer {
      margin-top: auto;
      border-top: 1px solid #f3f4f6;
      padding-top: 1rem;
    }
    
    .logout-item {
      color: #dc2626 !important;
    }
    
    .logout-item:hover {
      background: #fef2f2 !important;
    }

    /* =========================================
       Main Workspace & Topbar Styling
       ========================================= */
    .main-workspace {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      overflow-y: auto;
      padding-bottom: 2rem;
    }
    
    .topbar {
      height: var(--topbar-height);
      background: white;
      border-bottom: 1px solid #e5e7eb;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 2rem;
      position: sticky;
      top: 0;
      z-index: 90;
    }
    
    .topbar-left {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex: 1;
    }
    
    .mobile-menu-toggle {
      display: none;
      font-size: 1.4rem;
      border: none;
      background: transparent;
      cursor: pointer;
      color: var(--light-text-secondary);
    }
    
    .search-container {
      display: flex;
      align-items: center;
      background: #f3f4f6;
      border-radius: 10px;
      padding: 0 1rem;
      height: 40px;
      width: 100%;
      max-width: 400px;
    }
    
    .search-icon {
      color: #9ca3af;
      margin-right: 0.5rem;
    }
    
    .search-container input {
      background: transparent;
      border: none;
      width: 100%;
      height: 100%;
      font-size: 0.85rem;
      color: var(--light-text-primary);
    }
    
    .search-container input::placeholder {
      color: #9ca3af;
    }
    
    .topbar-right {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    
    .icon-btn {
      background: none;
      border: none;
      font-size: 1.3rem;
      cursor: pointer;
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition-fast);
    }
    
    .icon-btn:hover {
      background: #f3f4f6;
    }
    
    .notification-indicator {
      position: absolute;
      width: 8px;
      height: 8px;
      background: var(--color-danger);
      border: 1.5px solid white;
      border-radius: 50%;
      top: 6px;
      right: 6px;
    }
    
    .notification-wrapper {
      position: relative;
    }
    
    .popover-dropdown {
      position: absolute;
      top: calc(100% + 10px);
      right: 0;
      width: 320px;
      background: white;
      border-radius: 12px;
      box-shadow: var(--shadow-lg), 0 0 0 1px rgba(0,0,0,0.05);
      border: 1px solid #f3f4f6;
      z-index: 150;
      animation: scaleIn var(--transition-fast) forwards;
    }
    
    .dropdown-header {
      padding: 1rem;
      font-weight: 600;
      font-size: 0.95rem;
      border-bottom: 1px solid #f3f4f6;
    }
    
    .dropdown-body {
      display: flex;
      flex-direction: column;
      max-height: 280px;
      overflow-y: auto;
    }
    
    .dropdown-item {
      display: flex;
      gap: 0.75rem;
      padding: 1rem;
      border-bottom: 1px solid #f9fafb;
      align-items: flex-start;
      cursor: pointer;
      transition: var(--transition-fast);
    }
    
    .dropdown-item:hover {
      background: #f9fafb;
    }
    
    .dropdown-item.unread {
      background: rgba(124, 58, 237, 0.02);
    }
    
    .item-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #d1d5db;
      margin-top: 4px;
      flex-shrink: 0;
    }
    
    .item-dot.purple {
      background: var(--primary-purple);
    }
    
    .item-text p {
      font-size: 0.8rem;
      color: var(--light-text-secondary);
      line-height: 1.3;
    }
    
    .item-text span {
      font-size: 0.7rem;
      color: var(--light-text-muted);
      margin-top: 2px;
      display: block;
    }
    
    .user-greeting {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding-left: 1.5rem;
      border-left: 1px solid #f3f4f6;
    }
    
    .header-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      object-fit: cover;
    }
    
    .header-username {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--light-text-primary);
    }
    
    /* Workspace Content Area */
    .workspace-content {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    /* Promo Card */
    .promo-card {
      background: linear-gradient(135deg, #120d2b 0%, #1e133e 100%);
      border-radius: 16px;
      padding: 2.5rem;
      color: white;
      display: flex;
      justify-content: space-between;
      position: relative;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(124,58,237,0.15);
    }
    
    .promo-content {
      max-width: 60%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.75rem;
      z-index: 5;
    }
    
    .promo-badge {
      background: rgba(124, 58, 237, 0.2);
      border: 1px solid rgba(124, 58, 237, 0.4);
      color: #c084fc;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      letter-spacing: 0.5px;
    }
    
    .promo-content h2 {
      font-family: 'Outfit', sans-serif;
      font-size: 1.8rem;
      font-weight: 600;
      line-height: 1.2;
    }
    
    .promo-content .bold-text {
      font-weight: 800;
    }
    
    .promo-content p {
      color: rgba(255,255,255,0.7);
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 0.5rem;
    }
    
    .promo-btn {
      background: white;
      color: #120d2b;
      border: none;
      font-weight: 700;
      font-size: 0.85rem;
      padding: 0.65rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0,0,0,0.15);
      transition: var(--transition-fast);
    }
    
    .promo-btn:hover {
      transform: translateY(-1px);
      background: #eedffc;
    }
    
    .promo-graphics {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 40%;
      pointer-events: none;
    }
    
    .graphic-circle {
      position: absolute;
      border-radius: 50%;
      border: 1px solid rgba(124, 58, 237, 0.15);
    }
    
    .graphic-circle.outer {
      width: 320px;
      height: 320px;
      right: -80px;
      top: -80px;
    }
    
    .graphic-circle.inner {
      width: 200px;
      height: 200px;
      right: -20px;
      top: -20px;
      background: radial-gradient(circle, rgba(124, 58, 237, 0.08) 0%, transparent 70%);
    }
    
    .star {
      position: absolute;
      color: #eedffc;
      opacity: 0.4;
      font-size: 1.5rem;
    }
    
    .star-1 { top: 20%; left: 30%; }
    .star-2 { bottom: 25%; right: 40%; }
    .star-3 { top: 60%; right: 15%; font-size: 2rem; color: var(--primary-purple); opacity: 0.3; }
    
    /* Stats Cards Row */
    .stats-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    
    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 1.25rem 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.25rem;
      border: 1px solid #f3f4f6;
      box-shadow: var(--shadow-sm);
    }
    
    .stat-icon {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.35rem;
    }
    
    .stat-icon.purple { background: rgba(124, 58, 237, 0.08); color: var(--primary-purple); }
    .stat-icon.blue { background: rgba(99, 102, 241, 0.08); color: var(--primary-indigo); }
    .stat-icon.green { background: rgba(16, 185, 129, 0.08); color: var(--color-success); }
    
    .stat-details {
      display: flex;
      flex-direction: column;
    }
    
    .stat-title {
      font-size: 0.8rem;
      color: var(--light-text-secondary);
      font-weight: 500;
    }
    
    .stat-value {
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--light-text-primary);
      line-height: 1.2;
    }
    
    /* Courses summary list */
    .courses-section {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .section-header h3 {
      font-family: 'Outfit', sans-serif;
      font-size: 1.15rem;
      color: var(--light-text-primary);
    }
    
    .navigation-arrows {
      display: flex;
      gap: 0.5rem;
    }
    
    .arrow-btn {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 1px solid #e5e7eb;
      background: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--light-text-secondary);
      transition: var(--transition-fast);
    }
    
    .arrow-btn:hover {
      background: var(--primary-purple);
      color: white;
      border-color: var(--primary-purple);
    }
    
    .courses-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    
    .course-card {
      background: white;
      border-radius: 12px;
      border: 1px solid #f3f4f6;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      cursor: pointer;
      transition: var(--transition-normal);
    }
    
    .course-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md), 0 0 0 1px rgba(124, 58, 237, 0.05);
    }
    
    .course-banner {
      height: 100px;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    
    .course-banner.purple-gradient { background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%); }
    .course-banner.indigo-gradient { background: linear-gradient(135deg, #818cf8 0%, #6366f1 100%); }
    .course-banner.dark-gradient { background: linear-gradient(135deg, #1f1a3a 0%, #0c0915 100%); }
    
    .course-category {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      background: rgba(255,255,255,0.2);
      backdrop-filter: blur(4px);
      -webkit-backdrop-filter: blur(4px);
      color: white;
      font-size: 0.65rem;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: 4px;
    }
    
    .course-banner-text {
      font-size: 2.2rem;
      color: white;
      opacity: 0.85;
    }
    
    .course-body {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .course-lessons {
      font-size: 0.7rem;
      font-weight: 600;
      color: var(--light-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .course-title {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--light-text-primary);
      line-height: 1.4;
      height: 2.8rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    
    .course-progress-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-top: 0.25rem;
    }
    
    .progress-track {
      flex: 1;
      height: 6px;
      background: #f3f4f6;
      border-radius: 3px;
      overflow: hidden;
    }
    
    .progress-bar {
      height: 100%;
      background: var(--primary-purple);
      border-radius: 3px;
    }
    
    .progress-percent {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--light-text-secondary);
    }
    
    /* Tasks activity list */
    .tasks-section {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .tasks-section h3 {
      font-family: 'Outfit', sans-serif;
      font-size: 1.15rem;
    }
    
    .tasks-list {
      background: white;
      border-radius: 12px;
      border: 1px solid #f3f4f6;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
    }
    
    .task-row {
      display: flex;
      align-items: center;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid #f3f4f6;
      gap: 1.25rem;
      transition: var(--transition-fast);
    }
    
    .task-row:last-child {
      border-bottom: none;
    }
    
    .task-row:hover {
      background: #f9fafb;
    }
    
    .task-checkbox {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      flex-shrink: 0;
    }
    
    .task-checkbox.checked { background: rgba(16, 185, 129, 0.1); color: var(--color-success); font-weight: bold; }
    .task-checkbox.pending { background: rgba(124, 58, 237, 0.1); color: var(--primary-purple); }
    .task-checkbox.locked { background: #f3f4f6; color: #9ca3af; }
    
    .task-details {
      display: flex;
      flex-direction: column;
    }
    
    .task-details h4 {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--light-text-primary);
    }
    
    .task-details p {
      font-size: 0.75rem;
      color: var(--light-text-secondary);
    }
    
    .task-date {
      font-size: 0.75rem;
      color: var(--light-text-muted);
      margin-left: auto;
      font-weight: 500;
    }
    
    /* =========================================
       Right Sidebar Panel Styling
       ========================================= */
    .right-panel {
      background: white;
      border-left: 1px solid #e5e7eb;
      height: 100vh;
      position: sticky;
      top: 0;
      padding: 2rem 1.5rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 2.2rem;
    }
    
    /* User bio card widget */
    .user-bio-widget {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      border-bottom: 1px solid #f3f4f6;
      padding-bottom: 1.5rem;
    }
    
    .avatar-container {
      position: relative;
      margin-bottom: 1rem;
    }
    
    .avatar-progress-ring {
      position: absolute;
      top: -5px;
      left: -5px;
      width: 90px;
      height: 90px;
      transform: rotate(-90deg);
    }
    
    .large-avatar {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      border: 3px solid white;
      object-fit: cover;
      box-shadow: var(--shadow-md);
      position: relative;
      z-index: 5;
    }
    
    .level-badge {
      position: absolute;
      bottom: 0;
      right: 0;
      background: var(--primary-purple);
      color: white;
      font-size: 0.65rem;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 10px;
      border: 2px solid white;
      z-index: 10;
    }
    
    .user-fullname {
      font-family: 'Outfit', sans-serif;
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--light-text-primary);
    }
    
    .user-role-label {
      font-size: 0.75rem;
      color: var(--light-text-secondary);
      font-weight: 500;
      margin-top: 0.15rem;
    }
    
    .social-links-row {
      display: flex;
      gap: 0.5rem;
      margin-top: 0.75rem;
    }
    
    .social-badge {
      background: #f3f4f6;
      color: var(--light-text-secondary);
      font-size: 0.7rem;
      font-weight: 600;
      padding: 0.3rem 0.75rem;
      border-radius: 6px;
      transition: var(--transition-fast);
    }
    
    .social-badge:hover {
      background: var(--primary-purple-light);
      color: var(--primary-purple);
    }
    
    /* Activity chart widget */
    .activity-widget {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    
    .widget-title {
      font-family: 'Outfit', sans-serif;
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--light-text-primary);
    }
    
    .chart-container {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      height: 120px;
      padding-top: 1.5rem; /* space for tooltip values */
      border-bottom: 1px solid #f3f4f6;
      padding-bottom: 0.5rem;
    }
    
    .chart-bar-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: calc(100% / 7);
      position: relative;
    }
    
    .chart-bar-hover-val {
      position: absolute;
      top: -18px;
      font-size: 0.65rem;
      font-weight: 700;
      color: white;
      background: var(--primary-purple);
      padding: 1px 4px;
      border-radius: 4px;
      opacity: 0;
      transform: translateY(3px);
      transition: opacity 0.2s, transform 0.2s;
      pointer-events: none;
      white-space: nowrap;
    }
    
    .chart-bar-wrapper:hover .chart-bar-hover-val {
      opacity: 1;
      transform: translateY(0);
    }
    
    .chart-bar-track {
      width: 12px;
      height: 75px;
      background: #f3f4f6;
      border-radius: 6px;
      overflow: hidden;
      display: flex;
      align-items: flex-end;
    }
    
    .chart-bar-fill {
      width: 100%;
      background: linear-gradient(to top, var(--primary-indigo), var(--primary-purple));
      border-radius: 6px;
      transition: height 0.5s ease-out;
    }
    
    .chart-bar-wrapper:hover .chart-bar-fill {
      filter: brightness(1.1);
    }
    
    .chart-day-label {
      font-size: 0.65rem;
      color: var(--light-text-secondary);
      margin-top: 0.5rem;
      font-weight: 600;
    }
    
    /* Suggested Modules widget */
    .suggested-widget {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    
    .suggested-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    
    .suggested-item {
      display: flex;
      align-items: center;
      padding: 0.75rem;
      border: 1px solid #f3f4f6;
      border-radius: 10px;
      cursor: pointer;
      gap: 0.75rem;
      transition: var(--transition-fast);
    }
    
    .suggested-item:hover {
      background: #f9fafb;
      border-color: #e5e7eb;
    }
    
    .suggested-item-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: rgba(124, 58, 237, 0.08);
      color: var(--primary-purple);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.1rem;
      flex-shrink: 0;
    }
    
    .suggested-item-info {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    
    .suggested-item-info h5 {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--light-text-primary);
      margin: 0;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
    
    .suggested-item-info p {
      font-size: 0.7rem;
      color: var(--light-text-secondary);
      margin: 0;
      white-space: nowrap;
      text-overflow: ellipsis;
      overflow: hidden;
    }
    
    .suggested-btn {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: none;
      background: #f3f4f6;
      color: var(--light-text-secondary);
      font-size: 0.7rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      margin-left: auto;
      flex-shrink: 0;
      transition: var(--transition-fast);
    }
    
    .suggested-item:hover .suggested-btn {
      background: var(--primary-purple);
      color: white;
    }
    
    /* =========================================
       Responsive Grid Layout Adjustments
       ========================================= */
    @media (max-width: 1200px) {
      .dashboard-wrapper {
        grid-template-columns: var(--sidebar-width) 1fr;
      }
      
      .right-panel {
        display: none; /* Hide right panel on middle-sized screens (will stack in desktop or hide) */
      }
    }
    
    @media (max-width: 900px) {
      .stats-row {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      
      .courses-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      
      .course-title {
        height: auto;
      }
      
      .promo-card {
        padding: 1.5rem;
      }
      
      .promo-content {
        max-width: 100%;
      }
      
      .promo-graphics {
        display: none;
      }
    }
    
    @media (max-width: 768px) {
      .dashboard-wrapper {
        grid-template-columns: 1fr;
      }
      
      .sidebar {
        position: fixed;
        left: calc(-1 * var(--sidebar-width));
        width: var(--sidebar-width);
        z-index: 200;
        box-shadow: 5px 0 25px rgba(0,0,0,0.15);
      }
      
      .sidebar.mobile-open {
        left: 0;
      }
      
      .mobile-close-btn {
        display: block;
      }
      
      .mobile-menu-toggle {
        display: block;
      }
      
      .topbar {
        padding: 0 1rem;
      }
      
      .workspace-content {
        padding: 1rem;
      }
    }
  `]
})
export class DashboardComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  // States
  sidebarOpen = signal(false);
  showNotifications = signal(false);
  activeTab = signal('dashboard');

  // Derived user properties from signal
  userName = computed(() => this.authService.currentUser()?.fullName || 'Guest User');
  userAvatar = computed(() => this.authService.currentUser()?.avatarUrl || 'https://api.dicebear.com/7.x/initials/svg?seed=Guest');

  // Weekly Stats Data
  weeklyStats = signal([
    { label: 'Mon', percentage: 40, hours: 1.5 },
    { label: 'Tue', percentage: 80, hours: 3.2 },
    { label: 'Wed', percentage: 60, hours: 2.4 },
    { label: 'Thu', percentage: 95, hours: 4.0 },
    { label: 'Fri', percentage: 30, hours: 1.2 },
    { label: 'Sat', percentage: 50, hours: 2.0 },
    { label: 'Sun', percentage: 70, hours: 2.8 }
  ]);

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }

  toggleNotifications() {
    this.showNotifications.update(v => !v);
  }

  setActiveTab(tabName: string) {
    this.activeTab.set(tabName);
    this.sidebarOpen.set(false); // Auto close sidebar on mobile navigation
  }

  handleLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Interactive Helpers
  showAlert(action: string) {
    alert(`${action} triggered! (Simulated active link)`);
  }

  launchCourse(title: string) {
    alert(`Loading course: "${title}"... Redirecting to virtual classroom...`);
  }

  triggerPromoClick() {
    alert('Thank you for your interest! Enrolling you in the class...');
  }
}
