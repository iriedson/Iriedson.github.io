import { githubProfile, siteUrl } from './github';
import { scholarUrl } from './profile';

// Currículo nos dois idiomas: ao mudar um, mude o outro.
// Trechos entre **asteriscos** saem em negrito.
const en = {
    headings: {
        profile: 'Profile',
        experience: 'Professional & Research Experience',
        education: 'Education',
        skills: 'Technical Skills',
        languages: 'Languages',
        publications: 'Publications & Software Registration',
    },
    publishedAt: 'published at',
    availableAt: 'Available at:',
    name: 'Iriedson Souto Maior de Moraes Vilar',
    address: ['Campina Grande, PB, Brazil', 'iriedsonsouto@outlook.com'],
    links: [
        { label: githubProfile.replace('https://', ''), href: githubProfile },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iriedson-souto-maior-de-moraes-vilar-457781209' },
        { label: 'Portfolio', href: siteUrl },
        { label: 'Lattes', href: 'https://lattes.cnpq.br/4114667072227676' },
        { label: 'Google Scholar', href: scholarUrl },
    ],
    profile:
        'PhD student in Computer Science at UFCG (COPIN) and AI researcher, focusing on Natural Language Processing (NLP), ' +
        'Large Language Models (LLMs), and responsible AI applied to Education. Experienced in industry-partnered research ' +
        '(LLM evaluation and AI in Education), Data/BI platforms, Full-Stack development, and Cloud (AWS).',
    experience: [
        {
            org: 'Agents4Good Laboratory (UFCG & Instituto Kunumi)',
            when: 'Apr 2026 - Present',
            role: 'AI Researcher',
            place: 'Campina Grande, PB',
            items: [
                'Conducting research on **responsible AI applied to Education** in a joint partnership between UFCG and Instituto Kunumi, focusing on **system interaction, learning, and cognition**.',
                'Investigating cognitive phenomena and designing specialized educational **harnesses** and agent-based workflows for social and educational contexts.',
            ],
        },
        {
            org: 'AVIN/BICPA Research Project (IFPB – Monteiro)',
            when: 'Jun 2022 - Jun 2026',
            role: 'Volunteer Researcher (Data & BI)',
            place: 'Monteiro, PB',
            items: [
                'Contributed for 4 years to the development of a **data analysis and Business Intelligence (BI) tool** supporting institutional self-assessment across IFPB campuses.',
                'Co-authored a peer-reviewed paper published at **SEMISH 2025 (CSBC)** and contributed to the development of the registered software product associated with the AVIN platform (**INPI, RPI No. 2911**).',
            ],
        },
        {
            org: 'Distributed Systems Laboratory – LSD (UFCG & IBM)',
            when: 'Sep 2024 - Mar 2026',
            role: 'AI Researcher (M.Sc. Research)',
            place: 'Campina Grande, PB',
            items: [
                'Worked on **LLM training, inference, and systematic evaluation** in a joint research project between UFCG and IBM.',
                'Investigated **benchmark data contamination** in Brazilian Portuguese and multilingual LLMs using **black-box and white-box strategies** across four major Brazilian benchmarks.',
                'Published research findings as first author at **LREC 2026**.',
            ],
        },
        {
            org: 'Klok Tech',
            when: 'Jul 2023 - Jul 2024',
            role: 'Developer Intern',
            place: 'Remote',
            items: [
                'Contributed to **coding and full-stack feature development** across front-end, back-end, databases, and cloud environments using agile methodologies.',
                'Supported the setup and maintenance of **scripts and templates**, collaborating with engineering teams on software quality and maintenance.',
            ],
        },
        {
            org: 'Compass UOL',
            when: 'Apr 2023 - Jul 2023',
            role: 'Back-end Developer Intern',
            place: 'Remote',
            items: [
                'Built and deepened practical experience in **Back-end development with Spring Boot** and cloud solutions on **AWS**.',
                'Applied **Agile methodology**, version control best practices (**Git/GitHub**), and **cybersecurity fundamentals** in team-based projects.',
            ],
        },
        {
            org: 'Federal Institute of Paraíba (IFPB – Monteiro)',
            when: 'Feb 2021 - Jun 2022',
            role: 'Undergraduate Teaching Assistant',
            place: 'Monteiro, PB',
            items: [
                '**Programming 2 (Object-Oriented Programming)** (Mar 2022 - Jun 2022): assisted students with doubts, created exercises, and supported course instruction.',
                '**Programming 1 (Programming Logic)** (Feb 2021 - Oct 2021): assisted students with doubts, graded assignments, and supported course instructors.',
            ],
        },
        {
            org: 'Federal Institute of Paraíba (IFPB – Monteiro)',
            when: 'May 2021 - Apr 2022',
            role: 'Extension Tutor – FIC: Tools for Remote Teaching',
            place: 'Monteiro, PB',
            items: [
                'Tutored municipal school teachers in Monteiro, PB, on adopting **digital technologies and tools for remote teaching** in an institutional extension project.',
            ],
        },
    ],
    education: [
        { org: 'Federal University of Campina Grande (UFCG)', when: 'Apr 2026 - Present', course: 'PhD in Computer Science (COPIN) – Artificial Intelligence' },
        { org: 'Federal University of Campina Grande (UFCG)', when: 'Mar 2024 - Feb 2026', course: "Master's Degree in Computer Science (COPIN) – Artificial Intelligence" },
        { org: 'Federal Institute of Paraíba (IFPB)', when: 'Jul 2020 - Dec 2023', course: 'B.Tech in Systems Analysis and Development (ADS) – Information Technology' },
        { org: 'State University of Paraíba (UEPB)', when: '2015 - 2019', course: 'B.Ed. in Mathematics' },
    ],
    skills: [
        { group: 'AI & Research', items: 'NLP, Large Language Models (LLMs), LLM Evaluation, Responsible AI, AI Agents' },
        { group: 'Programming Languages', items: 'Python, Java, JavaScript, TypeScript, HTML, CSS' },
        { group: 'Frameworks', items: 'Spring Boot, Node.js, Express, React, Angular' },
        { group: 'Data & Databases', items: 'PostgreSQL, MySQL, MongoDB, Business Intelligence (BI)' },
        { group: 'Cloud & Tools', items: 'AWS, Docker, Git, GitHub, GitLab' },
    ],
    languages: [
        { name: 'Portuguese', level: 'Native' },
        { name: 'English', level: 'Intermediate - B1; proficient in technical reading' },
    ],
    publications: [
        {
            kind: 'First Author',
            title: 'Benchmark Data Contamination in Underrepresented Languages: A Comprehensive Analysis Using Brazilian Data',
            venue: 'LREC 2026',
            url: 'https://aclanthology.org/2026.lrec-1.374/',
        },
        {
            kind: 'Co-author',
            title: 'AVIN: A Case Study on a Supporting Tool for the Self-Assessment Process in Higher Education Institutions',
            venue: 'SEMISH 2025 (CSBC)',
            url: 'https://sol.sbc.org.br/index.php/semish/article/view/36799',
        },
    ],
    software: [
        {
            kind: 'Software Registration',
            title: 'AVIN',
            detail: 'Computer Program Registration (INPI), RPI No. 2911 (Oct 2026). Context: AVIN/BICPA Research Project (IFPB – Monteiro).',
        },
    ],
};

