// Main JavaScript functionality

// Set current date
document.addEventListener('DOMContentLoaded', function() {
  // Current date in Arabic
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const arabicDate = today.toLocaleDateString('ar-SA', options);
  
  const dateElements = document.querySelectorAll('#current-date');
  dateElements.forEach(el => {
    el.textContent = arabicDate;
  });
  
  // Theme toggle functionality
  const themeSwitch = document.getElementById('theme-switch');
  const bodyElement = document.body;
  
  // Check if user has a preferred theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    bodyElement.classList.add('dark-theme');
    themeSwitch.querySelector('i').classList.remove('icon-moon');
    themeSwitch.querySelector('i').classList.add('icon-sun');
  }
  
  themeSwitch.addEventListener('click', function() {
    bodyElement.classList.toggle('dark-theme');
    
    const isDarkTheme = bodyElement.classList.contains('dark-theme');
    
    // Update icon
    if (isDarkTheme) {
      themeSwitch.querySelector('i').classList.remove('icon-moon');
      themeSwitch.querySelector('i').classList.add('icon-sun');
      localStorage.setItem('theme', 'dark');
    } else {
      themeSwitch.querySelector('i').classList.remove('icon-sun');
      themeSwitch.querySelector('i').classList.add('icon-moon');
      localStorage.setItem('theme', 'light');
    }
  });
  
  // Mobile menu toggle
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const searchForm = document.querySelector('.search-form');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      searchForm.classList.toggle('active');
      
      // Animate the hamburger icon
      const spans = menuToggle.querySelectorAll('span');
      menuToggle.classList.toggle('active');
      
      if (menuToggle.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }
  
  // Form validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      
      let isValid = true;
      
      // Simple validation
      if (nameInput.value.trim() === '') {
        showError(nameInput, 'الرجاء إدخال الاسم');
        isValid = false;
      } else {
        removeError(nameInput);
      }
      
      if (emailInput.value.trim() === '') {
        showError(emailInput, 'الرجاء إدخال البريد الإلكتروني');
        isValid = false;
      } else if (!isValidEmail(emailInput.value)) {
        showError(emailInput, 'الرجاء إدخال بريد إلكتروني صحيح');
        isValid = false;
      } else {
        removeError(emailInput);
      }
      
      if (messageInput.value.trim() === '') {
        showError(messageInput, 'الرجاء إدخال نص الرسالة');
        isValid = false;
      } else {
        removeError(messageInput);
      }
      
      if (isValid) {
        // Normally we would submit the form here
        // For demo purposes, just show a success message
        showFormSuccess(contactForm);
      }
    });
  }
  
  // Newsletter form
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const emailInput = form.querySelector('input[type="email"]');
      
      if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value)) {
        emailInput.style.borderColor = 'var(--error-color)';
        return;
      }
      
      // Show success
      const originalText = form.querySelector('button').textContent;
      form.querySelector('button').textContent = 'تم الاشتراك!';
      form.querySelector('button').style.backgroundColor = 'var(--success-color)';
      
      // Reset form
      emailInput.value = '';
      
      // Reset button after 3 seconds
      setTimeout(() => {
        form.querySelector('button').textContent = originalText;
        form.querySelector('button').style.backgroundColor = '';
      }, 3000);
    });
  });
  
  // Tab functionality
  const tabButtons = document.querySelectorAll('.tab-button');
  if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
        
        // Remove active class from all buttons and panes
        document.querySelectorAll('.tab-button').forEach(btn => {
          btn.classList.remove('active');
        });
        
        document.querySelectorAll('.tab-pane').forEach(pane => {
          pane.classList.remove('active');
        });
        
        // Add active class to the clicked button and corresponding pane
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
      });
    });
  }
});

// Helper functions
function isValidEmail(email) {
  const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
}

function showError(input, message) {
  input.style.borderColor = 'var(--error-color)';
  
  // Check if error message already exists
  const parent = input.parentElement;
  let errorMessage = parent.querySelector('.error-message');
  
  if (!errorMessage) {
    errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.style.color = 'var(--error-color)';
    errorMessage.style.fontSize = '0.8rem';
    errorMessage.style.marginTop = '5px';
    parent.appendChild(errorMessage);
  }
  
  errorMessage.textContent = message;
}

function removeError(input) {
  input.style.borderColor = 'var(--border-color)';
  
  const parent = input.parentElement;
  const errorMessage = parent.querySelector('.error-message');
  if (errorMessage) {
    parent.removeChild(errorMessage);
  }
}

function showFormSuccess(form) {
  // Hide the form
  form.style.display = 'none';
  
  // Create success message
  const successMessage = document.createElement('div');
  successMessage.className = 'success-message';
  successMessage.style.backgroundColor = 'var(--success-color)';
  successMessage.style.color = 'white';
  successMessage.style.padding = '20px';
  successMessage.style.borderRadius = '8px';
  successMessage.style.textAlign = 'center';
  
  successMessage.innerHTML = `
    <h3 style="margin-bottom: 10px;">تم إرسال رسالتك بنجاح!</h3>
    <p>سنقوم بالرد عليك في أقرب وقت ممكن.</p>
  `;
  
  // Add success message after the form
  form.parentNode.appendChild(successMessage);
  
  // Scroll to success message
  successMessage.scrollIntoView({ behavior: 'smooth' });
}