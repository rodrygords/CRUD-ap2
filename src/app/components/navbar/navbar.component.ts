import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <header class="navbar">
      <div class="navbar-inner">
        <div class="navbar-brand">
          <span class="navbar-icon">🚗</span>
          <span class="navbar-title">GestãoVeículo</span>
        </div>
        <span class="navbar-subtitle">Sistema de Gerenciamento de Frota</span>
      </div>
    </header>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #6c63ff 0%, #4e46d9 100%);
      box-shadow: 0 4px 20px rgba(108, 99, 255, 0.4);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .navbar-inner {
      max-width: 1200px;
      margin: 0 auto;
      padding: 1rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }

    .navbar-icon {
      font-size: 1.6rem;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
    }

    .navbar-title {
      font-size: 1.35rem;
      font-weight: 800;
      color: #ffffff;
      letter-spacing: -0.02em;
      text-shadow: 0 1px 3px rgba(0,0,0,0.2);
    }

    .navbar-subtitle {
      font-size: 0.8rem;
      font-weight: 500;
      color: rgba(255,255,255,0.75);
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    @media (max-width: 600px) {
      .navbar-subtitle { display: none; }
    }
  `],
})
export class NavbarComponent {}
