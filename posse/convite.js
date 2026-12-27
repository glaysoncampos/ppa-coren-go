'use strict';
// Baixar o app no celular e convidar a equipe (link e QR Code feitos no próprio aparelho).
const instalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const enderecoApp=()=>location.origin+location.pathname.replace(/index\.html$/,'');
const linkEquipe=()=>enderecoApp()+'#k='+chave();
const podeBaixar=()=>!window.TESTE&&!instalado();
let pedidoInstalar=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedidoInstalar=e;});
addEventListener('appinstalled',()=>{pedidoInstalar=null;document.querySelectorAll('.baixar').forEach(b=>b.remove());avisa('App baixado! Procure o ícone “Posse” no seu celular.');});
// No iPhone, o ícone guarda o endereço aberto: a chave precisa estar nele.
function preparaIphone(){if(!iphone||window.TESTE||instalado()||!chave())return;if(!/[#&]k=/.test(location.hash))history.replaceState(null,'',linkEquipe());const m=document.querySelector('link[rel=manifest]');m&&m.remove();}
function botaoBaixar(){return podeBaixar()?h('button',{class:'bt leve larga baixar',style:'margin:0 0 14px;min-height:60px;font-size:20px',onclick:baixarApp},'Baixar o app no celular'):null;}
async function baixarApp(){
  if(pedidoInstalar){const p=pedidoInstalar;pedidoInstalar=null;p.prompt();try{await p.userChoice;}catch(_){}return;}
  const passos=iphone?['Abra este link no Safari.','Toque no botão Compartilhar (um quadrado com uma seta para cima).','Escolha “Adicionar à Tela de Início”.','Toque em “Adicionar”.']:['Abra este link no Chrome.','Toque nos três pontinhos, no canto de cima.','Escolha “Instalar app” ou “Adicionar à tela inicial”.','Confirme em “Instalar”.'];
  pergunta('Baixar o app no celular','Entendi',()=>{},h('ol',{style:'margin:0;padding-left:26px;display:grid;gap:8px;font-size:19px'},...passos.map(x=>h('li',{},x))));
}
function botaoConvite(){return !window.TESTE&&chave()&&['Glayson','Josane','Arildo'].includes(sessao.nome)?h('button',{class:'menu',id:'convidar',onclick:abreConvite},icone('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2'),h('span',{},'Convidar a equipe',h('small',{},'QR Code e link para mandar'))):null;}
function cartazQR(){
  const q=qrcode(0,'M');q.addData(linkEquipe());q.make();
  const n=q.getModuleCount(),c=document.createElement('canvas');c.width=1080;c.height=1500;const x=c.getContext('2d'),F='system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
  x.fillStyle='#0B2545';x.fillRect(0,0,1080,1500);x.textAlign='center';x.fillStyle='#fff';
  x.font='700 92px '+F;x.fillText('App da Posse',540,150);x.fillStyle='#9FD4F2';x.font='500 42px '+F;x.fillText('Coren-GO  |  Gestão 2027/2029',540,222);
  x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(140,285,800,800,40):x.rect(140,285,800,800);x.fill();
  const m=Math.floor(800/(n+8)),lado=m*n,x0=540-lado/2,y0=685-lado/2;x.fillStyle='#000';
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect(Math.round(x0)+j*m,Math.round(y0)+i*m,m,m);
  x.fillStyle='#fff';x.font='650 48px '+F;x.fillText('Aponte a câmera do celular',540,1185);
  x.font='500 40px '+F;x.fillText('Abra o link, toque na sua letra',540,1255);x.fillText('e escolha o seu nome.',540,1307);
  x.fillStyle='#FFD98A';x.font='600 36px '+F;x.fillText('Uso só da equipe. Não publique nem cole na parede.',540,1415);
  return c;
}
async function abreConvite(){
  fechaVisor();const vez=visorAberto,v=$('#visor'),fecha=h('button',{class:'vfecha',onclick:()=>{fechaVisor();const b=$('#convidar');b&&b.focus({preventScroll:true});}},'Fechar');
  const c=cartazQR(),png=await new Promise(r=>c.toBlob(r,'image/png')),nome='QR Code do App da Posse.png',arq=new File([png],nome,{type:'image/png'}),u=URL.createObjectURL(png);
  if(vez!==visorAberto){URL.revokeObjectURL(u);return;}visorUrls.push(u);
  const texto='App da Posse – Coren-GO. Abra o link, toque na sua letra, escolha o seu nome e depois toque em “Baixar o app no celular”. Uso só da equipe: não repasse.\n'+linkEquipe();
  const bot=[];
  if(navigator.canShare&&navigator.canShare({files:[arq]}))bot.push(h('button',{class:'bt',id:'c-enviar',onclick:async()=>{try{await navigator.share({files:[arq],title:'App da Posse'});}catch(e){if(e.name!=='AbortError')avisa('Não deu para enviar. Use Salvar QR Code.');}}},'Enviar QR Code'));
  bot.push(h('button',{class:'bt leve',id:'c-salvar',onclick:()=>{const a=h('a',{href:u,download:nome});document.body.append(a);a.click();a.remove();avisa('QR Code salvo.');}},'Salvar QR Code'),
    h('button',{class:'bt',id:'c-copiar',onclick:async()=>{try{await navigator.clipboard.writeText(texto);avisa('Convite copiado! Agora cole no grupo da equipe.');}catch(_){avisa('Não deu para copiar neste celular.');}}},'Copiar convite com o link'));
  v.replaceChildren(h('div',{class:'vtopo'},h('b',{},'Convidar a equipe'),fecha),h('div',{class:'vbot'},...bot),
    h('div',{class:'folhas'},h('p',{class:'aviso',style:'margin:12px 0'},'Quem tiver este QR Code ou o link entra no app. Mande só para a equipe.'),h('img',{src:u,alt:'QR Code para abrir o App da Posse',style:'max-width:480px;margin:0 auto 20px;border-radius:18px;border:0'})));
  v.hidden=false;v.scrollTop=0;document.body.style.overflow='hidden';fecha.focus();
}
// Se a chave se perder, a pessoa cola o link de novo e continua.
function colaLink(volta){
  const i=h('input',{id:'cola',type:'text',inputmode:'url',autocomplete:'off',placeholder:'Cole aqui'}),e=h('p',{role:'alert',style:'color:var(--er);font-weight:600;margin:8px 0 0'});
  return h('form',{class:'caixa',id:'colar',onsubmit:ev=>{ev.preventDefault();const m=/[#&]k=([\w-]+)/.exec(i.value);if(!m){e.textContent='Este link está incompleto. Copie de novo, inteiro.';return;}guarda.poe('chave',m[1]);try{history.replaceState(null,'',linkEquipe());}catch(_){}$('#colar').remove();volta();}},
    h('label',{class:'campo'},'Cole aqui o link da equipe',i),h('button',{class:'bt larga'},'Continuar'),e);
}
