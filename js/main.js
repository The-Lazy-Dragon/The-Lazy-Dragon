(function () {
  var buttons = document.querySelectorAll('.filters button');
  var items = document.querySelectorAll('.project');
  var count = document.getElementById('count');

  function apply(kind) {
    var shown = 0;
    items.forEach(function (li) {
      var match = kind === 'all' || li.dataset.kind === kind;
      li.hidden = !match;
      if (match) shown++;
    });
    count.textContent = shown + (shown === 1 ? ' project shown' : ' projects shown');
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      apply(b.dataset.kind);
    });
  });
  apply('all');
})();
