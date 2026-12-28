'use strict';
const $=s=>document.querySelector(s);
function h(tag,attr,...filhos){const e=document.createElement(tag);for(const k in attr||{}){const v=attr[k];if(v===false||v==null)continue;if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='class')e.className=v;else if(k in e&&typeof v==='boolean')e[k]=v;else e.setAttribute(k,v);}for(const f of filhos.flat())if(f!=null&&f!==false)e.append(f);return e;}
const guarda={le(k,p){try{const v=localStorage.getItem('posse.'+k);return v==null?p:JSON.parse(v);}catch(_){return p;}},poe(k,v){try{localStorage.setItem('posse.'+k,JSON.stringify(v));return true;}catch(_){return false;}},tira(k){try{localStorage.removeItem('posse.'+k);}catch(_){}}};
let sessao=guarda.le('sessao',null), base=guarda.le('base',null), fila=guarda.le('fila',[]), vistos=guarda.le('vistos',null), aba='presenca', filtroT='minhas', enviando=false, dePe=null, semRede=false, abertos=new Set(), form=null;
const GRUPOS=[['COM','Comissão Eleitoral'],['Q1E','Quadro I – Efetivos'],['Q1S','Quadro I – Suplentes'],['Q2E','Quadro II/III – Efetivos'],['Q2S','Quadro II/III – Suplentes']];
const NAO_MARCAM=['Ernandes','Dra. Daniela','Cleuzeni','Comissão'];
const daComissao=()=>!!sessao&&sessao.nome==='Comissão';
// a Comissão Eleitoral só acompanha e não vê o plano interno de imprevistos
const partes=()=>Object.keys(NOMES).filter(k=>k!=='acontecer'||!daComissao());
// a chave vem no link da equipe (depois do #) e fica guardada no celular
function chave(){const m=/[#&]k=([\w-]+)/.exec(location.hash);if(m)guarda.poe('chave',m[1]);return guarda.le('chave','');}
const novoId=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2));
const hora=iso=>{const d=new Date(iso);return isNaN(d)?'':d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});};
const marca=()=>base&&base.perfil==='marca';

// antes do início da gravação tudo é treino: fica só na memória e some ao fechar o app
let treino=[],eraTreino=false,avisoAberto=false;
const agora=()=>Date.now()+((base&&base.delta)||0); // acerta pelo relógio da planilha
const treinando=()=>!!(base&&base.inicio&&agora()<Date.parse(base.inicio));
function quandoGrava(){const d=new Date(base.inicio),z={timeZone:'America/Sao_Paulo'};
  const dia=d.toLocaleDateString('pt-BR',{...z,weekday:'long'}).replace('-feira',''),dm=d.toLocaleDateString('pt-BR',{...z,day:'2-digit',month:'2-digit'}),hm=d.toLocaleTimeString('pt-BR',{...z,hour:'2-digit',minute:'2-digit'}).replace(/^0/,'').replace(':00',' horas');
  return dia+', '+dm+', às '+hm;}
function recebe(r){base=r;base.recebido=new Date().toISOString();const t=Date.parse(r.hora);base.delta=isNaN(t)?0:t-Date.now();guarda.poe('base',base);}
function fase(){
  const f=$('#faixa');if(!sessao||!base){f.hidden=true;return;}
  const t=treinando();
  if(eraTreino&&!t){treino=[];}
  eraTreino=t;f.hidden=false;
  if(window.TESTE&&window.TESTE.encerrado()){f.className='pare';f.replaceChildren(h('b',{},'Este é o app de teste e não grava. '),'Use o link definitivo que o Glayson mandou.');return;}
  if(t){f.className='treino';f.replaceChildren(h('b',{},'Treino: nada fica gravado. '),'Pode testar à vontade. A gravação começa '+quandoGrava()+'.');return;}
  f.className='grava';f.replaceChildren(h('b',{},'Gravando. '),marca()?'Marcou errado? Toque em Desmarcar.':'Marcou uma tarefa errada? Toque nela de novo.');
  if(base.inicio&&guarda.le('avisado','')!==base.inicio&&!avisoAberto){avisoAberto=true;
    pergunta('A partir de agora, tudo fica gravado',  'Entendi',()=>{avisoAberto=false;guarda.poe('avisado',base.inicio);},marca()?'O que foi marcado no treino foi apagado. Se marcar alguém por engano, toque em Desmarcar, ao lado do nome.':'O que foi marcado no treino foi apagado. Se marcar uma tarefa por engano, toque nela de novo.');}
}

