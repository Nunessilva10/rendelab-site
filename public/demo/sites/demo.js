// Barra de aviso e respostas dos botões das demos de site da Rendelab. Nenhum dado sai do navegador.
(function () {
  if (self !== top) return;
  var nome = document.title.split('|')[0].trim();
  var st = document.createElement('style');
  st.textContent = '.rl-b{position:relative;z-index:99;display:flex;gap:.4rem 1.2rem;align-items:center;justify-content:space-between;background:#0E1116;color:#F4F4EF;font:500 14px/1.3 system-ui,sans-serif;padding:9px 16px}.rl-b a{color:#F4F4EF;text-decoration:underline;text-underline-offset:3px}.rl-b a.q{background:#2BE38A;color:#0E1116;font-weight:700;text-decoration:none;padding:9px 14px;border-radius:99px;white-space:nowrap}.rl-t{position:fixed;left:50%;bottom:24px;transform:translate(-50%,90px);opacity:0;z-index:100;background:#0E1116;color:#F4F4EF;font:500 15px/1.4 system-ui,sans-serif;padding:14px 20px;border-radius:14px;width:max-content;max-width:min(88vw,420px);transition:transform .35s,opacity .35s;pointer-events:none}.rl-t.on{transform:translate(-50%,0);opacity:1}@media(max-width:640px){.rl-b span i{display:none}}';
  document.head.appendChild(st);
  var b = document.createElement('div'); b.className = 'rl-b';
  b.innerHTML = '<a href="/servicos/sites/#demos">Voltar</a><span>Demonstração<i style="font-style:normal"> da Rendelab. O negócio é inventado.</i></span><a class="q" target="_blank" rel="noopener" href="https://wa.me/5581995126476?text=' + encodeURIComponent('Oi! Vi a demo "' + nome + '" no site da Rendelab e quero um site assim.') + '">Quero um assim</a>';
  document.body.prepend(b);
  var t = document.createElement('div'); t.className = 'rl-t'; t.setAttribute('role', 'status'); document.body.append(t);
  var k; window.avisa = function (m) { t.textContent = m; t.classList.add('on'); clearTimeout(k); k = setTimeout(function () { t.classList.remove('on'); }, 3600); };
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-wa]'); if (!a) return; e.preventDefault(); avisa(a.dataset.wa || 'No site de verdade, aqui abre o WhatsApp do negócio com a mensagem pronta.'); });
})();
