(function () {
  // legend toggle (demo mode)
  var lb=document.getElementById('toggle-add');
  if(lb){
    try{if(localStorage.getItem('onlyOrig')==='1'){document.body.classList.add('only-orig');}}catch(e){}
    var sync=function(){var on=document.body.classList.contains('only-orig');lb.textContent=on?'Zobrazit doplněný text':'Skrýt doplněný text';};
    sync();
    lb.addEventListener('click',function(){document.body.classList.toggle('only-orig');sync();try{localStorage.setItem('onlyOrig',document.body.classList.contains('only-orig')?'1':'0');}catch(e){}});
  }
  // mobile menu
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // request form
  var form = document.getElementById('request-form');
  if (!form) return;
  var msg = form.querySelector('.form-msg');
  var TO = 'dilna@autovalmont.cz';

  function show(type, text) {
    msg.className = 'form-msg ' + type;
    msg.textContent = text;
  }

  function mailtoFallback(data) {
    var lines = [
      'Jméno: ' + data.get('jmeno'),
      'Telefon: ' + data.get('telefon'),
      'E-mail: ' + (data.get('email') || ''),
      'Vůz: ' + (data.get('vuz') || ''),
      'SPZ: ' + (data.get('spz') || ''),
      'Služba: ' + (data.get('sluzba') || ''),
      'Program: ' + (data.get('program') || ''),
      'Termín: ' + (data.get('termin') || ''),
      '',
      data.get('zprava') || ''
    ];
    var url = 'mailto:' + TO + '?subject=' + encodeURIComponent('Žádost o termín – ' + data.get('jmeno')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    window.location.href = url;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.querySelector('.hp input').value) return; // honeypot
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var data = new FormData(form);
    var endpoint = form.getAttribute('data-endpoint') || '';
    var configured = endpoint && endpoint.indexOf('YOUR_FORM_ID') === -1;

    if (!configured) { mailtoFallback(data); show('ok', 'Otevírá se Váš e-mailový program se zprávou pro dílnu. Stačí ji odeslat.'); return; }

    var submit = form.querySelector('button[type=submit]');
    submit.disabled = true;
    fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (r.ok) { form.reset(); show('ok', 'Děkujeme, žádost jsme přijali. Ozveme se Vám.'); }
        else { throw new Error('bad'); }
      })
      .catch(function () { show('err', 'Odeslání se nepodařilo. Zavolejte prosím na +420 272 769 777 nebo napište na ' + TO + '.'); })
      .then(function () { submit.disabled = false; });
  });

  // min date = today
  var d = form.querySelector('input[type=date]');
  if (d) { d.min = new Date().toISOString().slice(0, 10); }
})();
