// Sports Page Specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
  // Sports category tabs
  const tabLinks = document.querySelectorAll('.tab-links li a');
  
  tabLinks.forEach(tab => {
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Remove active class from all tabs
      tabLinks.forEach(t => {
        t.parentElement.classList.remove('active');
      });
      
      // Add active class to clicked tab
      this.parentElement.classList.add('active');
      
      // Get the category from the href
      const category = this.getAttribute('href').substring(1);
      
      if (category === 'all') {
        // Show all news items
        document.querySelectorAll('.news-card').forEach(card => {
          card.style.display = 'block';
        });
      } else {
        // Filter news items by category
        document.querySelectorAll('.news-card').forEach(card => {
          const cardCategory = card.querySelector('.category').textContent.toLowerCase();
          
          if (cardCategory.includes(category)) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      }
      
      // Scroll to the news section
      document.querySelector('.latest-sports-news').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
  
  // Match fixtures and stats tabs
  const statsTabs = document.querySelectorAll('.sports-stats .tab-button');
  
  statsTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      // Remove active class from all tabs and panes
      statsTabs.forEach(t => {
        t.classList.remove('active');
      });
      
      document.querySelectorAll('.sports-stats .tab-pane').forEach(pane => {
        pane.classList.remove('active');
      });
      
      // Add active class to clicked tab
      this.classList.add('active');
      
      // Show corresponding tab pane
      const tabId = this.getAttribute('data-tab');
      document.getElementById(tabId).classList.add('active');
    });
  });
  
  // Team comparison functionality for upcoming matches
  const matchItems = document.querySelectorAll('.match-item');
  
  matchItems.forEach(match => {
    match.addEventListener('click', function() {
      // Normally would show a detailed comparison
      // For this demo, just add a highlight effect
      this.style.backgroundColor = 'rgba(37, 99, 235, 0.05)';
      this.style.transform = 'scale(1.02)';
      this.style.transition = 'all 0.3s ease';
      
      setTimeout(() => {
        this.style.backgroundColor = '';
        this.style.transform = '';
      }, 500);
    });
  });
  
  // Lazy loading for team logos
  const teamLogos = document.querySelectorAll('.team-logo');
  
  if ('IntersectionObserver' in window) {
    const lazyImageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          observer.unobserve(img);
        }
      });
    });
    
    teamLogos.forEach(img => {
      lazyImageObserver.observe(img);
    });
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    teamLogos.forEach(img => {
      img.src = img.dataset.src || img.src;
    });
  }
});