const sidebar = {
  container: document.getElementById('sidebar'),
  toggleButton: document.getElementById('sidebar-toggle-button'),
  isOpen: true,
  initialize: function () {
    sidebar.toggleButton.addEventListener('click', function () {
      sidebar.toggle()
    })
  },
  toggle: function () {
    sidebar.isOpen = !sidebar.isOpen
    if (sidebar.isOpen) {
      document.body.classList.remove('sidebar-hidden')
    } else {
      document.body.classList.add('sidebar-hidden')
    }
  }
}

module.exports = sidebar
