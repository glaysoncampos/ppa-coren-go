'use strict';
// Roteiro do dia: só para ler. As marcações ficam na aba Tarefas.
const ROTEIRO=[
['Segunda','Segunda, 28/12: preparar',[
 ['Arrumar a impressora, com papel e tinta','Ernandes'],
 ['Testar computador, telão, som, internet e o vídeo da presidente','Ernandes'],
 ['Fazer a etiqueta “CONVIDADO”','Ernandes'],
 ['Imprimir as etiquetas','Rogério'],
 ['Imprimir as placas, a lista de presença e as cédulas','Josane'],
 ['Separar a urna, as canetas, 30 envelopes e o Código Eleitoral impresso','Josane'],
 ['Arrumar o auditório: mesa principal e lugares','Glayson e Josane'],
 ['Separar o auditório em três partes: conselheiros, autoridades e convidados','Josane'],
 ['Combinar café, água, copos e limpeza','Julia'],
 ['Preparar o equipamento das fotos','Estefany'],
 ['Mandar as atas e a cédula para a Danielle conferir','Glayson'],
 ['Reunir a equipe e testar o app','Arildo, Glayson e Josane']]],
['Antes','Terça, 29/12: antes das 14 horas',[
 ['Limpar o auditório, a copa e os banheiros','Julia'],
 ['Colar as placas que indicam o auditório','Glayson e Josane'],
 ['Conferir o auditório e os materiais','Arildo e Glayson'],
 ['Ligar o computador e a impressora','Ernandes'],
 ['Colocar a arte da posse no telão','Ernandes'],
 ['Preparar o púlpito para assinar a ata da posse','Glayson'],
 ['Deixar a lista de presença e a caneta na recepção','Josane'],
 ['Fazer e servir o café e a água','Julia'],
 ['Receber os conselheiros e marcar a chegada no app','Jonay e Rogério'],
 ['Perguntar na porta: “É autoridade ou convidado?”','Rogério'],
 ['Entregar um envelope a cada conselheiro, para a declaração do Imposto de Renda','Arildo'],
 ['Conferir a declaração, assinar com o conselheiro e só depois lacrar o envelope','Comissão Eleitoral',1],
 ['Levar os nomes das autoridades para a mesa','Rogério']]],
['Durante','Terça, 14 horas: a posse',[
 ['Antes de abrir a posse: passar o vídeo da Dra. Thaís Luane, Presidente','Ernandes'],
 ['Abrir a reunião e conferir quem está presente','Comissão Eleitoral',1],
 ['Ler as Decisões do Cofen','Comissão Eleitoral',1],
 ['Ler a ata da posse e chamar cada conselheiro, que assina no púlpito','Comissão Eleitoral',1],
 ['Declarar a posse','Danielle',1],
 ['Escolher quem vai presidir a eleição interna','Conselheiros efetivos',1],
 ['Levar a urna e as cédulas prontas a quem preside a eleição','Josane'],
 ['Ler os artigos 54 a 61 do Código Eleitoral','Presidente da eleição',1],
 ['Mostrar a urna vazia e rubricar o verso das cédulas','Presidente da eleição',1],
 ['Chamar os 11 efetivos em ordem alfabética','Presidente da eleição',1],
 ['Votação e contagem dos votos','Presidente da eleição',1],
 ['Anunciar o resultado, ler e assinar a ata da eleição','Presidente da eleição',1],
 ['Dar posse à nova Diretoria e assinar o termo','Presidente eleito',1],
 ['Palavra aos novos diretores e discurso de encerramento','Nova Diretoria; Glayson avisa antes'],
 ['Foto oficial','Estefany, com apoio da Josane'],
 ['Tour da nova gestão pelo Conselho','Quem acompanha: a definir']],
 'Durante toda a posse: Jonay cuida da entrada, Estefany tira as fotos e a Dra. Daniela apoia a Comissão. Arildo, Glayson e Josane anotam os problemas e levam a quem decide.'],
['Depois','Terça: depois da posse',[
 ['Entregar à Comissão a lista de presença assinada','Josane'],
 ['Conferir com a Comissão se todos entregaram o envelope lacrado','Arildo'],
 ['Recolher placas e materiais','Glayson e Josane'],
 ['Limpar o auditório e a copa','Julia']]]];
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
