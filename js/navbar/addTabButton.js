var browserUI = require('browserUI.js')

function initialize () {
  var addTabButton = document.getElementById('add-tab-button')
  
  if (addTabButton) {
    addTabButton.addEventListener('click', function (e) {
      e.preventDefault()
      e.stopPropagation()
      try {
        browserUI.addTab()
      } catch (error) {
        console.error('Error adding tab:', error)
      }
    })
  }
}

module.exports = { initialize }
