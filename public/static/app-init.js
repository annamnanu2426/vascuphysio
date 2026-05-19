// VascuPhysio — Entry Point
// Part 4: PWA, Service Worker registration, App initialization

'use strict';

// Initialize the app when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  App.init();
  // After first render, bind page events
  setTimeout(() => App.bindPageEvents(), 100);
});

// Handle browser back/forward
window.addEventListener('popstate', function(e) {
  if (e.state && e.state.page) {
    App.state.currentPage = e.state.page;
    App.render();
  }
});
