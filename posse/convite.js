'use strict';
// Baixar o app no celular e convidar a equipe (link e QR Code feitos no próprio aparelho).
const instalado=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const enderecoApp=()=>location.origin+location.pathname.replace(/index\.html$/,'');
const linkEquipe=()=>enderecoApp()+'?c=2#k='+chave();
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
function botaoConvite(){return !window.TESTE&&chave()&&['Glayson','Josane','Arildo'].includes(sessao.nome)?h('button',{class:'menu',id:'convidar',onclick:abreConvite},icone('M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2'),h('span',{},'Convidar a equipe',h('small',{},'Imagem com QR Code e link'))):null;}
// imagem vertical: o fundo é público; o QR Code, com a chave, é desenhado só no aparelho
async function cartazQR(){
  const f=new Image();f.src='cartaz.jpg';await f.decode();
  const q=qrcode(0,'M');q.addData(linkEquipe());q.make();
  const n=q.getModuleCount(),c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');x.drawImage(f,0,0,1080,1920);
  const m=Math.floor(440/n),lado=m*n,x0=Math.round(785-lado/2),y0=Math.round(1400-lado/2);x.fillStyle='#000';
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))x.fillRect(x0+j*m,y0+i*m,m,m);
  return c;
}
async function abreConvite(){
  fechaVisor();const vez=visorAberto,v=$('#visor'),fecha=h('button',{class:'vfecha',onclick:()=>{fechaVisor();const b=$('#convidar');b&&b.focus({preventScroll:true});}},'Fechar');
  let jpg;try{const c=await cartazQR();jpg=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));}catch(e){console.error(e);avisa('Não deu para montar a imagem. Tente de novo com internet.');return;}
  if(vez!==visorAberto)return;
  const nome='Convite do App da Posse.jpg',arq=new File([jpg],nome,{type:'image/jpeg'}),u=URL.createObjectURL(jpg);visorUrls.push(u);
  const texto='App da Posse. Toque no link para baixar:\n'+linkEquipe()+'\n\nToque em “Baixar o app no celular”, depois na sua letra e no seu nome.\nUso só da equipe de apoio. Não repasse.';
  const copia=async()=>{try{await navigator.clipboard.writeText(texto);return true;}catch(_){return false;}};
  const pode=navigator.canShare&&navigator.canShare({files:[arq],text:texto}),bot=[];
  if(pode)bot.push(h('button',{class:'bt larga',id:'c-enviar',style:'flex:1 1 100%',onclick:async()=>{copia();try{await navigator.share({files:[arq],text:texto});}catch(e){if(e.name!=='AbortError')avisa('Não deu para enviar. Salve a imagem e copie o link.');}}},'Enviar imagem com o link'));
  bot.push(h('button',{class:pode?'bt leve':'bt',id:'c-salvar',onclick:()=>{const a=h('a',{href:u,download:nome});document.body.append(a);a.click();a.remove();avisa('Imagem salva.');}},'Salvar imagem'),
    h('button',{class:pode?'bt leve':'bt',id:'c-copiar',onclick:async()=>avisa(await copia()?'Link copiado! Cole na legenda da imagem ou no grupo.':'Não deu para copiar neste celular.')},'Copiar link'));
  v.replaceChildren(h('div',{class:'vtopo'},h('b',{},'Convidar a equipe'),fecha),h('div',{class:'vbot'},...bot),
    h('div',{class:'folhas'},h('p',{class:'aviso',style:'margin:12px 0'},pode?'O link vai na legenda da imagem. Se ele não aparecer, cole na legenda: já está copiado.':'Salve a imagem, copie o link e mande os dois juntos no WhatsApp: a imagem com o link na legenda.',h('br'),h('b',{},'Quem tiver o link entra no app. Mande só para a equipe.')),h('img',{src:u,alt:'Convite do App da Posse com QR Code',style:'max-width:420px;margin:0 auto 20px;border-radius:18px;border:0'})));
  v.hidden=false;v.scrollTop=0;document.body.style.overflow='hidden';fecha.focus();
}
// Se a chave se perder, a pessoa cola o link de novo e continua.
function colaLink(volta){
  const i=h('input',{id:'cola',type:'text',inputmode:'url',autocomplete:'off',placeholder:'Cole aqui'}),e=h('p',{role:'alert',style:'color:var(--er);font-weight:600;margin:8px 0 0'});
  return h('form',{class:'caixa',id:'colar',onsubmit:ev=>{ev.preventDefault();const t=i.value.trim(),m=/[#&]k=([\w-]+)/.exec(t)||/^([0-9a-f]{16})$/i.exec(t);if(!m){e.textContent='Está incompleto. Copie de novo, inteiro.';return;}guarda.poe('chave',m[1]);try{history.replaceState(null,'',linkEquipe());}catch(_){}$('#colar').remove();volta();}},
    h('label',{class:'campo'},'Cole aqui o link da equipe ou a chave da planilha',i),h('button',{class:'bt larga'},'Continuar'),e);
}
