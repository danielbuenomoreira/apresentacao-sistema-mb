/*
 * Dados que aparecem nas telas desenhadas dos slides. Este arquivo vai para o GitHub (o site é público), então aqui
 * ficam só dados de EXEMPLO e números arredondados.
 *
 * Os dados REAIS ficam em js/dados-reais.js, que o .gitignore deixa fora do GitHub. Ele só é lido quando a apresentação
 * é aberta pelo próprio computador (dois cliques no index.html, ou localhost): aí os slides mostram os dados de verdade.
 * Para mudar o que aparece, edite os valores abaixo (ou os do dados-reais.js); o formato dos dois é o mesmo.
 */
window.DADOS = {
    versao: 'exemplo',
    data: 'dezembro de 2026',

    numeros: {
        processos: 'mais de 800',
        andamentos: 'mais de 15 mil',
        andamentos30d: 'mais de 3 mil',
        pecas: 'mais de 50 mil',
        pecasDrive: 'mais de 20 mil',
        pessoas: 'cerca de 2 mil',
        nos: 'mais de 1.300',
        mensalistas: 'dezenas de',
        pastas: 'centenas de',
        documentosMonitorados: 'mais de mil',
        achados: 'milhares de',
        achados30d: 'centenas de',
        chamados: 'dezenas de',
        usuarios: '20',
        inativos: 'poucos',
        chamadosOutros: 'vários',
        maeTotal: 'cerca de 2.200',
        maePlanilha: 'mais de 1.400',
    },

    mae: {
        processos: 'mais de 800',
        andamentos: 'mais de 15 mil',
        pecas: 'mais de 50 mil',
        nasceu: 'dezembro de 2026',
    },

    // Foto do sistema: o momento em que os dados reais foram tirados (vazio aqui, porque são de exemplo)
    foto: '',

    inicio: {
        saudacao: 'Bom dia',
        pessoa: 'Ana',
        dataExtenso: 'terça-feira, 1º de dezembro',
        robo: 'hoje, 08:42',
        pendentes: 23,
        atencao: 2,
        cpf: 4,
        listas: [
            { nome: 'Dataclouds', qtd: 14 },
            { nome: 'Citação', qtd: 2, alerta: true },
            { nome: 'Quinzenal', qtd: 5 },
            { nome: 'Relatórios mensais', qtd: 2 },
            { nome: 'CPF/CNPJ', qtd: null },
        ],
        clientes: 'mais de 1.300 nºs',
        helpdesk: '1 novo · 2 em andamento',
        programas: '4 programas para baixar',
        equipe: '20 pessoas',
    },

    listas: [
        { nome: 'Dataclouds', qtd: 312, on: true },
        { nome: 'Citação', qtd: 41, alerta: true },
        { nome: 'Quinzenal', qtd: 96 },
        { nome: 'Relatórios mensais', qtd: 15 },
        { nome: 'CPF/CNPJ', qtd: null },
    ],

    processos: [
        { numero: '1234567-89.2026.8.21.0001', cliente: 'Comércio Exemplo Ltda.', resp: 'Ana Exemplo', dia: 'hoje', andamento: 'Juntada de petição da parte contrária', proc: 'pendente', novo: true },
        { numero: '7654321-00.2025.4.04.7100', cliente: 'Maria Fictícia', resp: 'Paulo Modelo', dia: 'hoje', andamento: 'Expedida citação por oficial de justiça', proc: 'pendente', novo: true, tambem: 'Citação' },
        { numero: '0001112-33.2024.8.26.0100', cliente: 'Transportes Modelo S.A.', resp: 'Ana Exemplo', dia: 'ontem', andamento: 'Decisão interlocutória', proc: 'pendente', sisbajud: true },
        { numero: '5009998-77.2025.8.19.0001', cliente: 'João Exemplar', resp: 'Paulo Modelo', dia: '28/11', andamento: 'Conclusos para despacho', proc: 'feito' },
    ],

    detalhe: {
        numero: '1234567-89.2026.8.21.0001',
        cliente: 'Comércio Exemplo Ltda.',
        no: '12345678',
        resp: 'Ana Exemplo',
        orgao: '3ª Vara Cível de Porto Alegre',
        classe: 'Execução de Título Extrajudicial',
        sistema: 'eproc',
        andamentos: [
            { dia: 'hoje', texto: 'Juntada de petição da parte contrária', novo: true },
            { dia: '25/11', texto: 'Publicado despacho', novo: false },
            { dia: '23/11', texto: 'Expedição de outros documentos', novo: false },
        ],
        pecas: [
            { dia: 'hoje', nome: 'Petição da parte contrária.pdf', drive: false },
            { dia: '23/11', nome: 'Despacho.pdf', drive: true },
            { dia: '06/10', nome: 'Acordo assinado.pdf', drive: true },
        ],
        anotacao: 'Ligar para o cliente na sexta sobre a proposta de acordo.',
    },

    email: {
        para: 'Ana Exemplo',
        assunto: 'Andamentos de hoje nos seus processos (3)',
        itens: [
            { numero: '1234567-89.2026.8.21.0001', cliente: 'Comércio Exemplo Ltda.', andamento: 'Juntada de petição da parte contrária' },
            { numero: '0001112-33.2024.8.26.0100', cliente: 'Transportes Modelo S.A.', andamento: 'Decisão interlocutória' },
            { numero: '5010101-11.2026.8.21.0010', cliente: 'Padaria Exemplo Ltda.', andamento: 'Publicado no DJEN' },
        ],
    },

    sisbajud: {
        pendentes: 3,
        itens: [
            { numero: '0001112-33.2024.8.26.0100', cliente: 'Transportes Modelo S.A.', resp: 'Ana Exemplo', marcado: '26/11' },
            { numero: '7003333-22.2024.8.22.0001', cliente: 'Loja Exemplo Ltda.', resp: 'Paulo Modelo', marcado: '27/11' },
        ],
    },

    cpf: [
        { cliente: 'Comércio Exemplo Ltda.; Ana Sócia Exemplo', no: '12345678', trib: 'TJSP', classe: 'Cumprimento provisório de decisão', orgao: 'Vara Única de Exemplo', valor: 'R$ 32.000,00', dia: 'hoje' },
        { cliente: 'Consultoria Modelo Ltda.; Pedro Exemplo', no: '23456789', trib: 'TRF4', classe: 'Procedimento do Juizado Especial Cível', orgao: '9ª Vara Federal de Porto Alegre', valor: 'R$ 21.000,00', dia: 'hoje' },
        { cliente: 'Construtora Fictícia Ltda.', no: '34567890', trib: 'TJRS', classe: 'Execução Fiscal', orgao: 'Vara da Fazenda Pública de Exemplo', valor: 'R$ 880.000,00', dia: 'hoje' },
    ],

    ficha: {
        no: '12345678',
        mensalista: true,
        pasta: 'Comércio Exemplo - 12345678',
        pastaConfirmada: 'confirmada',
        monitorados: 3,
        pessoas: [
            { tipo: 'PJ', nome: 'Comércio Exemplo Ltda.', doc: 'CNPJ válido', cidade: 'Porto Alegre/RS', rep: 'Ana Sócia Exemplo (sócia)' },
            { tipo: 'PJ', nome: 'Exemplo Serviços Ltda.', doc: 'CNPJ válido', cidade: 'Porto Alegre/RS', rep: 'Ana Sócia Exemplo (sócia)' },
            { tipo: 'PF', nome: 'Ana Sócia Exemplo', doc: 'CPF válido', cidade: 'Canoas/RS', rep: '' },
        ],
        processos: [
            { numero: '1234567-89.2026.8.21.0001', listas: 'Dataclouds' },
            { numero: '5001234-56.2025.4.04.7100', listas: 'Citação + Dataclouds' },
        ],
    },

    helpdesk: {
        novo: [
            { titulo: 'A tela de Clientes está lenta no meu computador', prio: 'Atenção', atende: 'Tecnologia' },
            { titulo: 'Segunda via do boleto de um cliente', prio: 'Normal', atende: 'Financeiro' },
        ],
        andamento: [
            { titulo: 'Incluir o e-mail do financeiro no relatório mensal', prio: 'Normal', atende: 'Tecnologia' },
            { titulo: 'Dados que faltam no cadastro de dois clientes', prio: 'Normal', atende: 'Administrativo' },
        ],
        concluido: [
            { titulo: 'Editar mensagem e chamado com status e solução', prio: 'Normal', solucao: true, atende: 'Tecnologia' },
            { titulo: 'Etiqueta de Sisbajud nos processos', prio: 'Urgente', solucao: true, atende: 'Tecnologia' },
        ],
    },

    aniversarios: [
        { nome: 'Ana', dia: 5, setor: 'Jurídico' },
        { nome: 'Carla', dia: 18, setor: 'Financeiro' },
    ],

    entreNos: {
        chapeu: 'Nosso primeiro calendário',
        titulo: 'Dezembro e janeiro',
        muralTitulo: 'Próximo encontro',
        muralQuando: 'QUI · 03/12 · 12h',
        muralTexto: 'Encontro técnico: o sistema do escritório, por dentro',
        itens: [
            { dia: '01/12', semana: 'TER', rotulo: 'Começamos!', titulo: 'Montagem do calendário e sugestões', cor: 'laranja', situacao: 'passou' },
            { dia: '03/12', semana: 'QUI', rotulo: 'Encontro técnico', titulo: 'O sistema do escritório, por dentro', cor: 'verde', situacao: 'hoje', destaque: true },
            { dia: '08/12', semana: 'TER', rotulo: 'Clube do Assunto · Podcast', titulo: 'Um episódio para conversar', cor: 'laranja' },
            { dia: '10/12', semana: 'QUI', rotulo: 'Minha História em 10 Fotos', titulo: 'Com dois colegas', cor: 'amarelo' },
            { pausa: true, quando: 'A partir de 17/12', texto: 'pausa para o recesso' },
            { dia: '05/01', semana: 'TER', rotulo: 'Voltamos! · Clube do Assunto', titulo: 'Uma série para debater', claro: true },
        ],
    },

    claude: [
        { quem: 'pessoa', texto: 'Quais processos meus tiveram andamento hoje?' },
        {
            quem: 'claude', ferramenta: 'buscar_processos',
            texto: 'Hoje, 3 processos seus tiveram andamento:',
            itens: [
                '1234567-89.2026.8.21.0001 (Comércio Exemplo): juntada de petição da parte contrária. Vale ler a peça.',
                '0001112-33.2024.8.26.0100 (Transportes Modelo): decisão interlocutória; o processo está com Sisbajud pendente.',
                '5010101-11.2026.8.21.0010 (Padaria Exemplo): publicação no DJEN.',
            ],
            fim: 'Quer que eu abra algum deles ou marque como feito?',
        },
        { quem: 'pessoa', texto: 'Li a petição do primeiro. Marca como feito.' },
        {
            quem: 'claude', ferramenta: 'marcar_procedimento',
            texto: 'Vou marcar como feito o procedimento do processo 1234567-89.2026.8.21.0001 (Comércio Exemplo Ltda.), na lista Dataclouds, em seu nome. Posso fazer?',
        },
        { quem: 'pessoa', texto: 'Sim.' },
        { quem: 'claude', texto: 'Pronto: marcado como feito. Se chegar andamento novo, ele volta sozinho para pendente.' },
    ],
};
