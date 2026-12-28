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
 ['p','**D** = declaração de bens   **I** = autorização de acesso ao Imposto de Renda'],
 ['tb',[['Nº',10],['Conselheiro(a)',78],['Entregou',36],['Assinatura',56]],ord(cons(s)).map((p,i)=>[i+1,p.nome,'(  ) D     (  ) I','']),7.5],['e',2],
 ['p','Total de envelopes recebidos: ________          Data e hora: ____/____/______, às ____h____'],
 ['p','**Recebido por membro da Comissão Eleitoral**'],['p','Nome: '+U(34)+'  Assinatura: '+U(30)],
 ['p','**Base:** Código Eleitoral, Resolução Cofen nº 791/2025. Art. 51, § 1º: entrega em envelope lacrado, guardado na secretaria do Conselho. Art. 19, § 3º, VI: cabe à Comissão Eleitoral dar posse aos eleitos.',9]]}),
atapose:s=>{const j=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:a.join(''),g=x=>s.pessoas.filter(p=>p.grupo===x),num=p=>p.coren.replace(/-.*$/,'')+' – '+(/^Q2/.test(p.grupo)?'TE':'ENF'),f=x=>j(g(x).map(p=>'**'+p.nome.toUpperCase()+'** (Coren-GO nº '+num(p)+')')),as=x=>g(x).map(p=>['l',p.nome+', Coren-GO nº '+num(p),112]),d=com(s);return {nome:'Ata da Posse',ata:1,b:[
 ['t','ATA DE POSSE DOS CONSELHEIROS REGIONAIS EFETIVOS E SUPLENTES DO COREN-GO\nMANDATO DO TRIÊNIO 2027/2029'],
 ['a','Aos vinte e nove dias do mês de dezembro de dois mil e vinte e seis, às ____h____min, no auditório, térreo da sede do Conselho Regional de Enfermagem de Goiás (Coren-GO), situada na Quinta Avenida, esquina com a 11ª Avenida, Quadra 102, Lote 21/11, Setor Leste Universitário, Goiânia (GO), realizou-se Reunião Extraordinária de Plenário, destinada à posse dos conselheiros regionais efetivos e suplentes para o triênio 2027/2029, nos termos dos arts. 50 a 52 do Código Eleitoral do Sistema Cofen/Conselhos Regionais de Enfermagem, aprovado pela Resolução Cofen nº 791/2025 e suas alterações. Os conselheiros foram convocados pela presidente do Coren-GO, Thaís Luane Pereira de Almeida Prado. '
 +'A reunião foi aberta pela enfermeira **'+d.nome+'**, inscrita no Coren-GO sob o nº '+d.coren.replace(/-.*$/,'')+' – ENF, presidente da Comissão Eleitoral designada pela Portaria Coren-GO nº 12.028, de 8 de julho de 2026, que deu as boas-vindas aos presentes. Em seguida, foram lidas a Decisão Cofen nº 570, de 15 de dezembro de 2026, que homologou o resultado da eleição do Quadro I, vencida pela Chapa nº 4, denominada “União que Transforma”, e a Decisão Cofen nº 576, de 16 de dezembro de 2026, que designou os conselheiros efetivos e suplentes dos Quadros II e III. '
 +'Os conselheiros entregaram à Comissão Eleitoral, em envelope lacrado, a declaração de bens ou a autorização de acesso à declaração do Imposto de Renda, nos termos do art. 51, § 1º, do Código Eleitoral, para guarda na secretaria do Conselho. Ato contínuo, a presidente da Comissão Eleitoral fez a chamada nominal e deu posse aos conselheiros a seguir identificados, que assinam esta ATA. '
 +'Tomaram posse como **conselheiros regionais efetivos do Quadro I:** '+f('Q1E')+'. Tomaram posse como **conselheiros regionais efetivos dos Quadros II e III:** '+f('Q2E')+'. Tomaram posse como **conselheiros regionais suplentes do Quadro I:** '+f('Q1S')+'. Tomaram posse como **conselheiros regionais suplentes dos Quadros II e III:** '+f('Q2S')+'. '
 +'Ausências, justificativas e outras ocorrências, se houver: '+U(120)+'. Quem não assinou esta ATA não tomou posse nesta data. O mandato terá início em 1º de janeiro de 2027 e término em 31 de dezembro de 2029. A presidente da Comissão Eleitoral informou que a eleição interna da Diretoria, do Delegado Regional e de seu suplente ocorre nesta mesma data, com registro em ata específica. Nada mais havendo a tratar, a posse foi encerrada às ____h____min. '
 +'E para constar, eu, '+U(36)+', designado(a) para o presente ato, lavrei a presente ATA, que, após lida e aprovada, será assinada pela presidente da Comissão Eleitoral e pelos conselheiros empossados.'],
 ['n','COMISSÃO ELEITORAL – DEU POSSE'],['l',d.nome+', Presidente',112],
 ['n','CONSELHEIROS REGIONAIS EFETIVOS EMPOSSADOS'],...as('Q1E'),...as('Q2E'),['pb'],
 ['n','CONSELHEIROS REGIONAIS SUPLENTES EMPOSSADOS'],...as('Q1S'),...as('Q2S'),
 ['n','LAVRATURA'],['l','Responsável pela lavratura da ATA:']]};},
