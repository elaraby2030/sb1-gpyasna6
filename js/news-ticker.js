// News Ticker Functionality
document.addEventListener('DOMContentLoaded', function() {
  const ticker = document.getElementById('breaking-news-ticker');
  
  if (!ticker) return;
  
  // Clone ticker items to create a continuous loop
  const tickerItems = ticker.innerHTML;
  ticker.innerHTML = tickerItems + tickerItems;
  
  // Add animation pause on hover
  ticker.addEventListener('mouseenter', function() {
    ticker.style.animationPlayState = 'paused';
  });
  
  ticker.addEventListener('mouseleave', function() {
    ticker.style.animationPlayState = 'running';
  });
  
  // Adjust animation duration based on content length
  const tickerWidth = ticker.scrollWidth / 2; // Divide by 2 because we duplicated the content
  const duration = tickerWidth / 100; // 100px per second
  
  // Set animation duration (minimum 10 seconds, maximum 30 seconds)
  const animationDuration = Math.max(10, Math.min(duration, 30));
  ticker.style.animation = `ticker ${animationDuration}s linear infinite`;
  
  // Touch events for mobile devices
  let touchStartX = 0;
  let touchEndX = 0;
  
  ticker.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
    ticker.style.animationPlayState = 'paused';
  }, { passive: true });
  
  ticker.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    ticker.style.animationPlayState = 'running';
    
    // If user swiped, adjust the ticker position
    if (Math.abs(touchStartX - touchEndX) > 50) {
      const currentLeft = parseFloat(getComputedStyle(ticker).left) || 0;
      
      if (touchEndX < touchStartX) {
        // Swipe left, move ticker left
        ticker.style.left = `${currentLeft - 100}px`;
      } else {
        // Swipe right, move ticker right
        ticker.style.left = `${currentLeft + 100}px`;
      }
      
      // Animate back to normal after manual adjustment
      setTimeout(() => {
        ticker.style.transition = 'none';
        ticker.style.left = '';
        setTimeout(() => {
          ticker.style.transition = '';
        }, 50);
      }, 500);
    }
  }, { passive: true });
});