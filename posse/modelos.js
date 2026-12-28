'use strict';
// Textos dos documentos, sem nomes de conselheiros: eles vêm da planilha.
(()=>{
const U=n=>'_'.repeat(n),L=78,CE='Código Eleitoral do Sistema Cofen/Conselhos Regionais de Enfermagem';
const ord=l=>l.slice().sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'));
const cons=s=>s.pessoas.filter(p=>/^Q/.test(p.grupo)),com=s=>s.pessoas.find(p=>p.id==='COM-1')||{nome:U(36),coren:U(12)};
const quadro=p=>(/^Q1/.test(p.grupo)?'I':'II/III')+', '+(/E$/.test(p.grupo)?'efetivo':'suplente');
const ABRE='Aos vinte e nove dias do mês de dezembro de dois mil e vinte e seis, às ____h____, no auditório do Conselho Regional de Enfermagem de Goiás (Coren-GO), no térreo da sede situada na Quinta Avenida, esquina com a 11ª Avenida, Quadra 102, Lote 21/11, Setor Leste Universitário, em Goiânia, Goiás, na '+U(12)+' Reunião Extraordinária de Plenário, ';
const M={
renda:()=>({nome:'Autorizacao de Acesso ao Imposto de Renda',b:[
 ['t','AUTORIZAÇÃO DE ACESSO À DECLARAÇÃO DO IMPOSTO DE RENDA'],['e',4],
 ['p','Eu, '+U(72)+','],['p','CPF nº '+U(26)+', Coren-GO nº '+U(26)+','],
 ['p','conselheiro(a) (   ) efetivo(a)  (   ) suplente do Coren-GO para o triênio 2027/2029, autorizo o acesso à minha declaração anual do Imposto de Renda da Pessoa Física, apresentada à Receita Federal, pelas autoridades competentes.'],
 ['p','Esta autorização atende ao art. 51, § 1º, do Código Eleitoral aprovado pela Resolução Cofen nº 791/2025. Ela vale durante o meu mandato.'],
 ['p','O documento será guardado em envelope lacrado na secretaria do Conselho, à disposição das autoridades competentes.'],['e',3],
 ['p','Goiânia, 29 de dezembro de 2026.'],['s','','Assinatura do(a) conselheiro(a)'],['e',4],['c','Entregar em envelope lacrado, com o nome do(a) conselheiro(a) por fora.']]}),
envelopes:s=>({nome:'Lista de Entrega dos Envelopes',b:[
 ['t','LISTA DE ENTREGA DOS ENVELOPES'],['c','Posse da gestão 2027/2029 – 29 de dezembro de 2026 – Auditório da sede do Coren-GO'],
 ['p','Ao assinar, confirmo que entreguei, em **envelope lacrado**, o documento marcado abaixo, exigido para a posse.'],
 ['p','**D** = declaração definitiva   **P** = declaração provisória   **I** = acesso ao Imposto de Renda'],
 ['tb',[['Nº',10],['Conselheiro(a)',78],['Entregou',36],['Assinatura',56]],ord(cons(s)).map((p,i)=>[i+1,p.nome,'(  ) D  (  ) P  (  ) I','']),7.5],['e',2],
 ['p','Total de envelopes recebidos: ________          Data e hora: ____/____/______, às ____h____'],
 ['p','**Recebido por membro da Comissão Eleitoral**'],['p','Nome: '+U(34)+'  Assinatura: '+U(30)],
 ['p','**Base:** Código Eleitoral, Resolução Cofen nº 791/2025. Art. 51, § 1º: entrega em envelope lacrado, guardado na secretaria do Conselho. Art. 19, § 3º, VI: cabe à Comissão Eleitoral dar posse aos eleitos.',9]]}),
atapose:s=>({nome:'Ata da Posse',ata:1,b:[
 ['t','ATA DA REUNIÃO DE PLENÁRIO PARA POSSE DOS CONSELHEIROS DO COREN-GO – TRIÊNIO 2027/2029'],
 ['p',ABRE+'reuniram-se os conselheiros nomeados nesta ata para a posse nos mandatos do triênio 2027/2029, conforme convocação '+U(40)+'.'],
 ['p','**1. Abertura.** A reunião foi aberta e conduzida pela presidente da Comissão Eleitoral do Coren-GO, '+com(s).nome+', Coren-GO nº '+com(s).coren+', com a presença dos membros da Comissão Eleitoral que assinaram a lista de presença.'],
 ['p','**2. Fundamento.** A presidente informou que a posse ocorre nos termos dos arts. 50 a 52 do '+CE+', aprovado pela Resolução Cofen nº 791/2025 e suas alterações; da Decisão Cofen nº 570/2026, que homologou o resultado da eleição do Quadro I; e da Decisão Cofen nº 576/2026, que designou quatro conselheiros efetivos e três suplentes para o Quadro II/III. As Decisões foram lidas.'],
 ['p','**3. Declaração de bens.** Os empossados apresentaram declaração de bens ou autorização de acesso à declaração do Imposto de Renda, conforme o art. 51, § 1º, do Código Eleitoral. Os documentos foram recebidos em envelopes lacrados, para guarda na secretaria do Conselho, conforme a lista de entrega dos envelopes.'],
 ['p','**4. Posse.** A presidente da Comissão Eleitoral chamou cada conselheiro pelo nome e declarou empossados, para o mandato de 1º de janeiro de 2027 a 31 de dezembro de 2029, os conselheiros relacionados no fim desta ata que a assinaram.'],
 ['p','**5. Presenças e ausências.** Compareceram ______ conselheiros. Ausências e justificativas:'],['p',U(L)],['p',U(L)],
 ['p','**6. Eleição da Diretoria.** A presidente informou que a eleição da Diretoria, do Delegado Regional e de seu suplente ocorre nesta mesma data, com registro em ata específica.'],
 ['p','**7. Ocorrências:**'],['p',U(L)],['p',U(L)],
 ['p','**8. Encerramento.** Nada mais havendo a tratar, a posse foi encerrada às ____h____. Eu, '+U(42)+', lavrei esta ata, que, lida e aprovada, segue assinada pela presidente da Comissão Eleitoral e pelos empossados.'],
 ['pb'],
 ['h','Empossados'],['p','Quem não assinou não tomou posse nesta data.'],
 ['tb',[['Nº',10],['Nome',66],['Coren-GO nº',26],['Quadro e vaga',30],['Assinatura',48]],cons(s).map((p,i)=>[i+1,p.nome,p.coren,quadro(p),'']),7.9],['s',com(s).nome,'Presidente da Comissão Eleitoral – autoridade que deu posse'],['s','','Responsável pela lavratura']]}),
ataeleicao:s=>({nome:'Ata da Eleicao da Diretoria',ata:1,b:[
 ['t','ATA DA ELEIÇÃO DA DIRETORIA, DO DELEGADO REGIONAL E DE SEU SUPLENTE – COREN-GO, TRIÊNIO 2027/2029'],
 ['p',ABRE+'reuniram-se os conselheiros efetivos empossados nesta data para eleger a Diretoria, o Delegado Regional e seu suplente, nos termos dos arts. 54 a 60 do Código Eleitoral, aprovado pela Resolução Cofen nº 791/2025 e suas alterações.'],
 ['p','**1. Presidência dos trabalhos.** Os conselheiros efetivos escolheram, entre seus pares, '+U(44)+' para presidir a eleição.'],
 ['p','**2. Presenças.** Participaram da votação ______ conselheiros efetivos, que assinam no fim desta ata. Orientação recebida sobre o voto dos conselheiros designados (documento, número e data): '+U(40)],
 ['p','**3. Votação.** A urna foi mostrada vazia aos presentes. Cada conselheiro efetivo recebeu uma cédula padronizada, rubricada no verso por quem presidiu, e votou em segredo, inclusive quem presidiu os trabalhos.'],
 ['p','**4. Apuração.** Foram convidados como escrutinadores '+U(34)+' e '+U(34)+'. Cédulas entregues: ______. Cédulas recebidas na urna: ______. O número de cédulas foi conferido com o de votantes. Resultado:'],
 ['tb',[['Cargo',46],['Eleito(a)',60],['Coren-GO nº',26],['Votos',15],['Brancos',18],['Nulos',15]],['Presidente','Secretário(a)','Tesoureiro(a)','Delegado(a) Regional','Suplente de Delegado(a)'].map(c=>[c,'','','','','']),9],['e',4],
 ['p','Demais votados, por cargo, com o número de votos:'],['p',U(L)],['p',U(L)],['p',U(L)],
 ['p','**5. Votos nulos e desempate.** Motivo de cada voto nulo. Em caso de empate, foi eleito o mais velho (art. 58, parágrafo único):'],['p',U(L)],
 ['p','**6. Proclamação.** Foram proclamados eleitos os conselheiros acima, com mandato de 1º de janeiro de 2027 a 31 de dezembro de 2029. A reunião foi suspensa para a lavratura desta ata, que foi lida e aprovada.'],
 ['p','**7. Posse da Diretoria.** Lida e aprovada esta ata, a presidência da reunião passa ao conselheiro eleito Presidente, que dará posse aos demais eleitos, com exercício a partir de 1º de janeiro de 2027. A posse será registrada em termo próprio, logo depois desta ata (Código Eleitoral, art. 59).'],
 ['p','**8. Publicação.** O resultado será proclamado por decisão do Conselho, a ser publicada na Imprensa Oficial e no site do Coren-GO.'],
 ['p','**9. Ocorrências:**'],['p',U(L)],['p',U(L)],
 ['p','**10. Encerramento.** Os trabalhos da eleição foram encerrados às ____h____. Eu, '+U(42)+', lavrei esta ata, que segue assinada.'],
 ['s','','Conselheiro(a) que presidiu a eleição'],['s','','Presidente eleito(a)'],['s','','Responsável pela lavratura'],
 ['h','Assinaturas dos conselheiros efetivos'],['tb',[['Nº',10],['Nome',84],['Assinatura',86]],ord(s.pessoas.filter(p=>p.recebe)).map((p,i)=>[i+1,p.nome,'']),8]]}),
diretoria:()=>({nome:'Termo de Posse da Diretoria',b:[
 ['t','TERMO DE POSSE DA DIRETORIA, DO DELEGADO REGIONAL E DE SEU SUPLENTE'],['c','Coren-GO – Triênio 2027/2029'],
 ['p','Aos vinte e nove dias do mês de dezembro de dois mil e vinte e seis, às ____h____, no auditório da sede do Conselho Regional de Enfermagem de Goiás (Coren-GO), em Goiânia, Goiás, depois de lida e aprovada a ata da eleição, o(a) conselheiro(a) eleito(a) Presidente assumiu a presidência da reunião e deu posse aos demais eleitos, conforme o art. 59 do '+CE+' (Resolução Cofen nº 791/2025 e alterações).'],
 ['h','Presidente eleito(a), que deu posse'],['tb',[['Nome',88],['Coren-GO nº',32],['Assinatura',60]],[['','','']],13],['e',4],
 ['h','Empossados'],['tb',[['Cargo',48],['Nome',54],['Coren-GO nº',28],['Assinatura',50]],['Secretário(a)','Tesoureiro(a)','Delegado(a) Regional','Suplente de Delegado(a)'].map(c=>[c,'','','']),13],['e',5],
 ['p','**Mandato:** de 1º de janeiro de 2027 a 31 de dezembro de 2029, com exercício a partir de 1º de janeiro de 2027.'],
 ['p','Depois da posse, a reunião foi encerrada às ____h____.'],
 ['p','Este termo segue a Ata da Eleição da Diretoria, do Delegado Regional e de seu Suplente, da mesma data.']]}),
cedula:s=>({nome:'Cedula de Votacao',b:[
 ['t','CÉDULA DE VOTAÇÃO'],['c','Eleição da Diretoria, do Delegado Regional e de seu suplente – Triênio 2027/2029'],
 ['p','**Como votar:** em cada cargo, escreva só o **número da lista** (de 1 a 11) da pessoa escolhida.'],
 ['tb',[['Cargo',122],['Seu voto (1 a 11)',58]],['Presidente','Secretário(a)','Tesoureiro(a)','Delegado(a) Regional','Suplente de Delegado(a) Regional'].map(c=>[c,'']),14],['e',4],
 ['h','Conselheiros efetivos'],['tb',[['Nº',12],['Nome',90],['Coren-GO nº',36],['Categoria',42]],ord(s.pessoas.filter(p=>p.naCedula)).map((p,i)=>[i+1,p.nome,p.coren,/ENF/.test(p.coren)?'Enfermeiro(a)':'Técnico(a)']),7.6],['e',6],
 ['c','**Não assine nem escreva nomes nesta cédula. Leia as regras no verso.**'],['pb'],
 ['t','REGRAS DA VOTAÇÃO'],['h','1. Não repita a mesma pessoa'],
 ['p','É **nulo** o voto que indicar o mesmo nome para mais de um cargo, **exceto para Delegado Regional** (art. 56, § 5º).'],
 ['p','Exemplo: a mesma pessoa pode ser votada para Presidente e para Delegado Regional, ou para Secretário e para Delegado Regional, sem anular o voto.'],
 ['h','2. Quem pode ocupar cada cargo'],['tb',[['Cargo',90],['Quem pode ser votado',90]],[['Presidente','Só enfermeiro(a)'],['Secretário(a)','Só enfermeiro(a)'],['Tesoureiro(a)','Técnico(a) ou auxiliar de enfermagem*'],['Delegado(a) Regional','Só enfermeiro(a)'],['Suplente de Delegado(a) Regional','Só enfermeiro(a)']],9],['e',4],
 ['p','* Só se elege enfermeiro(a) para Tesoureiro se não houver candidato de nível médio (art. 55, §§ 1º e 2º).',10],
 ['h','3. O voto é secreto'],['p','Escreva apenas os números. Não assine, não escreva nomes e não faça marcas na cédula. Dobre a cédula antes de colocar na urna.'],['e',4],
 ['p','Rubrica de quem preside a eleição: '+U(36)],['e',4],
 ['p','**Base:** '+CE+', Resolução Cofen nº 791/2025, arts. 55 e 56.',9.5]]})
};
if(typeof window!=='undefined')window.MODELOS=M;else module.exports=M;
})();