// estado = o que veio da planilha + o que ainda não foi enviado
function estado(){
  const s=JSON.parse(JSON.stringify(base));s.convidados=s.convidados||0;
  for(const o of treinando()?fila.concat(treino):fila){
    const p=s.pessoas.find(x=>x.id===o.alvo);
    if(o.tipo==='conta')s.convidados=Math.max(0,s.convidados+o.n);
    else if(o.tipo==='chegou'&&p){if(!p.chegou||o.quando<p.chegou){p.chegou=o.quando;p.por=o.por;}p.espera=!o.treino;}
    else if(o.tipo==='desfaz'&&p){if(p.chegou&&o.quando>=p.chegou){p.chegou='';p.por='';}p.espera=!o.treino;}
    else if(o.tipo==='convidado'&&!p)s.pessoas.push({id:o.alvo,nome:o.nome,coren:'',grupo:'CONV',cargo:o.cargo,autoridade:!!o.autoridade,chegou:'',por:'',espera:!o.treino});
    else if(o.tipo==='remove')s.pessoas=s.pessoas.filter(x=>x.id!==o.alvo);
    else if(o.tipo==='tarefa'){const t=s.tarefas.find(x=>x.id===o.alvo);if(t){t.feito=o.feito;t.por=o.feito?o.por:'';}}
  }
  return s;
}
function faz(op){
  const o={id:novoId(),quando:new Date(agora()).toISOString(),por:sessao.nome,...op};
  if(treinando()){treino.push({...o,treino:true});desenha();return;}
  fila.push(o);
  if(!guarda.poe('fila',fila))avisa('O celular está sem espaço. Marque também no papel.');
  desenha();sincroniza();
}
async function fala(corpo){
  if(window.TESTE)return window.TESTE.responde(corpo);
  const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);
  try{const r=await fetch(window.ENDERECO,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(corpo),signal:c.signal,redirect:'follow'});if(!r.ok)throw new Error('http '+r.status);return await r.json();}
  finally{clearTimeout(t);}
}
async function sincroniza(){
  clearTimeout(dePe);
  if(!sessao||!sessao.nome||enviando)return;
  enviando=true;const envio=fila.slice(0,100);let repete=false;
  try{
    const r=await fala({codigo:sessao.codigo,chave:chave(),nome:sessao.nome,ops:envio});
    if(r.ok){
      const idos=new Set(envio.map(o=>o.id));fila=fila.filter(o=>!idos.has(o.id));guarda.poe('fila',fila);
      recebe(r);semRede=false;
      if(r.recusadas&&r.recusadas.length)avisa('Não foi aceito: '+r.recusadas[0].motivo+'.');
      autoridades();repete=fila.length>0;
    }else if(r.erro==='codigo'||r.erro==='link'){sessao=null;guarda.tira('sessao');avisa('Entre de novo pelo link da equipe. O que você marcou continua guardado.');}
    else semRede=true;
  }catch(_){semRede=true;}
  enviando=false;desenha();
  if(sessao)dePe=setTimeout(sincroniza,repete?300:document.hidden?60000:semRede?6000:9000);
}
function autoridades(){
  const agora=base.pessoas.filter(p=>p.autoridade&&p.chegou).map(p=>p.id);
  if(vistos===null){vistos=agora;guarda.poe('vistos',vistos);return;}
  base.pessoas.forEach(p=>{if(agora.includes(p.id)&&p.por===sessao.nome&&!vistos.includes(p.id))vistos.push(p.id);}); // quem marcou já sabe
  const nova=base.pessoas.find(p=>agora.includes(p.id)&&!vistos.includes(p.id));
  vistos=vistos.filter(x=>agora.includes(x));
  if(nova){
    const a=$('#alerta');a.replaceChildren(h('span',{},'Chegou uma autoridade'),h('b',{},nova.nome),h('p',{style:'margin:4px 0 12px'},(nova.cargo?nova.cargo+' – ':'')+hora(nova.chegou)),h('button',{class:'bt larga',onclick:()=>{vistos.push(nova.id);guarda.poe('vistos',vistos);a.hidden=true;autoridades();}},'Já vi'));
    a.hidden=false;try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(_){}
  }else{$('#alerta').hidden=true;guarda.poe('vistos',vistos);}
}
function pergunta(texto,sim,f,detalhe){
  const volta=document.activeElement,d=$('#pergunta'),fecha=()=>{d.hidden=true;document.removeEventListener('keydown',tecla);volta&&volta.isConnected&&volta.focus();},tecla=e=>{if(e.key==='Escape'&&!detalhe)fecha();};
  d.replaceChildren(h('div',{role:'dialog','aria-modal':'true','aria-label':texto},h('p',{},texto),detalhe&&h('div',{},detalhe),h('button',{class:'bt larga',onclick:()=>{fecha();f();}},sim),!detalhe&&h('button',{class:'bt leve larga',onclick:fecha},'Cancelar')));
  d.hidden=false;document.addEventListener('keydown',tecla);d.querySelector('button').focus();
}
let tToast;function avisa(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tToast);tToast=setTimeout(()=>t.hidden=true,6000);}

