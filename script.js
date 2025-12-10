// BOOTSTRAP TOOLTIP
const tooltipTriggerList = document.querySelectorAll(
  '[data-bs-toggle="tooltip"]'
);
const tooltipList = [...tooltipTriggerList].map(
  (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
);

// COLUNA FATURADO (TABELA ETAPAS)
function vereditoFaturado() {
  const tabela = document.getElementById('tabelaEtapa');
  const celulas = tabela.getElementsByTagName('span');

  for (let i = 0; i < celulas.length; i++) {

    const texto = celulas[i].innerText;
    const estilo = celulas[i].style;
    
    if (
      texto.includes('Dentro do alvo') ||
      texto.includes('Dentro do prazo') ||
      texto.includes('Dentro do quantidade') ||
      texto.includes('Dentro do volumetria') ||
      texto.includes('Dentro do cubagem') ||
      texto.includes('Dentro do peso') ||
      texto.includes('Dentro do modelo') ||
      texto.includes('Placa igual')
    ) {
      estilo.color = 'green';
      estilo.fontWeight = 'bold';
    } else if (
      texto.includes('Fora do alvo') ||
      texto.includes('Fora do prazo') ||
      texto.includes('Fora da quantidade') ||
      texto.includes('Fora da volumetria') ||
      texto.includes('Fora da cubagem') ||
      texto.includes('Fora do peso') ||
      texto.includes('Fora do modelo') ||
      texto.includes('Placa diferente')
    ) {
      estilo.color = '#BA1A1A';
      estilo.fontWeight = 'bold';
    }
  }
}
vereditoFaturado();

// TABELA LISTA
let dataLista = [
  {
    id: 1,
    parada: '1ª',
    otimizacao: '2ª',
    baixa: '2ª',
    alvo: '100,32',
    atividade: 'Entrega',
    numero: 94636,
    docFiscal: 'NFe',
    dc: 9999100,
    vol: 1,
    total: 2,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega:
      'CPSZ309PPEB78000000000101486820000094636001760097001701000100010002',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'S',
    bipIn: '09:41',
    bipOut: '08:15 D+1',
    fonte: 'Qrota',
    posse: '23:10',
    veredito: 'Entregue',
    autorizante: '',
    expedidorRecebedor: 'Hilda Futy',
    personagem: 'Recebedor',
  },
  {
    id: 2,
    parada: '1ª',
    otimizacao: '4ª',
    baixa: '4ª',
    alvo: '0,32',
    atividade: 'Entrega',
    numero: 94636,
    docFiscal: 'NFe',
    dc: 9999100,
    vol: 2,
    total: 2,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega:
      'CPSZ309PPEB78000000000101486820000094636001760097001701000100010002',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'S',
    bipIn: '09:41',
    bipOut: '10:22',
    fonte: 'Qregistro',
    posse: '00:41',
    veredito: 'Não Entregue',
    autorizante: 'Evelyn Cristine',
    expedidorRecebedor: 'Victor Luiz',
    personagem: 'Operador',
  },
  {
    id: 3,
    parada: '1ª',
    otimizacao: '6ª',
    baixa: '5ª',
    alvo: '100,32',
    atividade: 'Coleta',
    numero: 45770,
    docFiscal: 'CTe',
    dc: 9999300,
    vol: 1,
    total: 1,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega:
      'CPSZ309PPEB78000000000101486820000094636001760097001701000100010002',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'S',
    bipIn: '09:41',
    bipOut: '10:41',
    fonte: 'CPS',
    posse: '01:00',
    veredito: 'Coletado',
    autorizante: '',
    expedidorRecebedor: 'Galego Munhoz',
    personagem: 'Expedidor',
  },
  {
    id: 4,
    parada: '3ª',
    otimizacao: '8ª',
    baixa: '9ª',
    alvo: '80,32',
    atividade: 'Transfere',
    numero: 45776,
    docFiscal: 'AWB',
    dc: 9999400,
    vol: 1,
    total: 3,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega: '(aguardando sincronização)',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'N',
    bipIn: '',
    bipOut: '10:41',
    fonte: 'Qrota',
    posse: '',
    veredito: 'Retirado',
    autorizante: '',
    expedidorRecebedor: 'Sebastião Silva',
    personagem: 'Transportador',
  },
  {
    id: 5,
    parada: '4ª',
    otimizacao: '9ª',
    baixa: '1ª',
    alvo: '2,2',
    atividade: 'Transfere',
    numero: 45776,
    docFiscal: 'MDFe',
    dc: 9999500,
    vol: 2,
    total: 3,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega: '(aguardando sincronização)',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'N',
    bipIn: '',
    bipOut: '',
    fonte: 'Qregistro',
    posse: '',
    veredito: 'Transferido',
    autorizante: '',
    expedidorRecebedor: 'Sebastião Silva',
    personagem: 'Transportador',
  },
  {
    id: 6,
    parada: '4ª',
    otimizacao: '7ª',
    baixa: '7ª',
    alvo: '2,22',
    atividade: 'Coleta',
    numero: 45770,
    docFiscal: 'CTe',
    dc: 9999600,
    vol: 1,
    total: 1,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega:
      'CPSZ309PPEB78000000000101486820000094636001760097001701000100010002',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'S',
    bipIn: '09:41',
    bipOut: '',
    fonte: 'CWB',
    posse: '01:00',
    veredito: 'Não Coletado',
    autorizante: '',
    expedidorRecebedor: 'Galego Munhoz',
    personagem: 'Expedidor',
  },
  {
    id: 7,
    parada: '2ª',
    otimizacao: '5ª',
    baixa: '8ª',
    alvo: '2,02',
    atividade: 'Retira',
    numero: 45776,
    docFiscal: 'CTe',
    dc: 9999700,
    vol: 1,
    total: 3,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega: '(aguardando sincronização)',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'N',
    bipIn: '',
    bipOut: '',
    fonte: 'Qrota',
    posse: '',
    veredito: 'Não Retirado',
    autorizante: '',
    expedidorRecebedor: 'Sebastião Silva',
    personagem: 'Expedidor',
  },
  {
    id: 8,
    parada: '5ª',
    otimizacao: '1ª',
    baixa: '6ª',
    alvo: '2,44',
    atividade: 'Transfere',
    numero: 45776,
    docFiscal: 'CTe',
    dc: 9999800,
    vol: 2,
    total: 3,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega: '(aguardando sincronização)',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'N',
    bipIn: '',
    bipOut: '',
    fonte: 'Qrota',
    posse: '',
    veredito: 'Não Transferido',
    autorizante: '',
    expedidorRecebedor: 'Sebastião Silva',
    personagem: 'Recebedor',
  },
  {
    id: 9,
    parada: '5ª',
    otimizacao: '1ª',
    baixa: '6ª',
    alvo: '2,44',
    atividade: 'Transfere',
    numero: 45776,
    docFiscal: 'CTe',
    dc: 9999800,
    vol: 2,
    total: 3,
    orcado: 1,
    previsto: 1,
    realizado: 1,
    seloRetirada: 'CPSB130CPSZSR24040315381397463200000012404041205',
    seloEntrega: '(aguardando sincronização)',
    container: 0,
    peso: 0,
    dimensao: '-',
    ocupacao: 0,
    bip: 'N',
    bipIn: '',
    bipOut: '',
    fonte: 'Qrota',
    posse: '',
    veredito: 'Não Transferido',
    autorizante: '',
    expedidorRecebedor: 'Sebastião Silva',
    personagem: 'Recebedor',
  },
];

const lista = document.getElementById('tabelaLista');
dataLista.forEach((element) =>
  tabelaLista.insertAdjacentHTML(
    'beforebegin',
    `<tr><td class="text-end">${element.id}</td>
    <td class="text-end">${element.parada}</td>
    <td class="text-end">${element.otimizacao}</td>
    <td class="text-end">${element.baixa}</td>
    <td class="text-start">${element.atividade}</td>
    <td class="text-end">${element.numero}</td>
    <td style="min-width: 4rem">${element.docFiscal}</td>
    <td class="text-end">${element.dc}</td>
    <td class="text-end">${element.vol}</td>
    <td class="text-end">${element.total}</td>
    <!--td class="text-center fw-bold">${element.orcado == 1 ? 'S' : ''}</td>
    <td class="text-center fw-bold">${element.previsto == 1 ? 'S' : ''}</td>
    <td class="text-center fw-bold">${element.realizado == 1 ? 'S' : ''}</td-->
    <td class="text-start text-truncate" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="${element.seloRetirada}" style="max-width: 6rem">${element.seloRetirada}</td>
    <td class="text-start text-truncate" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="${element.seloEntrega}" style="max-width: 6rem">${element.seloEntrega}</td>
    <td class="text-end">${element.container}</td>
    <td class="text-end" style="min-width: 4rem">${element.peso}</td>
    <td class="text-end" style="min-width: 4rem">${element.dimensao}</td>
    <td class="text-end" style="min-width: 4rem">${element.ocupacao}</td>
    <td class="text-start fw-bold">${element.bip}</td>
    <td class="text-end">${element.bipIn}</td>
    <td class="text-end">${element.bipOut}</td>
    <td class="text-start">${element.fonte}</td>
    <td class="text-end">${element.alvo}</td>
    <td class="text-end">${element.posse}</td>
    <td class="text-start">${element.veredito}</td>
    <td class="text-start">${element.autorizante}</td>
    <td class="text-start">${element.expedidorRecebedor}</td>
    <!--td class="text-start">${element.personagem}</td-->
    <td class="text-center"><a href="" class="link-underline link-underline-opacity-0"><span class="material-symbols-rounded text-primary fs-6 text-center d-flex justify-content-center">pin_drop</span></td></a></tr>`
  )
);

function vereditoLista() {
  const tabela = document.getElementById('lista');
  const celulas = tabela.getElementsByTagName('td');

  for (let i = 0; i < celulas.length; i++) {
    if (celulas[i].innerText.includes('Não')) {
      celulas[i].style.color = '#BA1A1A';
      celulas[i].style.fontWeight = 'bold';
    }
  }
}
vereditoLista();

function bipLista() {
  const tabela = document.getElementById('lista');
  const linhas = tabela.getElementsByTagName('tr');

  for (let i = 1; i < linhas.length; i++) {
    const celula = linhas[i].cells[17];
    if (!celula) continue; // pula se a célula não existir

    const valor = celula.textContent.trim();

    if (valor === 'S') {
      celula.style.color = 'green';
    } else if (valor === 'N') {
      celula.style.color = '#BA1A1A';
    }
  }
}
bipLista();

// TABELA ATIVIDADE PARADA
let dataAtividade = [
  {
    id: 1,
    notificacao: 0,
    sequencia: 1,
    atividade: 'Entrega',
    dc: 9999100,
    visita: 'S',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 410,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '0 → 1',
    kmParadas: 38,
    tempoParadas: '00:00:00',
  },
  {
    id: 2,
    notificacao: 1,
    sequencia: 2,
    atividade: 'Retira',
    dc: 9999200,
    visita: 'S',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 420,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '1 → 2',
    kmParadas: 0,
    tempoParadas: '00:00:00',
  },
  {
    id: 3,
    notificacao: 0,
    sequencia: 3,
    atividade: 'Coleta',
    dc: 9999300,
    visita: 'S',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 430,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'ARG',
    paradas: '2 → 3',
    kmParadas: 0,
    tempoParadas: '00:00:00',
  },
  {
    id: 4,
    notificacao: 0,
    sequencia: 4,
    atividade: 'Transfere',
    dc: 9999400,
    visita: 'N',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 440,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'PRY',
    paradas: '3 → 4',
    kmParadas: 0,
    tempoParadas: '00:00:00',
  },
  {
    id: 5,
    notificacao: 1,
    sequencia: 5,
    atividade: 'Devolve',
    dc: 9999500,
    visita: 'N',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 450,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '4 → 5',
    kmParadas: 38,
    tempoParadas: '00:00:00',
  },
  {
    id: 6,
    notificacao: 0,
    sequencia: 6,
    atividade: 'Retira',
    dc: 9999600,
    visita: 'N',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 460,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '5 → 6',
    kmParadas: 38,
    tempoParadas: '00:00:00',
  },
  {
    id: 7,
    notificacao: 0,
    sequencia: 7,
    atividade: 'Entrega',
    dc: 9999700,
    visita: 'S',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 470,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '6 → 7',
    kmParadas: 38,
    tempoParadas: '00:00:00',
  },
  {
    id: 8,
    notificacao: 1,
    sequencia: 8,
    atividade: 'Coleta',
    dc: 9999800,
    visita: 'S',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 480,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '7 → 8',
    kmParadas: 0,
    tempoParadas: '00:00:00',
  },
  {
    id: 9,
    notificacao: 0,
    sequencia: 9,
    atividade: 'Retorno',
    dc: 9999900,
    visita: 'S',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 490,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    paradas: '8 → 9',
    kmParadas: 0,
    tempoParadas: '01:00:00',
  },
];

const atividade = document.getElementById('atividade');
dataAtividade.forEach((element) =>
  atividade.insertAdjacentHTML(
    'beforebegin',
    `<tr>
    <td><span class="fs-6 text-center d-flex justify-content-center notificacao material-symbols-rounded" data-id="${element.id}">notifications</span></td>
    <td class="text-end">${element.sequencia}</td>
    <td class="text-start">${element.atividade}</td>
    <td class="text-end">${element.dc}</td>
    <td class="text-start">${element.visita}</td>
    <td class="text-end">${element.cep}</td>
    <td class="text-start">${element.logradouro}</td>
    <td class="text-end"><a href="#">${element.numero}<a></td>
    <td class="text-start">${element.bairro}</td>
    <td class="text-start">${element.complemento}</td>
    <td class="text-start">${element.cidade}</td>
    <td class="text-start">${element.uf}</td>
    <td class="text-start">${element.pais}</td>
    <td class="text-center">${element.paradas}</td>
    <td class="text-end">${element.kmParadas}</td>
    <td class="text-end">${element.tempoParadas}</td>
    </tr>`
  )
);

// COMENTARIOS
const comentarios = [
  {
    dataHora: '13/01/2025 10:50',
    nome: 'Clarinha',
    comentario:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque eget enim dictum, vulputate metus ac, bibendum risus. Aliquam rutrum mattis dolor, eleifend hendrerit diam feugiat in. Nam molestie ac diam vel ornare. Maecenas tempus dui quis enim auctor, vitae sodales lacus vehicula. Nulla eu interdum felis. Suspendisse lobortis feugiat mi et vulputate. Sed eget porta diam. Suspendisse lobortis, mi at efficitur commodo, nisi nibh aliquam erat, commodo dignissim justo eros at mi.',
    tipo: 'qe',
    nomeAplicativo: 'Sistema Qe',
    lat: '',
    lon: '',
  },
  {
    dataHora: '13/01/2025 10:40',
    nome: 'Carlos Lopes',
    comentario: 'Não',
    tipo: 'user',
    nomeAplicativo: 'Qrota',
    lat: '-22.9068',
    lon: '-43.1729',
  },
  {
    dataHora: '13/01/2025 10:35',
    nome: 'Clarinha',
    comentario: 'Sr. Carlos Lopes, não encerrou o Romaneio, aconteceu algo?',
    tipo: 'qe',
    nomeAplicativo: 'Sistema Qe',
    lat: '',
    lon: '',
  },
  {
    dataHora: '13/01/2025 10:30',
    nome: 'Carlos Lopes',
    comentario: 'Parada no Posto Fiscal',
    tipo: 'user',
    nomeAplicativo: 'Qrota',
    lat: '-19.9167',
    lon: '-43.9345',
  },
];

function renderizarComentarios(comentarios) {
  const container = document.getElementById('comentarios');
  container.innerHTML = ''; // Limpa o container

  // Ordena os comentários pela data e hora
  const comentariosOrdenados = comentarios.sort((a, b) => {
    const dataHoraA = new Date(a.dataHora.split('/').reverse().join('-')); // Converte a data para 'YYYY-MM-DD'
    const dataHoraB = new Date(b.dataHora.split('/').reverse().join('-')); // Converte a data para 'YYYY-MM-DD'
    return dataHoraB - dataHoraA;
  });

  comentariosOrdenados.forEach((comentario) => {
    const tipoClass = comentario.tipo === 'qe' ? 'div-qe' : 'div-user';

    // Verifica se lat/lon existem
    const latLonContent =
      comentario.lat && comentario.lon
        ? `<strong>Lat/Lon:</strong> ${comentario.lat}, ${comentario.lon}<br />`
        : '';

    // Monta o tooltip em HTML
    const tooltipContent = `
      <div style="text-align: left;">
        <strong>Data:</strong> ${comentario.dataHora}<br />
        <strong>App:</strong> ${comentario.nomeAplicativo}<br />
        ${latLonContent}
      </div>
    `;

    const htmlComentario = `
      <div class="chat">
        <div class="data-hora-div">
          <a class="text-data-hora" 
             href="#" 
             data-bs-toggle="tooltip" 
             data-bs-html="true" 
             data-bs-title='${tooltipContent}'>${comentario.dataHora}</a>
        </div>
        <div class="${tipoClass}">
          ${
            comentario.tipo === 'qe'
              ? `<img class="logo-qe" src="./img/logo-qe.svg" />`
              : `<span class="material-symbols-rounded person">person</span>`
          }
          <span class="name-${comentario.tipo}">${comentario.nome}:</span>
          <span class="text-comentario">${comentario.comentario}</span>
        </div>
      </div>
    `;
    container.innerHTML += htmlComentario;
  });

  // Reaplica os tooltips do Bootstrap aos novos elementos
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );
  const tooltipList = [...tooltipTriggerList].map(
    (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
  );
}

// Renderiza os comentários ao carregar a página
document.addEventListener('DOMContentLoaded', () =>
  renderizarComentarios(comentarios)
);

//Tabela Iinerário(Parada Não Programada)
let dataParadaNaoProgramada = [
  {
    id: 12345,
    notificacao: 0,
    tipoParada: 'Atividade',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 410,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12346,
    notificacao: 1,
    tipoParada: 'Fora do Alvo',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 420,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12347,
    notificacao: 0,
    tipoParada: 'Fora do Alvo',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 430,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'ARG',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12348,
    notificacao: 0,
    tipoParada: 'Atividade',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 440,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'PRY',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12349,
    notificacao: 1,
    tipoParada: 'Fora do Alvo',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 450,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12350,
    notificacao: 0,
    tipoParada: 'Atividade',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 460,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12351,
    notificacao: 0,
    tipoParada: 'Atividade',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 470,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12352,
    notificacao: 1,
    tipoParada: 'Fora do Alvo',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 480,
    bairro: 'Jd Santa Monica',
    complemento: 'Galpão 15 rua 1',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
  {
    id: 12353,
    notificacao: 0,
    tipoParada: 'Fora do Alvo',
    latLong: '-22.85523,-47.11440',
    cep: '13321-456',
    logradouro: 'Rua Sylvia da Silva Braga',
    numero: 490,
    bairro: 'Jd Santa Monica',
    complemento: 'Torre 1 Ap 43',
    cidade: 'Campinas',
    uf: 'SP',
    pais: 'BRA',
    checkIn: '00:00:00',
    checkOut: '00:00:00',
    tempoAlvo: '00:00:00',
  },
];

const paradaNaoProgramada = document.getElementById('paradaNaoProgramada');
dataParadaNaoProgramada.forEach((element) => {
  const encodeLatLong = encodeURIComponent(element.latLong);

  paradaNaoProgramada.insertAdjacentHTML(
    'beforebegin',
    `<tr>
    <td><span class="fs-6 text-center d-flex justify-content-center notificacao material-symbols-rounded" data-id="${element.id}">notifications</span></td>
    <td class="text-end">${element.id}</td>
    <td class="text-start">${element.tipoParada}</td>
    <td class="text-start"><a href="https://www.google.com/maps/search/?api=1&query=${encodeLatLong}" target="_blank">${element.latLong}</a></td>
    <td class="text-start">${element.cep}</td>
    <td class="text-start">${element.logradouro}</td>
    <td class="text-end"><a href="#">${element.numero}<a></td>
    <td class="text-start">${element.bairro}</td>
    <td class="text-start">${element.complemento}</td>
    <td class="text-start">${element.cidade}</td>
    <td class="text-start">${element.uf}</td>
    <td class="text-start">${element.pais}</td>
    <td class="text-end">${element.checkIn}</td>
    <td class="text-end">${element.checkOut}</td>
    <td class="text-end">${element.tempoAlvo}</td>
    </tr>`
  );
});

// ÍCONE NOTIFICAÇÃO
function notificar() {
  const celulas = document.getElementsByClassName('notificacao');

  dataAtividade.forEach((item) => {
    const cor = item.notificacao === 1 ? '#FFB800' : '#BEC2D7';

    for (let celula of celulas) {
      if (celula.dataset.id == item.id) {
        celula.style.color = cor;
      }
    }
  });
  dataParadaNaoProgramada.forEach((item) => {
    const cor = item.notificacao === 1 ? '#FFB800' : '#BEC2D7';

    for (let celula of celulas) {
      if (celula.dataset.id == item.id) {
        celula.style.color = cor;
      }
    }
  }); 
}
notificar();
