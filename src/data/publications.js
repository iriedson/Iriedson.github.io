// Ordenado pelo ano no fim do arquivo; autores como saíram no artigo.
const list = [
    {
        year: 2026,
        title: 'Benchmark Data Contamination in Underrepresented Languages: A Comprehensive Analysis Using Brazilian Data',
        authors: [
            'Iriedson Souto Maior de Moraes Vilar',
            'David Candeia Maia',
            'João Brunet',
            'Fabio Morais',
            'Leandro Balby Marinho',
        ],
        venue: 'LREC 2026, Fifteenth Language Resources and Evaluation Conference',
        url: 'https://aclanthology.org/2026.lrec-1.374/',
        summary: {
            pt: 'Mede quanto benchmarks em português brasileiro (BLUEX, ENEM, OAB, HealthQA-BR) vazaram para os dados de treino de LLMs e como isso infla os resultados.',
            en: 'Measures how much Brazilian Portuguese benchmarks (BLUEX, ENEM, OAB, HealthQA-BR) leaked into LLM training data and how that inflates results.',
        },
    },
    {
        year: 2025,
        title: 'AVIN: A Case Study on a Supporting Tool for the Self-Assessment Process in Higher Education Institutions',
        authors: [
            'Tiago Brasileiro Araújo',
            'Iriedson Souto Maior de Moraes Vilar',
            'Gilvonaldo Alves da Silva Cavalcanti',
            'Ana Maria Alves Felix',
            'Emerson Andrey Fausto dos Santos',
            'Daniel dos Santos Costa',
            'Rayane da Silva Rodrigues',
        ],
        venue: 'SEMISH 2025, Seminário Integrado de Software e Hardware (CSBC)',
        url: 'https://sol.sbc.org.br/index.php/semish/article/view/36799',
        summary: {
            pt: 'Estudo de caso sobre uma ferramenta de apoio à autoavaliação institucional em instituições de ensino superior.',
            en: 'Case study of a tool that supports institutional self-assessment in higher education institutions.',
        },
    },
];

export const myAuthorName = 'Iriedson Souto Maior de Moraes Vilar';

export const publications = [...list].sort((a, b) => b.year - a.year);

export const softwareRegistrations = [
    {
        year: 2026,
        title: 'AVIN',
        kind: { pt: 'Registro de programa de computador (INPI)', en: 'Computer program registration (INPI, Brazil)' },
        number: { pt: 'RPI nº 2911, out. 2026', en: 'RPI No. 2911, Oct 2026' },
        context: { pt: 'Projeto de pesquisa AVIN/BICPA (IFPB – Monteiro)', en: 'AVIN/BICPA Research Project (IFPB – Monteiro)' },
    },
];
