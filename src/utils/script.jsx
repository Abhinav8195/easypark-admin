// utils/script.js
export const script = () => {
  // Trigger animations
  setTimeout(() => {
    document.querySelectorAll('.fade-in, .slide-in').forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate');
      }, index * 200);
    });
  }, 300);

  // Form submission handler
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const submitBtn = document.getElementById('submitBtn');
      const errorMessage = document.getElementById('errorMessage');
      const successMessage = document.getElementById('successMessage');

      errorMessage?.classList.remove('show');
      successMessage?.classList.remove('show');

      submitBtn?.classList.add('btn-loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        if (email === 'admin@easypark.com' && password === 'admin123') {
          successMessage?.classList.add('show');
          setTimeout(() => {
            window.showNotification('Login successful! Redirecting to dashboard...', 'success');
            setTimeout(() => window.location.reload(), 2000);
          }, 1500);
        } else {
          errorMessage?.classList.add('show');
          const container = document.querySelector('.login-container');
          if (container) {
            container.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => (container.style.animation = ''), 500);
          }
        }

        submitBtn?.classList.remove('btn-loading');
        submitBtn.disabled = false;
      }, 2000);
    });
  }

  // Expose functions globally
  window.showForgotPassword = () =>
    window.showNotification('Password reset functionality - Coming Soon!', 'info');

  window.fillDemoCredentials = () => {
    document.getElementById('email').value = 'admin@easypark.com';
    document.getElementById('password').value = 'admin123';
  };

  window.showNotification = (message, type = 'success') => {
    const notification = document.createElement('div');
    notification.className = `notif ${type}`;
    notification.textContent = message;
    Object.assign(notification.style, {
      position: 'fixed',
      top: '30px',
      right: '30px',
      background: '#333',
      color: '#fff',
      padding: '16px 24px',
      borderRadius: '12px',
      zIndex: 1100,
    });
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
  };

  // Welcome message
  setTimeout(() => {
    window.showNotification('Welcome to EasyPark Admin Portal! Use Alt+D for demo credentials.', 'info');
  }, 2000);
};
