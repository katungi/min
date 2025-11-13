const browserUI = require('js/browserUI.js')

const pinnedTabs = {
  container: document.getElementById('pinned-tabs'),
  initialize: function () {
    // Create a default pinned tab for Google
    const googleTab = document.createElement('div')
    googleTab.className = 'pinned-tab'
    googleTab.innerHTML = `
      <img src="https://www.google.com/s2/favicons?domain=google.com" class="icon" />
      <span class="title">Google</span>
    `
    googleTab.addEventListener('click', function () {
      browserUI.addTab(tabs.add({ url: 'https://google.com' }), { enterEditMode: false })
    })
    pinnedTabs.container.appendChild(googleTab)
  }
}

module.exports = pinnedTabs
