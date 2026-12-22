import { githubProfile, siteUrl } from './github';
import { scholarUrl } from './profile';

// Currículo nos dois idiomas: ao mudar um, mude o outro.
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
            role: 'AI Researcher (PhD Research)',
            place: 'Campina Grande, PB',
            summary:
                'Research on responsible AI applied to Education, focusing on system interaction, learning, and cognition. Design of educational harnesses and agent-based workflows.',
        },
        {
            org: 'AVIN/BICPA Research Project (IFPB – Monteiro)',
            when: 'Jun 2022 - Jun 2026',
            role: 'Volunteer Researcher (Data & BI)',
            place: 'Monteiro, PB',
            summary:
                'Contributed to the development of a data analysis and Business Intelligence (BI) tool supporting institutional self-assessment across IFPB campuses.',
        },
        {
            org: 'Distributed Systems Laboratory – LSD (UFCG & IBM)',
            when: 'Sep 2024 - Mar 2026',
            role: 'AI Researcher (M.Sc. Research)',
            place: 'Campina Grande, PB',
            summary:
                'LLM training, inference, and evaluation. Investigated data contamination in four major Brazilian benchmarks, using black-box and white-box strategies on multilingual and Brazilian Portuguese models.',
        },
        {
            org: 'Klok Tech',
            when: 'Jul 2023 - Jul 2024',
            role: 'Developer Intern',
            place: 'Remote',
            summary:
                'Contributed to full-stack development (front-end, back-end, databases, and cloud) using agile methodologies, and supported the setup and maintenance of scripts and templates.',
        },
        {
            org: 'Compass UOL',
            when: 'Apr 2023 - Jul 2023',
            role: 'Back-end Developer Intern',
            place: 'Remote',
            summary:
                'Hands-on practice in back-end development with Spring Boot and AWS, in team projects using agile methodology, Git/GitHub, and cybersecurity fundamentals.',
        },
        {
            org: 'Federal Institute of Paraíba (IFPB – Monteiro)',
            when: 'Feb 2021 - May 2023',
            role: 'Undergraduate Teaching Assistant',
            place: 'Monteiro, PB',
            summary:
                'Programming Logic (Feb - Oct 2021), Object-Oriented Programming (Mar - Jun 2022), and Design Patterns (Feb - May 2023). Answered student questions, created exercises, graded assignments, and supported classes.',
        },
        {
            org: 'Federal Institute of Paraíba (IFPB – Monteiro)',
            when: 'May 2021 - Apr 2022',
            role: 'Extension Tutor – FIC: Tools for Remote Teaching',
            place: 'Monteiro, PB',
            summary:
                'Tutored municipal school teachers on adopting digital technologies and tools for remote teaching.',
        },
    ],
    education: [
        { org: 'Federal University of Campina Grande (UFCG)', when: 'Apr 2026 - Present', course: 'PhD in Computer Science (COPIN) – Artificial Intelligence' },
        { org: 'Federal University of Campina Grande (UFCG)', when: 'Mar 2024 - Feb 2026', course: "Master's Degree in Computer Science (COPIN) – Artificial Intelligence" },
        { org: 'Federal Institute of Paraíba (IFPB)', when: 'Jul 2020 - Dec 2023', course: 'B.Tech in Systems Analysis and Development (ADS) – Information Technology' },
        { org: 'State University of Paraíba (UEPB)', when: '2015 - 2019', course: 'B.Ed. in Mathematics' },
    ],
    skills: [
        { group: 'AI & Research', items: 'NLP, LLMs, LLM Evaluation, Responsible AI, AI Agents' },
        { group: 'Programming Languages', items: 'Python, Java, JavaScript, TypeScript, HTML, CSS' },
        { group: 'Frameworks', items: 'Spring Boot, Node.js, Express, React, Angular' },
        { group: 'Data & Databases', items: 'PostgreSQL, MySQL, MongoDB, BI' },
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
            role: 'Pesquisador de IA (pesquisa de doutorado)',
            place: 'Campina Grande, PB',
            summary:
                'Pesquisa em IA responsável aplicada à Educação, com foco em interação com sistemas, aprendizagem e cognição. Criação de harnesses educacionais e fluxos de trabalho baseados em agentes.',
        },
        {
            org: 'Projeto de Pesquisa AVIN/BICPA (IFPB – Monteiro)',
            when: 'jun. 2022 - jun. 2026',
            role: 'Pesquisador voluntário (Dados e BI)',
            place: 'Monteiro, PB',
            summary:
                'Contribuição para o desenvolvimento de uma ferramenta de análise de dados e Business Intelligence (BI) de apoio à autoavaliação institucional nos campi do IFPB.',
        },
        {
            org: 'Laboratório de Sistemas Distribuídos – LSD (UFCG e IBM)',
            when: 'set. 2024 - mar. 2026',
            role: 'Pesquisador de IA (pesquisa de mestrado)',
            place: 'Campina Grande, PB',
            summary:
                'Treinamento, inferência e avaliação de LLMs. Investigação da contaminação de dados em quatro grandes benchmarks brasileiros, com estratégias black-box e white-box em modelos multilíngues e de português brasileiro.',
        },
        {
            org: 'Klok Tech',
            when: 'jul. 2023 - jul. 2024',
            role: 'Estagiário de desenvolvimento',
            place: 'Remoto',
            summary:
                'Contribuição no desenvolvimento full-stack (front-end, back-end, bancos de dados e nuvem) com metodologias ágeis, e apoio na configuração e manutenção de scripts e templates.',
        },
        {
            org: 'Compass UOL',
            when: 'abr. 2023 - jul. 2023',
            role: 'Estagiário de desenvolvimento back-end',
            place: 'Remoto',
            summary:
                'Prática em desenvolvimento back-end com Spring Boot e AWS, em projetos em equipe com metodologia ágil, Git/GitHub e fundamentos de cibersegurança.',
        },
        {
            org: 'Instituto Federal da Paraíba (IFPB – Monteiro)',
            when: 'fev. 2021 - mai. 2023',
            role: 'Monitor de disciplinas da graduação',
            place: 'Monteiro, PB',
            summary:
                'Lógica de Programação (fev. - out. 2021), Programação Orientada a Objetos (mar. - jun. 2022) e Padrões de Projeto (fev. - mai. 2023). Atendimento a dúvidas dos alunos, criação de exercícios, correção de atividades e apoio às aulas.',
        },
        {
            org: 'Instituto Federal da Paraíba (IFPB – Monteiro)',
            when: 'mai. 2021 - abr. 2022',
            role: 'Tutor de extensão – FIC: Ferramentas para o Ensino Remoto',
            place: 'Monteiro, PB',
            summary:
                'Tutoria de professores da rede municipal no uso de tecnologias digitais e ferramentas para o ensino remoto.',
        },
    ],
    education: [
        { org: 'Universidade Federal de Campina Grande (UFCG)', when: 'abr. 2026 - atual', course: 'Doutorado em Ciência da Computação (COPIN) – Inteligência Artificial' },
        { org: 'Universidade Federal de Campina Grande (UFCG)', when: 'mar. 2024 - fev. 2026', course: 'Mestrado em Ciência da Computação (COPIN) – Inteligência Artificial' },
        { org: 'Instituto Federal da Paraíba (IFPB)', when: 'jul. 2020 - dez. 2023', course: 'Tecnologia em Análise e Desenvolvimento de Sistemas (ADS)' },
        { org: 'Universidade Estadual da Paraíba (UEPB)', when: '2015 - 2019', course: 'Licenciatura em Matemática' },
    ],
    skills: [
        { group: 'IA e Pesquisa', items: 'PLN, LLMs, Avaliação de LLMs, IA Responsável, Agentes de IA' },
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
