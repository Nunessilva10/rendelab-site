(()=>{const k=document.getElementById("jc"),l={instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',facebook:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M14 8h-1.5A2.5 2.5 0 0 0 10 10.5V21"/><path d="M8 14h6"/></svg>',google:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 12h9"/><path d="M17.5 6.8A8.5 8.5 0 1 0 20 15"/></svg>',whatsapp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4A8 8 0 1 1 8.6 19L4 20Z"/><path d="M9.5 9.5c.3 2 2.4 4.2 4.5 4.5l1.3-1.1 2 .8-.6 1.5c-.4.7-1.4 1-2.4.8-3-.7-5.6-3.3-6.3-6.3-.2-1 .1-2 .8-2.4L10.3 7l.8 2-1.6.5Z"/></svg>',coracao:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7-4.5-9-8.8C1.4 8.3 3.8 5 7.3 5c2 0 3.7 1.1 4.7 2.7C13 6.1 14.7 5 16.7 5 20.2 5 22.6 8.3 21 11.7c-2 4.3-9 8.8-9 8.8Z"/></svg>',salvar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4.2L5 21V5a1 1 0 0 1 1-1Z"/></svg>',enviar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13"/><path d="m13 6 6 6-6 6"/></svg>',site:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',loja:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h16v10H4z"/><path d="M3 10l2-5h14l2 5"/><path d="M9 20v-6h6v6"/></svg>'},E={organico:{subEtapas:["Descobre no feed","Olha o perfil","Chama no WhatsApp","Paga no balcão","Compra de novo","Traz uma amiga"],etapas:[{titulo:"1. Conhecer",agencia:"Post que responde à dúvida de quem ainda não segue você.",camila:"<strong>Na tela da Camila:</strong> ela rola o feed do Instagram, para num post sobre café amargo, curte e salva.",redes:[["instagram","Instagram"]],hora:"09:14",topoEscuro:!1,duracao:6200,rodar:aa},{titulo:"2. Confiar",agencia:"Perfil organizado com bio clara, destaques e prova de quem já foi.",camila:"<strong>Na tela da Camila:</strong> ela abre o perfil do Café Serra Clara, lê um comentário real e toca em Seguir.",redes:[["instagram","Instagram"]],hora:"09:16",topoEscuro:!1,duracao:6200,rodar:sa},{titulo:"3. Entrar em contato",agencia:"Atalho direto do perfil para o WhatsApp, com resposta rápida na conversa.",camila:"<strong>Na tela da Camila:</strong> ela toca no botão da bio, envia a dúvida no WhatsApp e recebe resposta na hora.",redes:[["whatsapp","WhatsApp"]],hora:"09:18",topoEscuro:!0,duracao:6400,rodar:ea},{titulo:"4. Comprar",agencia:"Atendimento que tira a dúvida e leva o cliente até o balcão.",camila:"<strong>Na tela da Camila:</strong> com a mesa confirmada, ela vai à cafeteria e paga o pedido no balcão.",redes:[["loja","Balcão"]],hora:"10:22",topoEscuro:!0,duracao:6e3,rodar:a=>O(a,"Sábado, 10h")},{titulo:"5. Voltar",agencia:"Conteúdo frequente que lembra quem já comprou de voltar.",camila:"<strong>Dias depois:</strong> Camila vê um story de lote novo, responde na hora e volta à cafeteria.",redes:[["instagram","Instagram"]],hora:"16:40",topoEscuro:!0,duracao:6400,rodar:ra},{titulo:"6. Indicar",agencia:"Pedido de avaliação na hora certa e um motivo para chamar os amigos.",camila:"<strong>No dia seguinte:</strong> a cafeteria pede uma avaliação. Camila dá a nota no Google e indica o café para a Bianca.",redes:[["google","Google"],["whatsapp","WhatsApp"]],hora:"18:05",topoEscuro:!1,duracao:11200,rodar:R}]},pago:{subEtapas:["Vê o anúncio","Entra no site","Chama no WhatsApp","Paga no balcão","Compra de novo","Traz uma amiga"],etapas:[{titulo:"1. Conhecer",agencia:"Anúncio certo para quem está por perto e pronto para conhecer você.",camila:"<strong>Na tela da Camila:</strong> aparece um anúncio com a etiqueta Patrocinado. Pode vir de Instagram, Facebook ou Google.",redes:[["instagram","Instagram"],["facebook","Facebook"],["google","Google"]],hora:"08:42",topoEscuro:!1,duracao:6400,rodar:oa},{titulo:"2. Confiar",agencia:"Página rápida com fotos reais, cardápio, avaliações e endereço.",camila:"<strong>Na tela da Camila:</strong> ao tocar no anúncio, ela cai no site com fotos, cardápio, notas e endereço.",redes:[["site","Site da cafeteria"]],hora:"08:43",topoEscuro:!1,duracao:6400,rodar:ta},{titulo:"3. Entrar em contato",agencia:"Conversa pronta no WhatsApp para responder na hora sem perder o interesse.",camila:"<strong>Na tela da Camila:</strong> ela toca em Chamar no WhatsApp, pergunta pela mesa de sábado e recebe resposta imediata.",redes:[["whatsapp","WhatsApp"]],hora:"08:45",topoEscuro:!0,duracao:6400,rodar:ia},{titulo:"4. Comprar",agencia:"Confirmação simples que transforma o clique do anúncio em venda real.",camila:"<strong>Na tela da Camila:</strong> mesa confirmada para sábado e o pedido pago no balcão.",redes:[["loja","Balcão"]],hora:"10:35",topoEscuro:!0,duracao:6e3,rodar:a=>O(a,"Sábado, 10h30")},{titulo:"5. Voltar",agencia:"Campanha só para quem já comprou, com um motivo para voltar.",camila:"<strong>Dias depois:</strong> Camila recebe uma oferta para quem já comprou, responde e volta à cafeteria.",redes:[["instagram","Instagram"],["facebook","Facebook"],["google","Google"]],hora:"11:15",topoEscuro:!0,duracao:6400,rodar:na},{titulo:"6. Indicar",agencia:"Pedido de avaliação na hora certa e um motivo para chamar os amigos.",camila:"<strong>No dia seguinte:</strong> a cafeteria pede uma avaliação. Camila dá a nota no Google e indica o café para a Bianca.",redes:[["google","Google"],["whatsapp","WhatsApp"]],hora:"18:05",topoEscuro:!1,duracao:11200,rodar:R}]}},u=document.getElementById("telas-camada"),S=document.getElementById("tela-moldura"),h=document.getElementById("dedo"),X=document.getElementById("relogio-celular"),I=document.getElementById("btn-organico"),z=document.getElementById("btn-pago"),q=document.getElementById("btn-pausar"),_=document.getElementById("btn-recomecar"),L=document.getElementById("info-bloco"),V=document.getElementById("etapa-numero"),U=document.getElementById("etapa-redes"),T=document.getElementById("etapa-titulo"),M=document.getElementById("etapa-agencia"),H=document.getElementById("camila-nota"),x=document.getElementById("barra-tempo-fill"),Q=document.getElementById("quads-funil"),Z=document.getElementById("funil-lista"),Y=document.getElementById("funil-retorno"),g=Array.from(document.querySelectorAll(".degrau")),p=window.matchMedia("(prefers-reduced-motion: reduce)").matches,A=Symbol("FIM"),e={modo:k.dataset.modo==="pago"?"pago":"organico",etapa:0,pausa:!1,visivel:!1,vez:0,rapido:!1,animBarra:null,animFundoDegrau:null,timerInfo:null};function c(a){const s=document.createElement("div");return s.innerHTML=a.trim(),s.firstElementChild}const J=a=>new Promise(s=>setTimeout(s,a));async function r(a,s){if(s!==e.vez)throw A;if(e.rapido)return;let o=0,t=performance.now();for(;o<a;){if(await J(32),s!==e.vez)throw A;const i=performance.now();!e.pausa&&e.visivel&&(o+=i-t),t=i}}function K(){h.classList.remove("visivel","tocando")}async function v(a,s,o=550){const t=typeof a=="string"?u.lastElementChild?.querySelector(a):a;if(!t)return;if(e.rapido||p){t.classList.add("apertado");return}const i=S.getBoundingClientRect(),n=t.getBoundingClientRect(),d=n.left-i.left+n.width*.52,f=n.top-i.top+n.height*.52;h.style.transform=`translate(${d}px, ${f}px)`,h.classList.add("visivel"),await r(o,s),h.classList.add("tocando"),t.classList.add("apertado"),await r(360,s),t.classList.remove("apertado"),h.classList.remove("tocando","visivel")}async function b(a,s,o,t=34){if(a){if(e.rapido||p){a.textContent=s;return}for(let i=1;i<=s.length;i+=2)a.textContent=s.slice(0,i+1),await r(t,o);a.textContent=s}}function m(a,s=!0){const o=u.lastElementChild;u.appendChild(a),s&&!e.rapido&&!p?(a.classList.add("tela-entra"),o&&setTimeout(()=>{o.parentNode===u&&u.lastElementChild!==o&&o.remove()},480)):o&&o!==a&&o.remove()}function $(){const a=e.pausa||!e.visivel?"pause":"play";[e.animBarra,e.animFundoDegrau].forEach(s=>{s&&s.playState!=="finished"&&s[a]()}),u.querySelectorAll("*").forEach(s=>{s.getAnimations().forEach(o=>{o.playState!=="finished"&&o[a]()})})}function B(){I.setAttribute("aria-pressed",String(e.modo==="organico")),z.setAttribute("aria-pressed",String(e.modo==="pago")),q.setAttribute("aria-pressed",String(e.pausa)),q.textContent=e.pausa?"Continuar":"Pausar",p&&(q.hidden=!0)}function P(a,s=!1){const o=E[e.modo],t=o.etapas[a];if(X.textContent=t.hora,S.classList.toggle("topo-escuro",t.topoEscuro),V.textContent=`Etapa ${a+1} de 6`,U.innerHTML=t.redes.map(([i,n])=>`<span class="rede-pill">${l[i]}<span>${n}</span></span>`).join(""),clearTimeout(e.timerInfo),!e.rapido&&!p){const i=e.vez;L.classList.add("trocando"),e.timerInfo=setTimeout(()=>{i===e.vez&&(T.textContent=t.titulo,M.textContent=t.agencia,L.classList.remove("trocando"))},140)}else L.classList.remove("trocando"),T.textContent=t.titulo,M.textContent=t.agencia;if(H.innerHTML=t.camila,o.subEtapas.forEach((i,n)=>{const d=document.getElementById(`sub-${n}`);d&&(d.textContent=i)}),e.animBarra&&e.animBarra.cancel(),e.animFundoDegrau&&e.animFundoDegrau.cancel(),g.forEach((i,n)=>{i.setAttribute("aria-pressed",String(n===a));const d=i.querySelector(".degrau-fill");n<a?(i.dataset.estado="concluido",d.style.transform="scaleX(1)"):n===a?(i.dataset.estado=s?"concluido":"ativo",d.style.transform=s?"scaleX(1)":"scaleX(0)"):(i.dataset.estado="pendente",d.style.transform="scaleX(0)")}),Q.classList.toggle("visivel",a>=3),Y.classList.toggle("ativo",a===5),Z.classList.toggle("volta-ativa",a===5),s||p)x.style.transform="scaleX(1)";else{x.style.transform="scaleX(0)",e.animBarra=x.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:t.duracao,easing:"linear",fill:"forwards"});const i=g[a].querySelector(".degrau-fill");e.animFundoDegrau=i.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:t.duracao,easing:"linear",fill:"forwards"}),(e.pausa||!e.visivel)&&(e.animBarra.pause(),e.animFundoDegrau.pause())}}async function aa(a){const s=c(`
        <div class="tela">
          <div class="app-topo">
            <span class="app-marca">${l.instagram}<span>Instagram</span></span>
            <span class="app-sub">Para você</span>
          </div>
          <div class="feed-lista">
            <div class="feed-trilho">
              <div class="post-anterior">
                <div class="post-anterior-foto"></div>
                <strong>@luzia.casa</strong> · Manhã tranquila na varanda
              </div>
              <article class="post-card">
                <div class="post-cabecalho">
                  <div class="post-autor">
                    <img class="post-avatar" src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
                    <div>
                      <div class="post-nome">cafeserraclara</div>
                      <div class="post-local">Cafeteria artesanal</div>
                    </div>
                  </div>
                </div>
                <div class="post-foto-wrap">
                  <img src="/demo/sites/cafe/img/coando.webp" alt="Café sendo coado na hora">
                </div>
                <div class="post-acoes">
                  <div class="post-acoes-esq">
                    <span class="icon-btn btn-curtir">${l.coracao}<span class="qtd-curtidas">141</span></span>
                  </div>
                  <span class="icon-btn btn-salvar">${l.salvar}<span>Salvar</span></span>
                </div>
                <div class="post-texto">
                  <h4 class="post-titulo">3 erros que deixam seu café amargo</h4>
                  <p class="post-legenda">Água fervendo demais, moagem errada e filtro sem escaldar.</p>
                </div>
              </article>
            </div>
            <div class="toast-salvo"><span>Salvo na sua coleção</span><span>✓</span></div>
          </div>
        </div>
      `);m(s,!1);const o=s.querySelector(".feed-trilho"),t=s.querySelector(".btn-curtir"),i=s.querySelector(".qtd-curtidas"),n=s.querySelector(".btn-salvar"),d=s.querySelector(".toast-salvo");if(e.rapido||p){o.style.transform="translateY(-136px)",t.classList.add("curtido"),i.textContent="142",n.classList.add("salvo"),d.classList.add("visivel");return}await r(550,a),o.style.transform="translateY(-136px)",await r(1850,a),await v(t,a,500),t.classList.add("curtido"),i.textContent="142",await r(950,a),await v(n,a,500),n.classList.add("salvo"),d.classList.add("visivel"),await r(1400,a)}async function sa(a){const s=c(`
        <div class="tela">
          <div class="app-topo">
            <span class="app-marca">${l.instagram}<span>Instagram</span></span>
            <span class="app-sub">@cafeserraclara</span>
          </div>
          <div class="perfil-corpo">
            <div class="perfil-cabecalho">
              <img class="perfil-avatar" src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
              <div class="perfil-dados">
                <h4>Café Serra Clara</h4>
                <p>Cafés especiais e brunch · Centro</p>
              </div>
            </div>
            <p class="perfil-bio">Coado na hora, grãos da serra e pão quente.<br>Terça a domingo, 8h às 19h.</p>
            <div class="perfil-botoes">
              <span class="btn-seguir">Seguir</span>
              <span class="btn-bio-zap">${l.whatsapp}<span>WhatsApp</span></span>
            </div>
            <div class="destaques">
              <div class="destaque-item"><img src="/demo/sites/cafe/img/o1.webp" alt="Origem"><span>Origem</span></div>
              <div class="destaque-item"><img src="/demo/sites/cafe/img/o2.webp" alt="Serra"><span>Serra</span></div>
              <div class="destaque-item"><img src="/demo/sites/cafe/img/o3.webp" alt="Torra"><span>Torra</span></div>
            </div>
            <div class="grade-fotos">
              <img src="/demo/sites/cafe/img/coando.webp" alt="Coado">
              <img src="/demo/sites/cafe/img/o4.webp" alt="Xícara">
              <img src="/demo/sites/cafe/img/o2.webp" alt="Secagem">
            </div>
            <div class="comentario-prova">
              <strong>@juliana.m:</strong> Melhor coado e pão de queijo da cidade. Atendimento sempre acolhedor.
            </div>
          </div>
        </div>
      `);m(s,!0);const o=s.querySelector(".btn-seguir");if(e.rapido||p){o.classList.add("seguindo"),o.textContent="Seguindo ✓";return}await r(2700,a),await v(o,a,550),o.classList.add("seguindo"),o.textContent="Seguindo ✓",await r(2100,a)}async function ea(a){if(!e.rapido&&!p){const s=c(`
          <div class="tela">
            <div class="app-topo">
              <span class="app-marca">${l.instagram}<span>Instagram</span></span>
              <span class="app-sub">@cafeserraclara</span>
            </div>
            <div class="perfil-corpo">
              <div class="perfil-cabecalho">
                <img class="perfil-avatar" src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
                <div class="perfil-dados">
                  <h4>Café Serra Clara</h4>
                  <p>Cafés especiais e brunch · Centro</p>
                </div>
              </div>
              <p class="perfil-bio">Coado na hora, grãos da serra e pão quente.<br>Terça a domingo, 8h às 19h.</p>
              <div class="perfil-botoes">
                <span class="btn-seguir seguindo">Seguindo ✓</span>
                <span class="btn-bio-zap">${l.whatsapp}<span>WhatsApp</span></span>
              </div>
              <div class="destaques">
                <div class="destaque-item"><img src="/demo/sites/cafe/img/o1.webp" alt="Origem"><span>Origem</span></div>
                <div class="destaque-item"><img src="/demo/sites/cafe/img/o2.webp" alt="Serra"><span>Serra</span></div>
                <div class="destaque-item"><img src="/demo/sites/cafe/img/o3.webp" alt="Torra"><span>Torra</span></div>
              </div>
              <div class="grade-fotos">
                <img src="/demo/sites/cafe/img/coando.webp" alt="Coado">
                <img src="/demo/sites/cafe/img/o4.webp" alt="Xícara">
                <img src="/demo/sites/cafe/img/o2.webp" alt="Secagem">
              </div>
            </div>
          </div>
        `);m(s,!1),await r(400,a),await v(s.querySelector(".btn-bio-zap"),a,500)}await j(a,"Oi! Vi o post de vocês. Têm mesa para sábado?","Oi, Camila! Temos mesa sim para sábado de manhã. Posso reservar para vocês?",!0)}async function oa(a){const s=c(`
        <div class="tela">
          <div class="app-topo">
            <span class="app-marca">${l.instagram}<span>Anúncio</span></span>
            <span class="tag-patrocinado">Patrocinado</span>
          </div>
          <div class="origens-ad">
            <span class="origens-label">Pode chegar por estas redes:</span>
            <div class="origens-lista">
              <span class="origem-chip ativa">${l.instagram}<span>Instagram</span></span>
              <span class="origem-chip">${l.facebook}<span>Facebook</span></span>
              <span class="origem-chip">${l.google}<span>Google</span></span>
            </div>
          </div>
          <div class="feed-lista">
            <div class="post-card">
              <div class="post-cabecalho">
                <div class="post-autor">
                  <img class="post-avatar" src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
                  <div>
                    <div class="post-nome">Café Serra Clara</div>
                    <div class="post-local">Patrocinado · Perto de você</div>
                  </div>
                </div>
              </div>
              <div class="post-foto-wrap" style="height: 158px;">
                <img src="/demo/sites/cafe/img/o4.webp" alt="Café da manhã na mesa de madeira">
              </div>
              <div class="post-texto" style="padding-top: 10px;">
                <h4 class="post-titulo">Café da manhã completo perto de você</h4>
                <p class="post-legenda">Coado na hora, pão artesanal e ambiente tranquilo para começar o dia.</p>
              </div>
              <div class="cta-ad">
                <span>Ver cardápio e local</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      `);m(s,!1);const o=Array.from(s.querySelectorAll(".origem-chip")),t=s.querySelector(".cta-ad");if(e.rapido||p){o.forEach(i=>i.classList.add("ativa"));return}await r(1350,a),o[0].classList.remove("ativa"),o[1].classList.add("ativa"),await r(1350,a),o[1].classList.remove("ativa"),o[2].classList.add("ativa"),await r(1250,a),o.forEach(i=>i.classList.add("ativa")),await v(t,a,550),await r(1100,a)}async function ta(a){const s=c(`
        <div class="tela">
          <div class="browser-bar">
            <div class="url-pill">${l.google}<span>cafeserraclara.com.br</span></div>
          </div>
          <div class="site-janela">
            <div class="site-trilho">
              <div class="site-hero">
                <img src="/demo/sites/cafe/img/coando.webp" alt="Café Serra Clara">
              </div>
              <div class="site-hero-faixa">
                <h4>Café Serra Clara</h4>
                <p>Cafeteria artesanal no Centro · Ter a dom, 8h às 19h</p>
              </div>
              <div class="site-sec">
                <h5 class="site-sec-titulo">Cardápio</h5>
                <div class="cardapio-lista">
                  <div class="cardapio-item">
                    <img src="/demo/sites/cafe/img/o4.webp" alt="Café da manhã completo">
                    <div class="cardapio-item-txt">
                      <strong>Café da manhã completo</strong>
                      <span>Coado, pão na chapa e frutas · R$ 38</span>
                    </div>
                  </div>
                  <div class="cardapio-item">
                    <img src="/demo/sites/cafe/img/p1.webp" alt="Pacote café serra" style="object-fit: contain; background: #fff;">
                    <div class="cardapio-item-txt">
                      <strong>Grãos da Serra · 250 g</strong>
                      <span>Torra média doce para levar · R$ 42</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="site-sec">
                <h5 class="site-sec-titulo">Avaliações</h5>
                <div class="avaliacao-card">
                  <div class="estrelas" aria-label="Cinco estrelas">★★★★★</div>
                  "Café cheiroso, mesa confortável e atendimento muito atencioso." Por Marcos R.
                </div>
              </div>
              <div class="site-sec">
                <h5 class="site-sec-titulo">Endereço</h5>
                <div class="endereco-card">Rua das Palmeiras, 184 · Centro</div>
              </div>
            </div>
            <div class="site-cta-fixo">${l.whatsapp}<span>Chamar no WhatsApp</span></div>
          </div>
        </div>
      `);m(s,!0);const o=s.querySelector(".site-trilho"),t=s.querySelector(".site-cta-fixo");if(e.rapido||p){o.style.transform="translateY(-195px)";return}await r(1350,a),o.style.transform="translateY(-195px)",await r(2400,a),await v(t,a,550),await r(1150,a)}async function ia(a){await j(a,"Oi! Vi o anúncio de vocês. Têm mesa para sábado?","Oi, Camila! Temos mesa disponível sim. Prefere às 9h30 ou às 10h30?",!1)}async function j(a,s,o,t=!1){const i=c(`
        <div class="tela zap-tela">
          <div class="zap-topo">
            <img src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
            <div class="zap-topo-info">
              <strong>Café Serra Clara</strong>
              <span>responde na hora</span>
            </div>
            <span class="zap-marca">${l.whatsapp}<span>WhatsApp</span></span>
          </div>
          <div class="zap-conversa"></div>
          <div class="zap-rodape">
            <div class="zap-input">Mensagem</div>
            <div class="zap-enviar">${l.enviar}</div>
          </div>
        </div>
      `);m(i,!0);const n=i.querySelector(".zap-conversa"),d=i.querySelector(".zap-input"),f=i.querySelector(".zap-enviar");if(e.rapido||p){n.appendChild(c(`<p class="bolha cliente">${s}<span class="zap-check">✓✓</span></p>`)),n.appendChild(c(`<p class="bolha loja">${o}</p>`));return}await r(t?500:750,a),d.classList.add("ativo"),await b(d,s,a,t?28:34),await v(f,a,320),d.classList.remove("ativo"),d.textContent="Mensagem",n.appendChild(c(`<p class="bolha cliente">${s}<span class="zap-check">✓✓</span></p>`)),await r(480,a);const w=c('<div class="digitando-dots"><i></i><i></i><i></i></div>');n.appendChild(w),await r(1e3,a),w.remove(),n.appendChild(c(`<p class="bolha loja">${o}</p>`)),await r(1600,a)}async function O(a,s="Sábado, 10h"){const o=c(`
        <div class="tela balcao-tela">
          <div class="balcao-etiqueta">
            <span>Mesa confirmada · ${s}</span>
          </div>
          <div class="balcao-foto">
            <img src="/demo/sites/cafe/img/o4.webp" alt="Xícara de café na mesa">
          </div>
          <div class="balcao-recibo">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h4>Pedido pago no balcão</h4>
              <div class="quads-marca" id="quads-tela">
                <i class="quad-marca"></i>
                <i class="quad-marca"></i>
                <i class="quad-marca"></i>
              </div>
            </div>
            <div class="recibo-linha"><span>2 cafés coados da serra</span><span>R$ 24,00</span></div>
            <div class="recibo-linha"><span>2 pães de queijo na chapa</span><span>R$ 24,00</span></div>
            <div class="recibo-total"><span>Total pago no balcão</span><span>R$ 48,00</span></div>
          </div>
          <div class="selo-pago">
            <span>Bom café, Camila!</span>
            <span class="quads-marca visivel">
              <i class="quad-marca"></i>
              <i class="quad-marca"></i>
              <i class="quad-marca"></i>
            </span>
          </div>
        </div>
      `);m(o,!0);const t=o.querySelector(".selo-pago"),i=o.querySelector("#quads-tela");if(e.rapido||p){t.classList.add("visivel"),i.classList.add("visivel");return}await r(1600,a),i.classList.add("visivel"),await r(650,a),t.classList.add("visivel"),await r(2800,a)}async function ra(a){const s=c(`
        <div class="tela story-tela">
          <img class="story-fundo" src="/demo/sites/cafe/img/o3.webp" alt="Torra fresca de café">
          <div class="story-grad"></div>
          <div class="story-topo">
            <div class="story-progresso"><i></i></div>
            <div class="story-autor-linha">
              <div class="story-autor">
                <img src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
                <span>cafeserraclara</span>
              </div>
              <span class="dias-depois">Dias depois</span>
            </div>
            <span class="rede-pill" style="align-self:flex-start;">${l.instagram}<span>Instagram Story</span></span>
          </div>

          <div class="story-cartao">
            <h4>Torra fresca chegou hoje</h4>
            <p>Lote novo da serra no balcão e em pacotes para casa.</p>
            <div class="story-produtos">
              <img src="/demo/sites/cafe/img/p3.webp" alt="Pacote verde">
              <img src="/demo/sites/cafe/img/p1.webp" alt="Pacote amarelo">
            </div>
          </div>

          <div class="story-resposta-box">
            <div class="story-input-row">
              <div class="story-input">Responder ao story...</div>
              <div class="story-enviar">Enviar</div>
            </div>
            <div class="retorno-chip">Camila voltou ao balcão no sábado.</div>
          </div>
        </div>
      `);m(s,!0);const o=s.querySelector(".story-progresso"),t=s.querySelector(".story-input"),i=s.querySelector(".story-enviar"),n=s.querySelector(".retorno-chip");if(e.rapido||p){o.classList.add("cheio"),t.textContent="Quero! Guarda um pacote, passo aí sábado.",n.classList.add("visivel");return}await r(550,a),o.classList.add("cheio"),await r(1250,a),await b(t,"Quero! Guarda um pacote, passo aí sábado.",a,32),await v(i,a,400),n.classList.add("visivel"),await r(2100,a)}async function na(a){const s=c(`
        <div class="tela story-tela">
          <img class="story-fundo" src="/demo/sites/cafe/img/coando.webp" alt="Café coado">
          <div class="story-grad"></div>
          <div class="story-topo">
            <div class="story-progresso"><i></i></div>
            <div class="story-autor-linha">
              <div class="story-autor">
                <img src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
                <span>Café Serra Clara</span>
              </div>
              <span class="dias-depois">Dias depois</span>
            </div>
            <span class="tag-patrocinado" style="align-self:flex-start;">Oferta para quem já comprou</span>
          </div>

          <div class="story-cartao">
            <h4>Volte neste sábado</h4>
            <p>Para quem já conhece a casa: bolo da serra junto com o seu coado.</p>
            <div class="story-produtos">
              <img src="/demo/sites/cafe/img/p2.webp" alt="Pacote vermelho">
              <img src="/demo/sites/cafe/img/p3.webp" alt="Pacote verde">
            </div>
          </div>

          <div class="story-resposta-box">
            <div class="story-input-row">
              <div class="story-input">Responder à oferta...</div>
              <div class="story-enviar">Enviar</div>
            </div>
            <div class="retorno-chip">Camila voltou ao balcão no sábado.</div>
          </div>
        </div>
      `);m(s,!0);const o=s.querySelector(".story-progresso"),t=s.querySelector(".story-input"),i=s.querySelector(".story-enviar"),n=s.querySelector(".retorno-chip");if(e.rapido||p){o.classList.add("cheio"),t.textContent="Quero! Reserva uma mesa para sábado?",n.classList.add("visivel");return}await r(550,a),o.classList.add("cheio"),await r(1250,a),await b(t,"Quero! Reserva uma mesa para sábado?",a,34),await v(i,a,400),n.classList.add("visivel"),await r(2200,a)}async function R(a){const s="Bi, você precisa conhecer esse café! Diz que fui eu que indiquei e nós duas ganhamos um coado.",o="Já quero! Vou no sábado.",t=e.rapido||p;if(!t){const y=c(`
          <div class="tela">
            <div class="app-topo">
              <span class="app-marca">${l.google}<span>Google</span></span>
              <span class="app-sub">Avaliar</span>
            </div>
            <div class="nota-corpo">
              <div class="nota-pedido"><strong>Café Serra Clara no WhatsApp</strong>Camila, gostou da visita? Conta pra gente no Google, leva 1 minuto.</div>
              <div class="nota-loja">
                <img src="/demo/sites/cafe/img/o4.webp" alt="Café Serra Clara">
                <div><strong>Café Serra Clara</strong><span>Sua avaliação</span></div>
              </div>
              <div class="nota-estrelas"><i>★</i><i>★</i><i>★</i><i>★</i><i>★</i></div>
              <div class="nota-texto">Conte como foi...</div>
              <div class="nota-publicar">Publicar</div>
            </div>
            <div class="toast-salvo"><span>Avaliação publicada</span><span>✓</span></div>
          </div>
        `);m(y,!0);const G=y.querySelector(".nota-estrelas");await r(1e3,a),await v(G.lastElementChild,a,500),G.classList.add("cheias"),await r(350,a);const W=y.querySelector(".nota-texto");W.classList.add("ativo"),await b(W,"Já voltei duas vezes. Atendimento ótimo!",a,28),await v(y.querySelector(".nota-publicar"),a,400),y.querySelector(".toast-salvo").classList.add("visivel"),await r(1e3,a)}const i=c(`
        <div class="tela zap-tela">
          <div class="zap-topo">
            <span class="zap-inicial" aria-hidden="true">B</span>
            <div class="zap-topo-info"><strong>Bianca</strong><span>online</span></div>
            <span class="zap-marca">${l.whatsapp}<span>WhatsApp</span></span>
          </div>
          <div class="zap-conversa"></div>
          <div class="zap-chip"><div class="retorno-chip">A Bianca acabou de conhecer o café.</div></div>
          <div class="zap-rodape">
            <div class="zap-input">Mensagem</div>
            <div class="zap-enviar">${l.enviar}</div>
          </div>
        </div>
      `);m(i,!0),S.classList.add("topo-escuro");const n=i.querySelector(".zap-conversa"),d=i.querySelector(".zap-input"),f=i.querySelector(".retorno-chip"),w=`<p class="bolha cliente">${s}<span class="zap-check">✓✓</span></p>`;if(t){n.appendChild(c(w)),n.appendChild(c(`<p class="bolha loja">${o}</p>`)),f.classList.add("visivel");return}await r(450,a),d.classList.add("ativo"),await b(d,s,a,24),await v(i.querySelector(".zap-enviar"),a,320),d.classList.remove("ativo"),d.textContent="Mensagem",n.appendChild(c(w)),await r(400,a);const F=c('<div class="digitando-dots"><i></i><i></i><i></i></div>');n.appendChild(F),await r(700,a),F.remove(),n.appendChild(c(`<p class="bolha loja">${o}</p>`)),await r(450,a),f.classList.add("visivel"),await r(1500,a)}async function C(a,{paradoNoFim:s=!1}={}){const o=++e.vez;if(K(),u.innerHTML="",s||p){e.etapa=a,e.pausa=s,e.rapido=!0,B(),P(a,!0),await E[e.modo].etapas[a].rodar(o),e.rapido=!1;return}e.rapido=!1,B();try{let t=a;for(;;)e.etapa=t,P(t,!1),await E[e.modo].etapas[t].rodar(o),g[t].dataset.estado="concluido",g[t].querySelector(".degrau-fill").style.transform="scaleX(1)",t===g.length-1?(await r(2200,o),t=0):t+=1}catch(t){if(t!==A)throw t}}I.addEventListener("click",()=>{e.modo="organico",e.pausa=!1,C(0,{paradoNoFim:!1})}),z.addEventListener("click",()=>{e.modo="pago",e.pausa=!1,C(0,{paradoNoFim:!1})}),q.addEventListener("click",()=>{p||(e.pausa=!e.pausa,B(),$())}),_.addEventListener("click",()=>{e.pausa=!1,C(0,{paradoNoFim:!1})}),g.forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.dataset.etapa);e.pausa=!1,C(s,{paradoNoFim:!1})})});let N=!1;const D=()=>{const a=N&&!document.hidden;a!==e.visivel&&(e.visivel=a,$())};new IntersectionObserver(a=>{N=a[a.length-1].isIntersecting,D()},{threshold:.35}).observe(S),document.addEventListener("visibilitychange",D),new IntersectionObserver(a=>document.body.classList.toggle("dm-vendo",a[a.length-1].isIntersecting),{rootMargin:"-25% 0px -25% 0px"}).observe(k),C(0,{paradoNoFim:!1})})();
