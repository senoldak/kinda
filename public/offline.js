(function () {
  var lang = (navigator.language || '').toLowerCase();
  var copy = {
    tr: {
      title: 'İnternet bağlantısı yok',
      desc: 'Virdly şu an çevrimdışı. Bağlantın geri geldiğinde sayfayı yenileyebilirsin.',
      btn: 'Tekrar Dene',
      dir: 'ltr',
    },
    nb: {
      title: 'Ingen internettforbindelse',
      desc: 'Virdly er frakoblet akkurat nå. Prøv igjen når tilkoblingen er tilbake.',
      btn: 'Prøv igjen',
      dir: 'ltr',
    },
    ar: {
      title: 'لا يوجد اتصال بالإنترنت',
      desc: 'تطبيق Virdly غير متصل حالياً. يمكنك المحاولة مرة أخرى عند عودة الاتصال.',
      btn: 'أعد المحاولة',
      dir: 'rtl',
    },
  };
  var key =
    lang.indexOf('ar') === 0
      ? 'ar'
      : lang.indexOf('nb') === 0 || lang.indexOf('nn') === 0 || lang.indexOf('no') === 0
        ? 'nb'
        : 'tr';
  var c = copy[key];
  document.documentElement.lang = key;
  document.documentElement.dir = c.dir;
  var titleEl = document.getElementById('title');
  var descEl = document.getElementById('desc');
  var btn = document.getElementById('retry');
  if (titleEl) titleEl.textContent = c.title;
  if (descEl) descEl.textContent = c.desc;
  if (btn) {
    btn.textContent = c.btn;
    btn.addEventListener('click', function () {
      location.reload();
    });
  }
})();