function sinal(){
  const s=$('#sinal');if(!sessao||!base){s.textContent='29/12/2026, 14 horas – auditório, térreo';s.className='';return;}
  const n=fila.length,f=n===1?'1 marcação para enviar':n+' marcações para enviar';
  if(semRede){s.className='fora';s.textContent='Sem internet'+(n?' – '+f:' – mostrando os dados das '+hora(base.recebido));}
  else if(treinando()){s.className='';s.textContent='Treino – atualizado às '+hora(base.recebido);}
  else{s.className='';s.textContent=n?'Enviando – '+f:'Tudo enviado – atualizado às '+hora(base.recebido);}
}
const IC={presenca:'M4 12l5 5L20 6',convidados:'M16 20v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',tarefas:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',acontecer:'M12 17h.01M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.7M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20',imprimir:'M7 8V3h10v5M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3M7 14h10v7H7z'};
const NOMES={presenca:'Presença',convidados:'Convidados',tarefas:'Tarefas',acontecer:'E se?',imprimir:'Imprimir'};
function icone(d){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);s.append(p);return s;}

function desenha(){
  fase();sinal();
  const nav=$('nav'),q=$('#quem');
  if(!sessao||!sessao.nome||!base){nav.hidden=true;q.hidden=true;$('#casa').hidden=true;$('#alerta').hidden=true;if(!$('#entrada'))entrada();return;}
  nav.hidden=false;q.hidden=false;$('#casa').hidden=false;q.textContent=sessao.nome+' – Sair';
  $('#abas').replaceChildren(...partes().map(k=>h('button',{'data-aba':k,'aria-current':k===aba?'page':null,onclick:()=>{aba=k;desenha();scrollTo(0,0);}},icone(IC[k]),NOMES[k])));
  if(aba==='convidados'&&form&&$('[data-nao-refaz]')){const t=$('#total');if(t)t.textContent=estado().convidados;return;} // não apaga o que está sendo digitado
  const s=estado(),y=scrollY;
  $('#tela').replaceChildren(...({inicio:tInicio,presenca:tPresenca,convidados:tConvidados,tarefas:tTarefas,acontecer:tAcontecer,imprimir:tImprimir})[aba](s));
  scrollTo(0,y);
}
function cartao(p,extra){
  const c=!!p.chegou;
  return h('div',{class:'card'+(c?' chegou':''),'data-id':p.id},
    h('div',{class:'t'},h('div',{class:'nm'},p.nome),p.cargo&&(p.grupo==='CONV'||p.id==='COM-1')&&h('div',{class:'sb'},p.cargo),
      c?h('div',{class:'sb h'},'Chegou às '+hora(p.chegou)+(p.por?' – '+p.por:'')):h('div',{class:'sb'},'Ainda não chegou'),
      p.espera&&h('div',{class:'sb'},'Aguardando envio')),
    h('div',{class:'acoes'},marca()?(c?h('button',{class:'bt mini','aria-label':'Desmarcar chegada de '+p.nome,onclick:()=>pergunta('Desmarcar a chegada de '+p.nome+'?','Desmarcar',()=>faz({tipo:'desfaz',alvo:p.id}))},'Desmarcar')
      :h('button',{class:'bt','aria-label':'Marcar chegada de '+p.nome,onclick:()=>faz({tipo:'chegou',alvo:p.id})},'Chegou')):null,extra));
}
const SOBRE={presenca:'Quem já chegou',convidados:'Autoridades e contagem de convidados',tarefas:'O que cada um tem que fazer',acontecer:'O que fazer nos imprevistos',imprimir:'Todos os documentos, na ordem de uso'};
function vaiPara(k){form=null;aba=k;desenha();scrollTo(0,0);}
function tInicio(){
  return [h('h2',{id:'inicio',style:'margin-top:4px'},'Olá, '+sessao.nome+'! O que você quer ver?'),botaoRoteiro(),botaoBaixar(),
    ...partes().map(k=>h('button',{class:'menu','data-ir':k,onclick:()=>vaiPara(k)},icone(IC[k]),h('span',{},NOMES[k],h('small',{},SOBRE[k])))),
    botaoConvite(),
    h('button',{class:'bt mini larga',id:'troca',style:'margin:6px 0 16px',onclick:()=>$('#quem').click()},'Sair e trocar de pessoa')].filter(Boolean);
}
function tPresenca(s){
  const cons=s.pessoas.filter(p=>/^Q/.test(p.grupo)),ef=cons.filter(p=>/E$/.test(p.grupo)),com=s.pessoas.filter(p=>p.grupo==='COM'),conv=s.pessoas.filter(p=>p.grupo==='CONV');
  const n=l=>l.filter(p=>p.chegou).length;
  return [botaoRoteiro(),h('div',{class:'conta',id:'conta'},h('div',{class:'g'},h('b',{},n(cons)+' de '+cons.length),' conselheiros'),h('span',{},'Efetivos: '+n(ef)+' de '+ef.length),h('span',{},'Comissão: '+n(com)+' de '+com.length),h('span',{},'Autoridades: '+n(conv)),h('span',{},'Convidados: '+s.convidados)),
    !marca()&&h('p',{class:'sb',style:'margin:12px 2px'},'Na letra E você só acompanha. Quem marca as chegadas entra pela letra R.'),
    ...GRUPOS.flatMap(([g,t])=>{const l=s.pessoas.filter(p=>p.grupo===g);return [h('h2',{},t+' ('+n(l)+' de '+l.length+')'),...l.map(p=>cartao(p))];})].filter(Boolean);
}
async function copiaMesa(l){
  const t='Autoridades presentes:\n'+l.map((p,i)=>(i+1)+'. '+p.nome+(p.cargo?' – '+p.cargo:'')).join('\n');
  try{await navigator.clipboard.writeText(t);avisa('Copiado! Agora cole no WhatsApp de quem está na mesa.');}catch(_){avisa('Não deu para copiar neste celular. Leia os nomes na tela.');}
}
function tConvidados(s){
  const r=[],soma=n=>h('button',{class:'bt mais','aria-label':'Somar '+n+(n>1?' convidados':' convidado'),onclick:()=>faz({tipo:'conta',alvo:'CONVIDADOS',n})},'+'+n);
  if(marca())r.push(h('div',{class:'regra'},'Pergunte: “É autoridade ou convidado?”'));
  r.push(h('h2',{},'Convidados'));
  r.push(h('div',{class:'caixa conv'},h('div',{class:'tot'},h('b',{id:'total'},s.convidados),h('span',{},'convidados chegaram')),
    marca()&&h('p',{class:'sb',style:'margin:4px 0 10px;color:var(--sub)'},'Não precisa do nome. Toque em quantos chegaram.'),
    marca()&&h('div',{class:'soma'},soma(1),soma(2),soma(3)),
    marca()&&h('button',{class:'bt mini larga',id:'tira',style:'margin-top:10px',onclick:()=>{if(estado().convidados>0)faz({tipo:'conta',alvo:'CONVIDADOS',n:-1});else avisa('A contagem já está em zero.');}},'Errei: tirar 1')));
  const l=s.pessoas.filter(p=>p.grupo==='CONV'),aqui=l.filter(p=>p.chegou).sort((a,b)=>a.chegou<b.chegou?-1:1);
  r.push(h('h2',{},'Autoridades ('+aqui.length+' de '+l.length+' chegaram)'));
  if(marca()){
    if(form){
      const f=h('form',{class:'caixa','data-nao-refaz':'1',onsubmit:e=>{e.preventDefault();const nome=f.nome.value.trim().replace(/\s+/g,' '),cargo=f.cargo.value.trim().replace(/\s+/g,' ');if(!nome){f.nome.focus();return;}
          const alvo='CV-'+novoId(),ja=f.ja.checked;form=null;document.activeElement.blur();faz({tipo:'convidado',alvo,nome,cargo,autoridade:true});if(ja)faz({tipo:'chegou',alvo});avisa(nome+' entrou em Autoridades.');}},
        h('label',{class:'campo'},'Nome completo',h('input',{name:'nome',maxlength:'80',autocomplete:'off',autocapitalize:'words',required:true})),
        h('label',{class:'campo'},'Cargo ou órgão',h('input',{name:'cargo',maxlength:'80',autocomplete:'off'})),
        h('label',{class:'chk'},h('input',{type:'checkbox',name:'ja',checked:true}),'Já chegou'),
        h('div',{style:'display:flex;gap:10px;margin-top:12px'},h('button',{class:'bt',style:'flex:1'},'Incluir'),h('button',{class:'bt leve',type:'button',onclick:()=>{form=null;document.activeElement.blur();desenha();}},'Cancelar')));
      r.push(f);
    }else r.push(h('button',{class:'bt larga',id:'novo',style:'margin-bottom:10px',onclick:()=>{form=true;desenha();$('form input').focus();}},'Incluir autoridade'));
  }
  if(!l.length)r.push(h('p',{style:'margin:0 2px 10px'},'Nenhuma autoridade na lista.'));
  l.forEach(p=>r.push(cartao(p,marca()&&!p.chegou&&h('button',{class:'bt mini','aria-label':'Remover '+p.nome,onclick:()=>pergunta('Remover '+p.nome+' da lista?','Remover',()=>faz({tipo:'remove',alvo:p.id}))},'Remover'))));
  if(aqui.length)r.push(h('button',{class:'bt leve larga',id:'mesa',style:'margin:4px 0 16px',onclick:()=>copiaMesa(aqui)},'Copiar nomes para a mesa'));
  return r;
}
function tTarefas(s){
  const minha=t=>t.quem.includes(sessao.nome)||/toda a equipe/i.test(t.quem),deles=t=>/^(Comissão|Conselheiro)/.test(t.quem),l=s.tarefas.filter(t=>filtroT==='todas'||minha(t)),r=[];
  r.push(h('div',{class:'filtro'},...[['minhas','Minhas'],['todas','De todos']].map(([k,t])=>h('button',{'aria-pressed':String(filtroT===k),onclick:()=>{filtroT=k;desenha();}},t))));
  if(l.some(t=>!deles(t)))r.push(h('p',{class:'sb',style:'margin:0 2px'},l.filter(t=>t.feito&&!deles(t)).length+' de '+l.filter(t=>!deles(t)).length+' feitas'));
  let m='';l.forEach(t=>{if(t.momento!==m){m=t.momento;r.push(h('h2',{},m.replace(/^Não é nosso: /,'')));if(deles(t))r.push(h('p',{class:'sb',style:'margin:0 2px 8px'},daComissao()&&/^Comissão/.test(t.quem)?'A equipe de apoio ajuda no que vocês pedirem.':/^Conselheiro/.test(t.quem)?'Só para saber quem cuida (Código Eleitoral, art. 56).':'Só para saber quem cuida. Ajudamos se pedirem.'));}
    if(deles(t)){r.push(h('div',{class:'card','data-id':t.id},h('div',{class:'t'},h('div',{class:'nm'},t.tarefa),h('div',{class:'sb'},t.quem))));return;}
    r.push(h('label',{class:'card'+(t.feito?' chegou feito':''),'data-id':t.id},h('input',{type:'checkbox',style:'width:30px;height:30px;flex:none;accent-color:#14733F',checked:t.feito,onchange:e=>faz({tipo:'tarefa',alvo:t.id,feito:e.target.checked})}),h('div',{class:'t'},h('div',{class:'nm'},t.tarefa),h('div',{class:'sb'},t.quem+(t.feito&&t.por?' – feito por '+t.por:'')))));});
  return r;
}
function tAcontecer(s){
  const r=[h('div',{class:'regra'},'“Vou anotar o seu pedido e levar agora a quem decide.”'),h('p',{class:'sb',style:'margin:8px 2px'},'Nós apoiamos e registramos. Não discutimos nem decidimos.')];
  let t='';s.acontecer.forEach((a,i)=>{if(a.tipo!==t){t=a.tipo;r.push(h('h2',{},t==='Imprevisto'?'Imprevistos':t));}
    const d=h('details',{},h('summary',{},a.situacao),h('div',{},h('p',{},a.fazer),h('p',{},h('b',{},'Quem decide: '),a.decide)));d.open=abertos.has(i);d.addEventListener('toggle',()=>d.open?abertos.add(i):abertos.delete(i));r.push(d);});
  return r;
}
const DOCS=[
['Antes da posse'],
['bens','Declaração provisória de bens','Para o conselheiro que não trouxe a declaração definitiva. Ele escreve os bens e valores aproximados e entrega a definitiva até 08/01/2027.','O Dr. Arildo entrega em branco. O conselheiro preenche, assina, lacra no envelope e leva à Comissão.','Imprimir 21'],
['renda','Autorização de acesso ao Imposto de Renda','Quem não quer entregar a declaração de bens pode autorizar o acesso à declaração do Imposto de Renda. É uma ou outra.','O Dr. Arildo entrega em branco. O conselheiro preenche, assina, lacra no envelope e leva à Comissão.','Imprimir 21'],
['envelopes','Lista de entrega dos envelopes','Prova que o conselheiro entregou o envelope lacrado. Marcar D (definitiva), P (provisória) ou I (Imposto de Renda).','O conselheiro assina ao entregar. No fim, assina o membro da Comissão que recebeu.','Imprimir 1'],
['Posse dos conselheiros'],
[null,'Decisões do Cofen nº 570 e nº 576','A 570 homologa a eleição do Quadro I. A 576 designa os sete conselheiros do Quadro II/III.','A Comissão Eleitoral lê na abertura.','Imprimir 1 de cada'],
['presenca','Lista de presença','Mostra quem está no auditório. A Danielle usa na chamada nominal.','Comissão, conselheiros e autoridades assinam na chegada.','Imprimir 1'],
['termo','Termo individual de posse','Uma folha para cada conselheiro, já com o nome, e uma em branco. Acompanha a ata, mas não a substitui.','Cada conselheiro e a Danielle assinam, no púlpito.','Imprimir 1 jogo (22 folhas)'],
['atapose','Ata da posse','É o documento que registra a posse (Código Eleitoral, art. 52). Os espaços são preenchidos na hora.','A Comissão lê. A Danielle e os empossados assinam e rubricam.','Imprimir 1'],
['Eleição da Diretoria'],
['entrega','Lista de entrega das cédulas','Prova que cada conselheiro efetivo recebeu uma cédula. Não mostra em quem votou.','Os 11 efetivos assinam ao receber a cédula.','Imprimir 1'],
['cedula','Cédula de votação','O voto secreto. Na frente, a pessoa escreve só o número da lista, de 1 a 11. No verso ficam as regras e a rubrica de quem preside.','Ninguém assina.','Imprimir 11 e mais 4 de reserva, frente e verso'],
['ataeleicao','Ata da eleição da Diretoria','Registra o resultado: nomes, cargos, votos e mandato (art. 58).','Os efetivos, quem presidiu a eleição e quem escreveu a ata assinam.','Imprimir 1'],
['diretoria','Termo de posse da Diretoria','O presidente eleito assume e dá posse aos outros eleitos (art. 59). Vem logo depois da ata da eleição.','O presidente eleito e os empossados assinam.','Imprimir 1']];
const DECISOES=[['570','https://www.cofen.gov.br/decisao-cofen-n-570-de-15-de-dezembro-de-2026/'],['576','https://www.cofen.gov.br/decisao-cofen-no-576-de-16-de-dezembro-de-2026/']];
function tImprimir(s){
  const r=[h('p',{class:'sb',style:'margin:0 2px 4px'},'Os documentos estão na ordem em que serão usados na posse.')];let n=0;
  DOCS.forEach(([k,t,oque,quem,cop])=>{
    if(!t){r.push(h('h2',{},k));return;}n++;
    const lin=(a,b)=>h('p',{style:'margin:0 0 6px'},h('b',{},a),b);
    r.push(h('div',{class:'caixa'},h('div',{class:'nm',style:'font-weight:650;font-size:20px;margin-bottom:6px'},n+'. '+t),lin('O que é: ',oque),lin('Quem assina ou usa: ',quem),lin('Cópias: ',cop+'.'),
      k?h('button',{class:'bt larga',id:'pdf-'+k,style:'margin-top:6px',onclick:()=>gera(k,s)},'Ver PDF'):h('div',{style:'display:grid;gap:8px;margin-top:6px'},...DECISOES.map(([n,u])=>h('button',{class:'bt larga',id:'dec-'+n,onclick:()=>decisao(n,u)},'Ver a Decisão '+n)))));
  });
  r.push(h('p',{class:'sb',style:'margin:4px 2px 20px'},'O PDF abre na tela. Para mandar no WhatsApp, toque em Copiar página e cole na conversa.'));
  return r;
}
async function decisao(n,u){ // o PDF vem junto com o app; se faltar, abre o site do Cofen
  try{const r=await fetch('decisao-'+n+'.pdf');if(!r.ok)throw r.status;await mostraPdf('Decisão Cofen nº '+n+'/2026','Decisao Cofen '+n+'-2026.pdf',new Blob([await r.arrayBuffer()],{type:'application/pdf'}));}
  catch(_){window.open(u,'_blank','noopener');}
}
async function gera(tipo,s){
  if(treinando())s={...s,convidados:0,pessoas:s.pessoas.map(p=>({...p,chegou:''}))}; // hora de treino não vai para o papel
  try{
    const {doc,nome}=window.PDFs[tipo](s);
    await mostraPdf(DOCS.find(q=>q[0]===tipo&&q[1])[1],nome,doc.output('blob'));
  }catch(e){console.error(e);avisa('Não deu para gerar o PDF neste celular. Tente no computador.');}
}
function entrada(){
  if(!window.ENDERECO){$('#tela').replaceChildren(h('div',{class:'caixa',id:'entrada'},h('b',{},'O app ainda não foi ligado à planilha.'),h('p',{},'Falta colar o endereço no arquivo config.js.')));return;}
  const erro=h('p',{role:'alert',style:'color:var(--er);font-weight:600;margin:0 0 12px'});
  const entra=async(codigo,b)=>{const todos=document.querySelectorAll('#entrada button');todos.forEach(x=>x.disabled=true);erro.textContent='';
    try{const r=await fala({codigo,chave:chave(),ops:[]});if(r.ok){recebe(r);escolheNome(codigo,[...new Set([...r.equipe,'Comissão'])].filter(n=>r.perfil!=='marca'||!NAO_MARCAM.includes(n)));return;}
      if(r.erro==='link'&&!window.TESTE&&!$('#colar'))erro.after(colaLink(()=>entra(codigo)));
      erro.textContent=r.erro==='link'?'Falta a chave do link. Abra o app pelo link que o Glayson mandou ou cole o link ou a chave abaixo.':r.erro==='codigo'?'Esta letra não está valendo. Fale com o Glayson.':'A planilha não respondeu. Tente de novo.';}
    catch(_){erro.textContent='Sem internet. A primeira entrada precisa de sinal.';}
    todos.forEach(x=>x.disabled=false);};
  const op=(l,t,d,q)=>h('button',{class:'letra','data-letra':l,onclick:()=>entra(l)},h('b',{},l),h('span',{},h('strong',{},t),h('span',{},d),h('em',{},q)));
  $('#tela').replaceChildren(h('div',{id:'entrada',style:'margin-top:16px'},botaoRoteiro(),botaoBaixar(),h('h2',{},'Toque na sua letra'),
    op('R','Recepção','Marca quem chegou e inclui convidados.','Arildo, Glayson, Josane, Jonay, Rogério, Julia e Estefany'),
    op('E','Equipe','Só acompanha as chegadas e marca as próprias tarefas.','Todos: Arildo, Glayson, Josane, Jonay, Rogério, Julia, Estefany, Ernandes, Dra. Daniela, Comissão Eleitoral e Cleuzeni (só no dia 08/01/2027, para receber a declaração definitiva)'),erro));
}
function escolheNome(codigo,equipe){
  $('#tela').replaceChildren(h('div',{id:'entrada',style:'margin-top:16px'},h('h2',{},'Quem é você?'),...equipe.map(n=>h('button',{class:'bt leve larga',style:'margin-bottom:10px',onclick:()=>{sessao={codigo,nome:n};guarda.poe('sessao',sessao);aba='presenca';vistos=null;autoridades();$('#entrada').remove();desenha();sincroniza();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(_){}}},n,n==='Cleuzeni'&&h('span',{style:'display:block;font-weight:400;font-size:16px;padding-bottom:8px'},'Só no dia 08/01/2027: declaração definitiva')))));
}
function sai(){treino=[];eraTreino=false;sessao=null;base=null;vistos=null;form=null;['sessao','base','vistos'].forEach(guarda.tira);clearTimeout(dePe);desenha();scrollTo(0,0);}
$('#casa').addEventListener('click',()=>vaiPara('inicio'));
$('#quem').addEventListener('click',()=>{
  if(fila.length){avisa('Há marcações para enviar. Espere a internet antes de sair.');return;}
  pergunta('Sair e voltar para a tela de entrada?','Sair',sai);
});
addEventListener('online',sincroniza);
addEventListener('offline',()=>{semRede=true;desenha();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)sincroniza();});
preparaIphone();desenha();if(sessao)sincroniza();
if(!window.TESTE&&'serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
