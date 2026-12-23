$(function () {
  // Click a project title (or press Enter) to show or hide its description
  $('.toggle').attr('tabindex', 0).on('click keydown', function (e) {
    if (e.type === 'click' || e.key === 'Enter') $(this).next('p').slideToggle();
  });

  // Print button
  $('#print').on('click', () => window.print());
});


