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

    // Listen to tab events
    tasks.on('tab-added', function (id) {
      sidebar.addTab(id)
    })

    tasks.on('tab-updated', function (id, key) {
      var updateKeys = ['title', 'url', 'favicon']
      if (updateKeys.includes(key)) {
        sidebar.updateTab(id)
      }
    })

    tasks.on('tab-selected', function (id) {
      sidebar.setActiveTab(id)
    })

    tasks.on('tab-destroyed', function (id) {
      sidebar.removeTab(id)
    })

    // Initial render
    sidebar.renderAllTabs()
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
  },
  createTabElement: function (tabData) {
    var tabEl = document.createElement('div')
    tabEl.className = 'sidebar-tab-item'
    tabEl.setAttribute('data-tab', tabData.id)
    tabEl.setAttribute('role', 'tab')
    tabEl.setAttribute('tabindex', '-1')

    // Create favicon/icon
    var iconContainer = document.createElement('div')
    iconContainer.className = 'sidebar-tab-icon'

    if (tabData.private) {
      var icon = document.createElement('i')
      icon.className = 'i carbon:view-off'
      iconContainer.appendChild(icon)
    } else if (tabData.favicon && tabData.favicon.url) {
      var favicon = document.createElement('img')
      favicon.className = 'sidebar-tab-favicon'
      favicon.src = tabData.favicon.url
      iconContainer.appendChild(favicon)
    } else {
      var icon = document.createElement('i')
      icon.className = 'i carbon:document'
      iconContainer.appendChild(icon)
    }

    tabEl.appendChild(iconContainer)

    // Create title container
    var titleEl = document.createElement('div')
    titleEl.className = 'sidebar-tab-title'
    
    var title = tabData.title || tabData.url || l('newTabLabel')
    titleEl.textContent = title.substring(0, 100)
    
    tabEl.appendChild(titleEl)

    // Handle click to switch tabs
    tabEl.addEventListener('click', function (e) {
      if (tabs.getSelected() !== tabData.id) {
        browserUI.switchToTab(tabData.id)
      }
    })

    return tabEl
  },
  updateTab: function (tabId) {
    var tabEl = sidebar.tabElementMap[tabId]
    if (!tabEl) return

    var tabData = tabs.get(tabId)
    if (!tabData) return

    // Update title
    var titleEl = tabEl.querySelector('.sidebar-tab-title')
    var title = tabData.title || tabData.url || l('newTabLabel')
    titleEl.textContent = title.substring(0, 100)

    // Update favicon
    var iconContainer = tabEl.querySelector('.sidebar-tab-icon')
    empty(iconContainer)

    if (tabData.private) {
      var icon = document.createElement('i')
      icon.className = 'i carbon:view-off'
      iconContainer.appendChild(icon)
    } else if (tabData.favicon && tabData.favicon.url) {
      var favicon = document.createElement('img')
      favicon.className = 'sidebar-tab-favicon'
      favicon.src = tabData.favicon.url
      iconContainer.appendChild(favicon)
    } else {
      var icon = document.createElement('i')
      icon.className = 'i carbon:document'
      iconContainer.appendChild(icon)
    }
  },
  addTab: function (tabId) {
    var tabData = tabs.get(tabId)
    if (!tabData) return

    var tabEl = sidebar.createTabElement(tabData)
    sidebar.tabsContainer.appendChild(tabEl)
    sidebar.tabElementMap[tabId] = tabEl

    if (tabs.getSelected() === tabId) {
      tabEl.classList.add('active')
    }
  },
  removeTab: function (tabId) {
    var tabEl = sidebar.tabElementMap[tabId]
    if (tabEl && tabEl.parentNode) {
      tabEl.parentNode.removeChild(tabEl)
      delete sidebar.tabElementMap[tabId]
    }
  },
  setActiveTab: function (tabId) {
    var activeTab = sidebar.tabsContainer.querySelector('.sidebar-tab-item.active')
    if (activeTab) {
      activeTab.classList.remove('active')
      activeTab.removeAttribute('aria-selected')
    }

    var tabEl = sidebar.tabElementMap[tabId]
    if (tabEl) {
      tabEl.classList.add('active')
      tabEl.setAttribute('aria-selected', 'true')
      
      requestAnimationFrame(function () {
        tabEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      })
    }
  },
  renderAllTabs: function () {
    empty(sidebar.tabsContainer)
    sidebar.tabElementMap = {}

    tabs.get().forEach(function (tab) {
      var tabEl = sidebar.createTabElement(tab)
      sidebar.tabsContainer.appendChild(tabEl)
      sidebar.tabElementMap[tab.id] = tabEl
    })

    if (tabs.getSelected()) {
      sidebar.setActiveTab(tabs.getSelected())
    }
  }
}

module.exports = sidebar
