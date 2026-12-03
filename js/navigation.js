/**
 * Washly - Navigation Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  highlightActiveNav();
  initLogoutHandlers();
  syncHeaderUserProfile();
});

function initMobileNavigation() {
  const customerToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (customerToggle && navMenu) {
    customerToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('is-open');
      customerToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        customerToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('is-open') &&
          !navMenu.contains(e.target) &&
          !customerToggle.contains(e.target)) {
        navMenu.classList.remove('is-open');
        customerToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const adminToggle = document.querySelector('.admin-mobile-toggle');
  const adminSidebar = document.querySelector('.admin-sidebar');
  const adminLayout = document.querySelector('.admin-layout');
  if (adminSidebar && adminLayout) {
    let backdrop = document.querySelector('.admin-sidebar-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.className = 'admin-sidebar-backdrop';
      adminSidebar.parentElement?.appendChild(backdrop);
    }

    const isMobile = () => window.matchMedia('(max-width: 768px)').matches;
    let mobileViewport = isMobile();

    const setSidebarOpen = (open) => {
      const mobile = isMobile();
      adminLayout.classList.toggle('sidebar-open', open);
      adminSidebar.classList.toggle('is-open', open && mobile);
      backdrop.classList.toggle('is-open', open && mobile);
      if (adminToggle) {
        adminToggle.setAttribute('aria-expanded', String(open));
      }
    };

    setSidebarOpen(!isMobile());

    if (adminToggle) {
      adminToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setSidebarOpen(!adminLayout.classList.contains('sidebar-open'));
      });
    }

    backdrop.addEventListener('click', () => {
      setSidebarOpen(false);
    });

    window.addEventListener('resize', () => {
      const nextMobile = isMobile();
      if (nextMobile === mobileViewport) return;
      mobileViewport = nextMobile;
      setSidebarOpen(!nextMobile);
    });
  }
}

function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'login.php';

  document.querySelectorAll('.nav-link, .admin-nav-item').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const targetFile = href.substring(href.lastIndexOf('/') + 1);
    if (targetFile === currentFile) {
      link.classList.add('active');
    }
  });
}

async function syncHeaderUserProfile() {
  if (!window.WashlyAPI) return;
  const path = window.location.pathname;
  const isProtectedArea = path.includes('/customer/') || path.includes('/admin/');
  if (!isProtectedArea) return;

  const user = window.WashlyAPI.ensureSession
    ? await window.WashlyAPI.ensureSession()
    : window.WashlyAPI.getCurrentUser();

  if (!user) {
    const headerActions = document.querySelector('.app-header .header-container > .flex');
    if (headerActions) {
      headerActions.querySelector('.user-profile-widget')?.remove();
      headerActions.querySelector('.btn-logout')?.remove();
      const customerNav = document.getElementById('customer-nav');
      if (customerNav) customerNav.style.display = 'none';
      const mobileToggle = headerActions.querySelector('.mobile-nav-toggle');

      const loginLink = document.createElement('a');
      loginLink.href = '../login.php';
      loginLink.className = 'btn btn-secondary btn-sm';
      loginLink.textContent = 'Login';

      if (mobileToggle) {
        headerActions.insertBefore(loginLink, mobileToggle);
        mobileToggle.style.display = 'none';
      } else {
        headerActions.appendChild(loginLink);
      }
    }
    return;
  }

  document.querySelectorAll('.user-profile-widget .user-name').forEach(nameEl => {
    if (user.name) {
      nameEl.textContent = user.name;
    }
  });
}

async function handleLogoutClick(e) {
  e.preventDefault();
  const btn = e.currentTarget;
  if (btn) btn.disabled = true;
  await window.WashlyAPI.auth.logout();
  window.WashlyApp.showToast('Anda telah keluar dari akun.', 'info');
  const isSubdir = window.location.pathname.includes('/customer/') || window.location.pathname.includes('/admin/');
  const rootPrefix = isSubdir ? '../' : './';
  setTimeout(() => {
    window.location.href = rootPrefix + 'login.php';
  }, 250);
}

function initLogoutHandlers() {
  document.querySelectorAll('.btn-logout').forEach(btn => {
    btn.addEventListener('click', handleLogoutClick);
  });
}