const linksPt = { Portfolio: 'Portfólio', 'Google Scholar': 'Google Acadêmico' };

const pt = {
    headings: {
        profile: 'Perfil',
        experience: 'Experiência Profissional e em Pesquisa',
        education: 'Formação',
        skills: 'Habilidades Técnicas',
        languages: 'Idiomas',
        publications: 'Publicações e Registro de Software',
    },
    publishedAt: 'publicado no',
    availableAt: 'Disponível em:',
    name: en.name,
    address: ['Campina Grande, PB, Brasil', en.address[1]],
    links: en.links.map((l) => ({ ...l, label: linksPt[l.label] ?? l.label })),
    profile:
        'Doutorando em Ciência da Computação na UFCG (COPIN) e pesquisador de IA, com foco em Processamento de Linguagem Natural (PLN), ' +
        'Grandes Modelos de Linguagem (LLMs) e IA responsável aplicada à Educação. Experiência em pesquisa em parceria com a indústria ' +
        '(avaliação de LLMs e IA na Educação), plataformas de dados e BI, desenvolvimento full-stack e nuvem (AWS).',
    experience: [
        {
            org: 'Laboratório Agents4Good (UFCG e Instituto Kunumi)',
            when: 'abr. 2026 - atual',
            role: 'Pesquisador de IA',
            place: 'Campina Grande, PB',
            items: [
                'Pesquisa em **IA responsável aplicada à Educação**, em parceria entre a UFCG e o Instituto Kunumi, com foco em **interação com sistemas, aprendizagem e cognição**.',
                'Investigação de fenômenos cognitivos e criação de **harnesses** educacionais especializados e fluxos de trabalho baseados em agentes para contextos sociais e educacionais.',
            ],
        },
        {
            org: 'Projeto de Pesquisa AVIN/BICPA (IFPB – Monteiro)',
            when: 'jun. 2022 - jun. 2026',
            role: 'Pesquisador voluntário (Dados e BI)',
            place: 'Monteiro, PB',
            items: [
                'Contribuição, por 4 anos, para o desenvolvimento de uma **ferramenta de análise de dados e Business Intelligence (BI)** de apoio à autoavaliação institucional nos campi do IFPB.',
                'Coautoria de artigo revisado por pares publicado no **SEMISH 2025 (CSBC)** e contribuição para o desenvolvimento do software registrado associado à plataforma AVIN (**INPI, RPI nº 2911**).',
            ],
        },
        {
            org: 'Laboratório de Sistemas Distribuídos – LSD (UFCG e IBM)',
            when: 'set. 2024 - mar. 2026',
            role: 'Pesquisador de IA (pesquisa de mestrado)',
            place: 'Campina Grande, PB',
            items: [
                'Atuação em **treinamento, inferência e avaliação sistemática de LLMs** em projeto de pesquisa conjunto entre a UFCG e a IBM.',
                'Investigação da **contaminação de dados de benchmarks** em LLMs multilíngues e de português brasileiro, com **estratégias black-box e white-box** em quatro grandes benchmarks brasileiros.',
                'Publicação dos resultados como primeiro autor no **LREC 2026**.',
            ],
        },
        {
            org: 'Klok Tech',
            when: 'jul. 2023 - jul. 2024',
            role: 'Estagiário de desenvolvimento',
            place: 'Remoto',
            items: [
                'Contribuição em **programação e desenvolvimento full-stack de funcionalidades** em front-end, back-end, bancos de dados e ambientes de nuvem, com metodologias ágeis.',
                'Apoio na configuração e manutenção de **scripts e templates**, em colaboração com as equipes de engenharia na qualidade e manutenção do software.',
            ],
        },
        {
            org: 'Compass UOL',
            when: 'abr. 2023 - jul. 2023',
            role: 'Estagiário de desenvolvimento back-end',
            place: 'Remoto',
            items: [
                'Aprofundamento da experiência prática em **desenvolvimento back-end com Spring Boot** e soluções em nuvem na **AWS**.',
                'Aplicação de **metodologia ágil**, boas práticas de controle de versão (**Git/GitHub**) e **fundamentos de cibersegurança** em projetos em equipe.',
            ],
        },
        {
            org: 'Instituto Federal da Paraíba (IFPB – Monteiro)',
            when: 'fev. 2021 - jun. 2022',
            role: 'Monitor de disciplinas da graduação',
            place: 'Monteiro, PB',
            items: [
                '**Programação 2 (Programação Orientada a Objetos)** (mar. 2022 - jun. 2022): atendimento a dúvidas dos alunos, criação de exercícios e apoio às aulas.',
                '**Programação 1 (Lógica de Programação)** (fev. 2021 - out. 2021): atendimento a dúvidas dos alunos, correção de atividades e apoio aos professores.',
            ],
        },
        {
            org: 'Instituto Federal da Paraíba (IFPB – Monteiro)',
            when: 'mai. 2021 - abr. 2022',
            role: 'Tutor de extensão – FIC: Ferramentas para o Ensino Remoto',
            place: 'Monteiro, PB',
            items: [
                'Tutoria de professores da rede municipal de Monteiro, PB, no uso de **tecnologias digitais e ferramentas para o ensino remoto**, em projeto de extensão institucional.',
            ],
        },
    ],
    education: [
        { org: 'Universidade Federal de Campina Grande (UFCG)', when: 'abr. 2026 - atual', course: 'Doutorado em Ciência da Computação (COPIN) – Inteligência Artificial' },
        { org: 'Universidade Federal de Campina Grande (UFCG)', when: 'mar. 2024 - fev. 2026', course: 'Mestrado em Ciência da Computação (COPIN) – Inteligência Artificial' },
        { org: 'Instituto Federal da Paraíba (IFPB)', when: 'jul. 2020 - dez. 2023', course: 'Tecnologia em Análise e Desenvolvimento de Sistemas (ADS)' },
        { org: 'Universidade Estadual da Paraíba (UEPB)', when: '2015 - 2019', course: 'Licenciatura em Matemática' },
    ],
    skills: [
        { group: 'IA e Pesquisa', items: 'PLN, Grandes Modelos de Linguagem (LLMs), Avaliação de LLMs, IA Responsável, Agentes de IA' },
        { group: 'Linguagens', items: en.skills[1].items },
        { group: 'Frameworks', items: en.skills[2].items },
        { group: 'Dados e Bancos de Dados', items: en.skills[3].items },
        { group: 'Nuvem e Ferramentas', items: en.skills[4].items },
    ],
    languages: [
        { name: 'Português', level: 'Nativo' },
        { name: 'Inglês', level: 'Intermediário - B1; proficiente em leitura técnica' },
    ],
    publications: en.publications.map((p, i) => ({ ...p, kind: i === 0 ? 'Primeiro autor' : 'Coautor' })),
    software: [
        {
            kind: 'Registro de Software',
            title: 'AVIN',
            detail: 'Registro de Programa de Computador (INPI), RPI nº 2911 (out. 2026). Contexto: Projeto de Pesquisa AVIN/BICPA (IFPB – Monteiro).',
        },
    ],
};

export const cv = { pt, en };
