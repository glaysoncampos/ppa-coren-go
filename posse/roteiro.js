'use strict';
// Roteiro do dia: só para ler. As marcações ficam na aba Tarefas.
const ROTEIRO=[
['Segunda','Segunda, 28/12: preparar',[
 ['Arrumar a impressora, com papel e tinta','Ernandes'],
 ['Testar computador, telão, som, internet e o vídeo da presidente','Ernandes'],
 ['Fazer a etiqueta “CONVIDADO”','Ernandes'],
 ['Imprimir as etiquetas','Rogério'],
 ['Imprimir as placas e a lista de presença','Josane'],
 ['Separar a urna, as canetas e 30 envelopes','Josane'],
 ['Arrumar o auditório: mesa principal e lugares','Glayson e Josane'],
 ['Separar o auditório em três partes: conselheiros, autoridades e convidados','Josane'],
 ['Combinar café, água, copos e limpeza','Julia'],
 ['Preparar o equipamento das fotos','Estefany'],
 ['Mandar o termo individual de posse para a Danielle aprovar','Glayson'],
 ['Reunir a equipe e testar o app','Arildo, Glayson e Josane']]],
['Antes','Terça, 29/12: antes das 14 horas',[
 ['Limpar o auditório, a copa e os banheiros','Julia'],
 ['Colar as placas que indicam o auditório','Glayson e Josane'],
 ['Conferir o auditório e os materiais','Arildo e Glayson'],
 ['Ligar o computador e a impressora','Ernandes'],
 ['Colocar a arte da posse no telão','Ernandes'],
 ['Preparar o púlpito para assinar os termos','Glayson'],
 ['Deixar a lista de presença e a caneta na recepção','Josane'],
 ['Fazer e servir o café e a água','Julia'],
 ['Receber os conselheiros e marcar a chegada no app','Jonay e Rogério'],
 ['Perguntar na porta: “É autoridade ou convidado?”','Glayson'],
 ['Entregar os formulários e o envelope a quem precisar','Arildo'],
 ['Receber os envelopes lacrados e colher a assinatura na lista','Comissão Eleitoral',1],
 ['Levar os nomes das autoridades para a mesa','Glayson']]],
['Durante','Terça, 14 horas: a posse',[
 ['Abrir a reunião e conferir quem está presente','Comissão Eleitoral',1],
 ['Ler as Decisões do Cofen','Comissão Eleitoral',1],
 ['Fazer a chamada nominal e dar a posse','Danielle',1],
 ['Cada conselheiro assina o termo no púlpito','Danielle',1],
 ['Ler e assinar a ata da posse','Comissão Eleitoral',1],
 ['Escolher quem vai presidir a eleição interna','Conselheiros efetivos',1],
 ['Registrar as candidaturas','Presidente da eleição',1],
 ['Pausa: preparar e imprimir as cédulas','Josane'],
 ['Levar a urna e entregar a quem preside a eleição','Josane'],
 ['Votação e contagem dos votos','Presidente da eleição',1],
 ['Anunciar o resultado, ler e assinar a ata da eleição','Presidente da eleição',1],
 ['Dar posse à nova Diretoria e assinar o termo','Presidente eleito',1],
 ['Discurso de encerramento da nova Diretoria','Glayson combina antes'],
 ['Passar o vídeo da Dra. Thais Luane, Presidente','Ernandes'],
 ['Foto oficial','Estefany, com apoio da Josane']],
 'Durante toda a posse: Jonay cuida da entrada, Estefany tira as fotos e a Dra. Daniela apoia a Comissão. Arildo, Glayson e Josane anotam os problemas e levam a quem decide.'],
['Depois','Terça: depois da posse',[
 ['Entregar à Comissão a lista de presença assinada','Josane'],
 ['Pedir à Comissão os nomes de quem deixou a declaração provisória e passar para a Cleuzeni','Arildo'],
 ['Recolher placas e materiais','Glayson e Josane'],
 ['Limpar o auditório e a copa','Julia'],
 ['Sexta, 08/01/2027: receber as declarações definitivas','Cleuzeni']]]];
function botaoRoteiro(){return h('button',{class:'bt larga',id:'ver-roteiro',style:'margin:0 0 14px;min-height:60px;font-size:20px',onclick:abreRoteiro},'Ver o roteiro do dia');}
function abreRoteiro(){
  fechaVisor();const v=$('#visor'),fecha=h('button',{class:'vfecha',onclick:()=>{fechaVisor();const b=$('#ver-roteiro');b&&b.focus({preventScroll:true});}},'Fechar');
  const topo=h('div',{class:'vtopo'},h('b',{},'Roteiro do dia'),fecha);
  const corpo=ROTEIRO.map(([,t,passos,nota],i)=>h('section',{class:'rot',id:'rot-'+i},h('h2',{},t),nota&&h('p',{class:'aviso'},nota),
    h('ol',{},...passos.map(([x,q,com])=>h('li',{class:com?'com':null},h('div',{},h('div',{class:'nm'},x),h('div',{class:'sb'},q)))))));
  const vai=i=>{const e=$('#rot-'+i);v.scrollTop+=e.getBoundingClientRect().top-topo.getBoundingClientRect().bottom;};
  v.replaceChildren(topo,h('div',{class:'folhas'},h('div',{class:'filtro pula'},...ROTEIRO.map((f,i)=>h('button',{onclick:()=>vai(i)},f[0]))),
    h('p',{class:'legenda'},h('i',{}),'Azul: equipe de apoio',h('i',{class:'com'}),'Cinza: Comissão Eleitoral e conselheiros'),...corpo));
  v.hidden=false;v.scrollTop=0;document.body.style.overflow='hidden';fecha.focus();
}
