'use strict';
// PDFs em A4, feitos no próprio celular (funcionam sem internet)
(()=>{
const AZ=[11,37,69],CZ=[82,98,122];
const novo=(o)=>new window.jspdf.jsPDF({orientation:o||'portrait',unit:'mm',format:'a4',compress:true});
const cen=(d,t,y,x=105)=>d.text(t,x,y,{align:'center'});
function topo(d,titulo){
  d.addImage(window.LOGO,'JPEG',75,9,60,14.9);
  d.setFont('helvetica','bold');d.setFontSize(15);d.setTextColor(...AZ);cen(d,titulo,37);d.setTextColor(0);
}
function rodape(d){const n=d.getNumberOfPages();for(let i=1;i<=n;i++){d.setPage(i);d.setFont('helvetica','normal');d.setFontSize(9);d.setTextColor(...CZ);cen(d,'Posse – Gestão 2027/2029  |  Página '+i+' de '+n,290);}}
function cabe(d,t,w,max,min){let s=max;d.setFontSize(s);while(s>min&&d.getTextWidth(t)>w){s-=.5;d.setFontSize(s);}
  if(d.getTextWidth(t)>w){while(t.length>3&&d.getTextWidth(t+'...')>w)t=t.slice(0,-1);t=t.trim()+'...';}return t;}
function tabela(d,y,cols,linhas,alt,novaPag,fim=280){
  const x0=15,cab=()=>{d.setFillColor(...AZ);d.rect(x0,y,180,8,'F');d.setTextColor(255);d.setFont('helvetica','bold');d.setFontSize(10);let x=x0;cols.forEach(c=>{d.text(c[0],x+2,y+5.4);x+=c[1];});d.setTextColor(0);y+=8;};
  if(y+8+alt>fim){d.addPage();y=novaPag;}
  cab();d.setDrawColor(150);d.setLineWidth(.2);
  linhas.forEach(l=>{if(y+alt>fim){d.addPage();y=novaPag;cab();}let x=x0;cols.forEach((c,i)=>{d.rect(x,y,c[1],alt);const v=String(l[i]==null?'':l[i]);if(v){d.setFont('helvetica','normal');const t=cabe(d,v,c[1]-4,11,7);d.text(t,x+2,y+alt/2+1.4);}x+=c[1];});y+=alt;});
  return y;
}
const hr=iso=>{const x=new Date(iso);return iso&&!isNaN(x)?x.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'';};
const ord=l=>l.slice().sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
function presenca(s){
  const d=novo();topo(d,'LISTA DE PRESENÇA – POSSE DOS CONSELHEIROS');d.setFont('helvetica','normal');d.setFontSize(11);cen(d,'29/12/2026, 14 horas – Auditório, térreo',44);
  let y=50;const G=[['COM','Comissão Eleitoral'],['Q1E','Quadro I – Efetivos'],['Q1S','Quadro I – Suplentes'],['Q2E','Quadro II/III – Efetivos'],['Q2S','Quadro II/III – Suplentes'],['CONV','Autoridades']];
  G.forEach(([g,t])=>{const l=s.pessoas.filter(p=>p.grupo===g).map((p,i)=>[i+1,p.nome,g==='CONV'?p.cargo:p.coren,hr(p.chegou),'']);if(g==='CONV'){const n=l.length;for(let i=0;i<8;i++)l.push([n+i+1,'','','','']);}
    if(y+26>280){d.addPage();y=18;}d.setFont('helvetica','bold');d.setFontSize(12);d.setTextColor(...AZ);d.text(t,15,y+5);d.setTextColor(0);y=tabela(d,y+8,g==='CONV'?[['Nº',10],['Nome',56],['Cargo ou órgão',50],['Chegada',18],['Assinatura',46]]:[['Nº',10],['Nome',68],['Coren-GO nº',30],['Chegada',18],['Assinatura',54]],l,9,18)+6;});
  if(y+12>280){d.addPage();y=18;}d.setFont('helvetica','bold');d.setFontSize(12);d.setTextColor(...AZ);d.text('Total de convidados: '+(s.convidados||'________'),15,y+5);d.setTextColor(0);
  rodape(d);return {doc:d,nome:'Lista de Presenca.pdf'};
}
function entrega(s){
  const d=novo();topo(d,'LISTA DE ENTREGA DAS CÉDULAS');d.setFont('helvetica','normal');d.setFontSize(11);
  cen(d,'Eleição da Diretoria, do Delegado Regional e de seu suplente – 29/12/2026',44);
  d.text(d.splitTextToSize('Assino que recebi uma cédula de votação em branco. Esta lista não registra o voto.',180),15,53);
  const y=tabela(d,59,[['Nº',10],['Conselheiro(a) efetivo(a)',76],['Coren-GO nº',32],['Assinatura',62]],ord(s.pessoas.filter(p=>p.recebe)).map((p,i)=>[i+1,p.nome,p.coren,'']),12,18);
  d.setFont('helvetica','normal');d.setFontSize(11);let z=y+12;if(z+45>280){d.addPage();z=25;}
  d.text('Cédulas entregues: ________    Cédulas não usadas: ________',15,z);d.line(55,z+28,155,z+28);cen(d,'Quem presidiu a eleição',z+34);
  rodape(d);return {doc:d,nome:'Lista de Entrega das Cedulas.pdf'};
}
// formulário em branco: o app não guarda nada do que for escrito nele
function bens(){
  const d=novo();topo(d,'DECLARAÇÃO PROVISÓRIA DE BENS E VALORES');d.setFont('helvetica','normal');d.setFontSize(11.5);let y=50;
  const L=(t,e=7.5)=>{const l=d.splitTextToSize(t,180);d.text(l,15,y);y+=(l.length-1)*5.6+e;},U=n=>'_'.repeat(n);
  L('Eu, '+U(72)+',',8.5);L('CPF nº '+U(26)+', Coren-GO nº '+U(26)+',',8.5);
  L('conselheiro(a) (   ) efetivo(a)  (   ) suplente do Coren-GO, triênio 2027/2029, declaro, para a posse, conforme o art. 51, § 1º, do Código Eleitoral (Resolução Cofen nº 791/2025) e o art. 13 da Lei nº 8.429/1992, que:',8.5);
  L('(   ) entrego cópia da minha última declaração do Imposto de Renda, com o recibo da Receita Federal.');
  L('(   ) sou isento(a) de apresentar a declaração do Imposto de Renda.');L('(   ) não possuo bens e valores a declarar.');L('(   ) possuo os bens e valores abaixo:',4);
  y=tabela(d,y,[['Nº',10],['Bem ou valor (imóvel, veículo, conta, aplicação, outros)',115],['Valor aproximado (R$)',55]],[1,2,3,4,5,6,7].map(n=>[n,'','']),9,18)+8;
  d.setFont('helvetica','normal');d.setFontSize(11.5);d.setFont('helvetica','bold');L('Observação: esta declaração é provisória. Comprometo-me a entregar a declaração definitiva, com os valores, até 8 de janeiro de 2027, à Cleuzeni, no Financeiro do Coren-GO, para substituir esta.',8);d.setFont('helvetica','normal');L('Declaro que as informações são verdadeiras.',6.5);L('Goiânia, 29 de dezembro de 2026.',13);
  d.line(55,y,155,y);cen(d,'Assinatura do(a) conselheiro(a)',y+5);d.setFontSize(9.5);cen(d,'Entregar em envelope lacrado, com o nome do(a) conselheiro(a) por fora.',y+11);
  y+=17;d.setLineDashPattern([2,1.5],0);d.line(15,y,195,y);d.setLineDashPattern([],0);y+=9;d.setFontSize(11.5);
  L('PROTOCOLO. Recebi de '+U(46)+' um envelope lacrado, com a declaração provisória. Entregar a definitiva até 08/01/2027, à Cleuzeni, no Financeiro.',8);L('Data: ____/____/______   Hora: ____:____   Quem recebeu: '+U(28));
  rodape(d);return {doc:d,nome:'Declaracao Provisoria de Bens.pdf'};
}
// monta os textos do modelos.js
function monta(m){
  const d=novo(),x0=m.ata?22:15,larg=195-x0,fim=m.ata?272:280;let y=0,n=0,primeira=true;
  const pag=()=>{d.addPage();y=20;};
  const num=yy=>{if(!m.ata)return;n++;d.setFont('helvetica','normal');d.setFontSize(8);d.setTextColor(...CZ);d.text(String(n),18,yy,{align:'right'});d.setTextColor(0);};
  const rico=(t,tam,centro,just)=>{if(just)t=t.replace(/_{10,}/g,u=>u.replace(/(____)(?=_)/g,'$1\u200b')); // **negrito** com quebra de linha
    d.setFontSize(tam);const pal=[];let b=false;t.split('**').forEach((q,i)=>{b=i%2===1;q.split(/(\s+|\u200b)/).forEach(w=>{if(w&&w!=='\u200b')pal.push([w,b]);});});
    const w=([x,b])=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(tam);return d.getStringUnitWidth(x,{doKerning:false})*tam/d.internal.scaleFactor+(x.match(/_/g)||[]).length*.045;};
    const lin=[[]];let c=0;pal.forEach(q=>{const l=w(q),esp=/^\s+$/.test(q[0]);if(c+l>larg&&!esp&&lin[lin.length-1].length){lin.push([]);c=0;}if(esp&&!lin[lin.length-1].length)return;lin[lin.length-1].push(q);c+=l;});
    const alt=tam*(just?.53:.485);lin.forEach((l,il)=>{while(l.length&&/^\s+$/.test(l[l.length-1][0]))l.pop();if(y+alt>fim)pag();y+=alt;num(y);const tot=l.reduce((a,q)=>a+w(q),0);const ne=l.filter(q=>/^\s+$/.test(q[0])).length,ex=just&&il<lin.length-1&&ne?(larg-tot)/ne:0;let x=centro?105-tot/2:x0;l.forEach(q=>{const lq=w(q)+(/^\s+$/.test(q[0])?ex:0);d.text(q[0],x,y);x+=lq;});});y+=2.6;};
  m.b.forEach((q,k)=>{const [tp,a,b,c]=q;
    if(tp==='t'){if(primeira)d.addImage(window.LOGO,'JPEG',75,9,60,14.9);y=primeira?33:24;primeira=false;d.setFont('helvetica','bold');d.setFontSize(14.5);d.setTextColor(...AZ);d.splitTextToSize(a,176).forEach(l=>{cen(d,l,y);y+=6.4;});y-=1;d.setTextColor(0);}
    else if(tp==='c')rico(a,11,true);else if(tp==='p')rico(a,b||11);else if(tp==='a')rico(a,11,false,true);else if(tp==='n'){if(y+22>fim)pag();y+=9.5;num(y);d.setFont('helvetica','bold');d.setFontSize(11);d.text(a,x0,y);}else if(tp==='l'){if(y+8>fim)pag();y+=b?10.5:7.6;num(y);d.setFont('helvetica','normal');d.setFontSize(b?10:11);d.text(a,x0,y);d.setDrawColor(60);d.setLineWidth(.25);const xi=b?x0+b:x0+d.getTextWidth(a)+2;d.line(xi,y+.6,b?195:185,y+.6);}
    else if(tp==='e')y+=a;else if(tp==='pb')pag();
    else if(tp==='h'){if(y+30>fim)pag();y+=7;d.setFont('helvetica','bold');d.setFontSize(12.5);d.setTextColor(...AZ);d.text(a,x0,y);d.setTextColor(0);y+=2.5;}
    else if(tp==='tb')y=tabela(d,y,a,b,c,18,fim);
    else if(tp==='s'){if(y+24>fim)pag();y+=14;d.setDrawColor(60);d.setLineWidth(.3);d.line(55,y,155,y);d.setFontSize(11);if(a){d.setFont('helvetica','bold');y+=5;cen(d,a,y);}d.setFont('helvetica','normal');y+=5;cen(d,b,y);y+=2;}
  });
  const t=d.getNumberOfPages();for(let i=1;i<=t;i++){d.setPage(i);d.setFont('helvetica','normal');d.setFontSize(9);if(m.ata){d.setTextColor(0);d.text('Rubricas: '+'_'.repeat(78),22,282);}d.setTextColor(...CZ);cen(d,m.rodape||('Posse – Gestão 2027/2029'+(t>1?'  |  Página '+i+' de '+t:'')),290);}
  return {doc:d,nome:m.nome+'.pdf'};
}
const doModelo=k=>s=>monta(window.MODELOS[k](s));
window.PDFs={presenca,entrega,bens,renda:doModelo('renda'),envelopes:doModelo('envelopes'),atapose:doModelo('atapose'),cedula:doModelo('cedula'),ataeleicao:doModelo('ataeleicao'),diretoria:doModelo('diretoria')};
})();
