'use strict';
// Mostra o PDF na tela, com opção de copiar a página, enviar e salvar.
let visorAberto=0,visorUrls=[];
function carrega(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error(src));};document.head.append(s);});}
async function leitor(){
  if(!window.pdfjsLib)await carrega('visor-lib.js');
  if(!window.pdfjsWorker)await carrega('visor-motor.js');
  return window.pdfjsLib;
}
function fechaVisor(){visorAberto++;visorUrls.forEach(u=>URL.revokeObjectURL(u));visorUrls=[];$('#visor').hidden=true;$('#visor').replaceChildren();document.body.style.overflow='';}
function baixa(blob,nome){const u=URL.createObjectURL(blob),a=h('a',{href:u,download:nome});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);avisa('PDF salvo: '+nome);}
async function copiaPagina(png,img){
  try{await navigator.clipboard.write([new ClipboardItem({'image/png':png})]);avisa('Copiado! Agora abra a conversa no WhatsApp e cole.');}
  catch(_){img.scrollIntoView({block:'center'});avisa(matchMedia('(pointer:coarse)').matches?'Segure o dedo em cima da página e escolha copiar ou compartilhar a imagem.':'Clique com o botão direito em cima da página e escolha copiar imagem.');}
}
async function mostraPdf(titulo,nome,blob){
  fechaVisor();const vez=visorAberto,v=$('#visor'),arq=new File([blob],nome,{type:'application/pdf'});
  const botoes=h('div',{class:'vbot'}),folhas=h('div',{class:'folhas'},h('p',{class:'vesp'},'Preparando o PDF…')),fecha=h('button',{class:'vfecha',onclick:fechaVisor},'Fechar');
  v.replaceChildren(h('div',{class:'vtopo'},h('b',{},titulo),fecha),botoes,folhas);v.hidden=false;v.scrollTop=0;document.body.style.overflow='hidden';fecha.focus();
  const salvar=f=>botoes.append(h('button',{class:'bt leve',id:'v-salvar',onclick:f},'Salvar PDF'));
  if(window.claude&&window.claude.use){ // dentro do link de teste: só salva para quem tem permissão
    window.claude.use('downloads').then(b=>{if(b&&vez===visorAberto)salvar(async()=>{try{await b.save({filename:nome,data:blob});avisa('PDF salvo: '+nome);}catch(_){avisa('O PDF não foi salvo. Toque de novo e confirme.');}});}).catch(()=>{});
  }else{
    if(navigator.canShare&&navigator.canShare({files:[arq]}))botoes.append(h('button',{class:'bt',id:'v-enviar',onclick:async()=>{try{await navigator.share({files:[arq],title:titulo});}catch(e){if(e.name!=='AbortError')avisa('Não deu para enviar. Use Copiar página ou Salvar PDF.');}}},'Enviar PDF'));
    salvar(()=>baixa(blob,nome));
  }
  try{
    const lib=await leitor(),doc=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer()),isEvalSupported:false,useSystemFonts:true}).promise;
    for(let i=1;i<=doc.numPages;i++){
      const pg=await doc.getPage(i),vp=pg.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
      await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
      const png=await new Promise(r=>c.toBlob(r,'image/png'));c.width=c.height=0;
      if(vez!==visorAberto){doc.destroy();return;}
      const u=URL.createObjectURL(png);visorUrls.push(u);
      const img=h('img',{src:u,alt:titulo+', página '+i+' de '+doc.numPages});
      if(i===1)folhas.replaceChildren();
      folhas.append(h('section',{},h('div',{class:'vlin'},h('span',{},'Página '+i+' de '+doc.numPages),h('button',{class:'bt mini copia',onclick:()=>copiaPagina(png,img)},'Copiar página')),img));
    }
    doc.destroy();
  }catch(e){console.error(e);if(vez===visorAberto)folhas.replaceChildren(h('p',{class:'vesp'},'Não deu para mostrar o PDF neste aparelho. '+(window.claude?'Tente em outro celular ou no computador.':'Toque em Salvar PDF.')));}
}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#visor').hidden)fechaVisor();});
