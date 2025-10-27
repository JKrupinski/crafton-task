class MobileMenu {
  constructor() {
    this.toggle = document.getElementById('mobile-toggle');
    this.nav = document.getElementById('main-nav');
    this.isOpen = false;

    this.bindEvents();
    this.bindDropdownEvents();
  }

  bindEvents() {
    this.toggle.addEventListener('click', () => this.toggleMenu());

    document.addEventListener('click', (e) => {
      if (
        !this.nav.contains(e.target) &&
        !this.toggle.contains(e.target) &&
        this.isOpen
      ) {
        this.closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeMenu();
      }
    });
  }

  bindDropdownEvents() {
    const dropdownButtons = this.nav.querySelectorAll('.nav__item--dropdown .nav__link');

    dropdownButtons.forEach((button) => {
      const navItem = button.closest('.nav__item');

      if (navItem && navItem.classList.contains('nav__item--dropdown')) {
        button.addEventListener('click', (e) => {
          e.preventDefault();

          const dropdown = navItem.querySelector('.dropdown');
          const isExpanded = button.getAttribute('aria-expanded') === 'true';

          if (dropdown) {
            // Toggle dropdown
            dropdown.classList.toggle('dropdown--open');
            
            // Update aria-expanded
            button.setAttribute('aria-expanded', !isExpanded);
          }
        });
      }
    });
  }

  toggleMenu() {
    if (this.isOpen) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }

  openMenu() {
    this.isOpen = true;
    this.toggle.classList.add('active');
    this.toggle.setAttribute('aria-expanded', 'true');
    this.toggle.setAttribute('aria-label', 'Zamknij menu');
    this.nav.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.isOpen = false;
    this.toggle.classList.remove('active');
    this.toggle.setAttribute('aria-expanded', 'false');
    this.toggle.setAttribute('aria-label', 'Otwórz menu');
    this.nav.classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new MobileMenu();
});
