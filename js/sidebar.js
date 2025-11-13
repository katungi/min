const webviews = require('webviews.js')

const SIDEBAR_WIDTH = 200

const sidebar = {
  container: document.getElementById('sidebar'),
  toggleButton: document.getElementById('sidebar-toggle-button'),
  isOpen: true,
  initialize: function () {
    // Set initial left margin for webviews to account for sidebar
    webviews.viewMargins[3] = SIDEBAR_WIDTH
    
    sidebar.toggleButton.addEventListener('click', function () {
      sidebar.toggle()
    })
  },
  toggle: function () {
    sidebar.isOpen = !sidebar.isOpen
    if (sidebar.isOpen) {
      document.body.classList.remove('sidebar-hidden')
      // Restore left margin for webviews
      webviews.viewMargins[3] = SIDEBAR_WIDTH
    } else {
      document.body.classList.add('sidebar-hidden')
      // Remove left margin for webviews
      webviews.viewMargins[3] = 0
    }
    // Update webview bounds to reflect the new sidebar state
    webviews.resize()
  }
}

module.exports = sidebar