ataeleicao:s=>{const f=(g,c)=>s.pessoas.filter(p=>p.grupo===g).map(p=>'**'+p.nome.toUpperCase()+'** (Coren-GO nº '+p.coren.replace(/-.*$/,'')+' – '+c+')'),j=a=>a.length>1?a.slice(0,-1).join(', ')+' e '+a[a.length-1]:a.join(''),nomes=j(f('Q1E','ENF'))+'; '+j(f('Q2E','TE'));return {nome:'Ata da Eleicao da Diretoria',ata:1,b:[
 ['t','ATA DE ELEIÇÃO INTERNA DOS MEMBROS DA DIRETORIA\nMANDATO – TRIÊNIO 2027/2029'],
 ['a',"Aos vinte e nove dias do mês de dezembro de dois mil e vinte e seis, às ____h____min, no auditório, térreo da sede do Conselho Regional de Enfermagem de Goiás, sito à Quinta Avenida, esquina com a 11ª Avenida, Quadra 102, Lote 21/11, Setor Leste Universitário, Goiânia (GO), procedeu-se à eleição interna da Diretoria, do Delegado Regional e de seu suplente do Coren-GO, para cumprir o mandato honorífico que terá início em 01/01/2027 e término em 31/12/2029. Integram o quadro de Conselheiros Efetivos, devidamente empossados nesta data: "+nomes+". Estavam presentes ______ Conselheiros Efetivos, que assinam esta ATA. Dentre estes Conselheiros Efetivos foi designado, por escolha de seus pares, o(a) Conselheiro(a) __________________________________, Coren-GO nº ______________, para conduzir os trabalhos. Realizou as explicações necessárias para proceder ao ato de eleição, fazendo a leitura dos artigos 54 a 61 do Código Eleitoral do Sistema Cofen/Conselhos Regionais de Enfermagem, aprovado pela Resolução Cofen nº 791/2025 e suas alterações. Foram apresentadas as cédulas de votação, sendo rubricadas no verso pelo(a) Conselheiro(a) que preside a sessão. A seguir foram chamados os Conselheiros Efetivos por ordem alfabética, que depositaram os votos, em segredo, em urna devidamente protegida e colocada em local reservado. Votaram ______ Conselheiros. Após, foram convidados para escrutinadores __________________________________ e __________________________________. Em seguida, aberta a urna, verificou-se que continha ______ cédulas, conferidas com o número de votantes. Foi apregoado e proclamado o resultado. Para **PRESIDENTE** foi eleito(a), com ______ votos, __________________________________, Coren-GO nº ______________; para **SECRETÁRIO(A)** foi eleito(a), com ______ votos, __________________________________, Coren-GO nº ______________; e para **TESOUREIRO(A)** foi eleito(a), com ______ votos, __________________________________, Coren-GO nº ______________. Para **DELEGADO(A) REGIONAL** foi eleito(a), com ______ votos, __________________________________, Coren-GO nº ______________; e para **DELEGADO(A) REGIONAL SUPLENTE** foi eleito(a), com ______ votos, __________________________________, Coren-GO nº ______________. Demais votados, votos em branco, votos nulos e desempate, se houver: ________________________________________________________________________________________________________________________. Foi declarada encerrada a eleição interna e suspensa a sessão para a lavratura desta ATA. Em ato contínuo à sua leitura e aprovação, o(a) Conselheiro(a) que preside a sessão passa a presidência da reunião ao(à) Conselheiro(a) Efetivo(a) eleito(a) Presidente do Coren-GO, que procede à posse dos demais eleitos, registrada em Termo de Posse da Diretoria, sendo em seguida franqueado o uso da palavra aos novos Diretores, cujo mandato inicia-se em 1º (primeiro) de janeiro do ano de 2027 e encerra-se em 31 (trinta e um) de dezembro de 2029. O ato decisório da eleição interna da Diretoria do Conselho Regional de Enfermagem de Goiás – Coren-GO deverá ser publicado na Imprensa Oficial (DOU) e divulgado no site oficial da Autarquia, para que tenha os seus efeitos legais. Assinam a ATA os Conselheiros Efetivos. E para constar, eu, ______________________________________, designado(a) para o presente ato, lavrei a presente ATA, que, após lida e aprovada, será assinada por todos os membros participantes."],
 ['n','DIRETORIA'],['l','Presidente:'],['l','Secretário(a):'],['l','Tesoureiro(a):'],
 ['n','DELEGAÇÃO'],['l','Delegado(a) Regional:'],['l','Delegado(a) Regional Suplente:'],
 ['n','CONSELHEIROS EFETIVOS SEM CARGO DE DIRETORIA'],...[1,2,3,4,5,6,7,8].map(n=>['l',n+'.']),
 ['n','CONDUÇÃO E LAVRATURA'],['l','Conselheiro(a) que presidiu a eleição:'],['l','Responsável pela lavratura da ATA:']]};},
