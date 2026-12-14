$(function () {
  $('#year').text(new Date().getFullYear());

  // Dark mode, remembered across pages
  function setTheme(dark) {
    $('body').toggleClass('dark', dark);
    $('#themeBtn').text(dark ? 'Light mode' : 'Dark mode');
  }
  let saved = false;
  try { saved = localStorage.getItem('dark') === '1'; } catch (e) {}
  setTheme(saved);
  $('#themeBtn').on('click', function () {
    const dark = !$('body').hasClass('dark');
    setTheme(dark);
    try { localStorage.setItem('dark', dark ? '1' : '0'); } catch (e) {}
  });

  // Collapsible resume sections (mouse and keyboard)
  $('.toggle h2').attr({ tabindex: 0, role: 'button', 'aria-expanded': true })
    .on('click keydown', function (e) {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      const $section = $(this).parent().toggleClass('closed');
      $(this).attr('aria-expanded', !$section.hasClass('closed'));
      $(this).siblings().slideToggle(200);
    });

  $('.print').on('click', () => window.print());
  $('main').hide().fadeIn(400);
});
