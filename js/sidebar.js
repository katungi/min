const webviews = require('webviews.js')
const urlParser = require('util/urlParser.js')
const browserUI = require('browserUI.js')

const SIDEBAR_WIDTH = 200

const sidebar = {
  container: document.getElementById('sidebar'),
  toggleButton: document.getElementById('sidebar-toggle-button'),
  tabsContainer: document.getElementById('tabs-inner'),
  tabElementMap: {},
  isOpen: true,
  initialize: function () {
    // Set initial left margin for webviews to account for sidebar
    webviews.viewMargins[3] = SIDEBAR_WIDTH
    
    sidebar.toggleButton.addEventListener('click', function () {
      sidebar.toggle()
    })

    // Tab rendering is handled by tabBar.js (which populates #tabs-inner)
    // Sidebar only manages visibility toggle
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