diretoria:()=>({nome:'Termo de Posse da Diretoria',b:[
 ['t','TERMO DE POSSE DA DIRETORIA, DO DELEGADO REGIONAL E DE SEU SUPLENTE'],['c','Coren-GO – Triênio 2027/2029'],
 ['p','Aos vinte e nove dias do mês de dezembro de dois mil e vinte e seis, às ____h____, no auditório da sede do Conselho Regional de Enfermagem de Goiás (Coren-GO), em Goiânia, Goiás, depois de lida e aprovada a ata da eleição, o(a) conselheiro(a) eleito(a) Presidente assumiu a presidência da reunião e deu posse aos demais eleitos, conforme o art. 59 do '+CE+' (Resolução Cofen nº 791/2025 e alterações).'],
 ['h','Presidente eleito(a), que deu posse'],['tb',[['Nome',88],['Coren-GO nº',32],['Assinatura',60]],[['','','']],13],['e',4],
 ['h','Empossados'],['tb',[['Cargo',48],['Nome',54],['Coren-GO nº',28],['Assinatura',50]],['Secretário(a)','Tesoureiro(a)','Delegado(a) Regional','Suplente de Delegado(a)'].map(c=>[c,'','','']),13],['e',5],
 ['p','**Mandato:** de 1º de janeiro de 2027 a 31 de dezembro de 2029, com exercício a partir de 1º de janeiro de 2027.'],
 ['p','Depois da posse, a reunião foi encerrada às ____h____.'],
 ['p','Este termo segue a Ata de Eleição Interna dos Membros da Diretoria, da mesma data.']]}),
cedula:s=>({nome:'Cedula de Votacao',b:[
 ['t','CÉDULA DE VOTAÇÃO'],['c','Eleição da Diretoria, do Delegado Regional e de seu suplente – Triênio 2027/2029'],
 ['p','**Como votar:** em cada cargo, escreva só o **número da lista** (de 1 a 11) da pessoa escolhida.'],
 ['tb',[['Cargo',122],['Seu voto (1 a 11)',58]],['Presidente','Secretário(a)','Tesoureiro(a)','Delegado(a) Regional','Suplente de Delegado(a) Regional'].map(c=>[c,'']),14],['e',4],
 ['h','Conselheiros efetivos'],['tb',[['Nº',12],['Nome',90],['Coren-GO nº',36],['Categoria',42]],ord(s.pessoas.filter(p=>p.naCedula)).map((p,i)=>[i+1,p.nome,p.coren,/ENF/.test(p.coren)?'Enfermeiro(a)':'Técnico(a)']),7.6],['e',6],
 ['c','**Não assine nem escreva nomes nesta cédula. Leia as regras no verso.**'],['pb'],
 ['t','REGRAS DA VOTAÇÃO'],['h','1. Não repita a mesma pessoa'],
 ['p','É **nulo** o voto que indicar o mesmo nome para mais de um cargo, **exceto para Delegado Regional** (art. 56, § 5º).'],
 ['p','Exemplo: a mesma pessoa pode ser votada para Presidente e para Delegado Regional, ou para Secretário e para Delegado Regional, sem anular o voto.'],
 ['p','Só o cargo de Delegado(a) Regional pode ter um nome já usado em outro cargo. No de Suplente, não repita.'],
 ['h','2. Quem pode ocupar cada cargo'],['tb',[['Cargo',90],['Quem pode ser votado',90]],[['Presidente','Só enfermeiro(a)'],['Secretário(a)','Só enfermeiro(a)'],['Tesoureiro(a)','Técnico(a) ou auxiliar de enfermagem*'],['Delegado(a) Regional','Só enfermeiro(a)'],['Suplente de Delegado(a) Regional','Só enfermeiro(a)']],9],['e',4],
 ['p','* Só se elege enfermeiro(a) para Tesoureiro se não houver candidato de nível médio (art. 55, §§ 1º e 2º).',10],
 ['h','3. O voto é secreto'],['p','Escreva apenas os números. Não assine, não escreva nomes e não faça marcas na cédula. Dobre a cédula antes de colocar na urna.'],['e',4],
 ['p','Rubrica de quem preside a eleição: '+U(36)],['e',4],
 ['p','**Base:** '+CE+', Resolução Cofen nº 791/2025, arts. 55 e 56.',9.5]]})
};
if(typeof window!=='undefined')window.MODELOS=M;else module.exports=M;
})();
