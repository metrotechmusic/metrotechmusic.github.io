// Share buttons: the phone's share sheet when there is one, otherwise copy the link.
(function () {
  var toast = document.querySelector('.toast'), timer;
  function say(text) {
    toast.textContent = text;
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('on'); }, 3000);
  }
  function copy(url) {
    if (!navigator.clipboard) { say(url); return; }
    navigator.clipboard.writeText(url).then(
      function () { say('Link copied'); },
      function () { say(url); }
    );
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-share]');
    if (!b) return;
    var url = b.dataset.share;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      navigator.share({ title: b.dataset.title, url: url }).catch(function (err) {
        if (err.name !== 'AbortError') copy(url);
      });
    } else copy(url);
  });
})();
