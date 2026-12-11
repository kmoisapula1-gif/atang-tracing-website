// Mobile navigation toggle — shows/hides the nav links as a dropdown
// below the 920px breakpoint, where the full link row no longer fits.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.hero-nav').forEach(function (nav) {
    var toggle = nav.querySelector('.nav-toggle');
    var links = nav.querySelector('.hero-navlinks');
    if (!toggle || !links) return;

    function closeMenu() {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) closeMenu();
    });
  });
});
