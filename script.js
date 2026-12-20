// Keep equivalent keys in both locales; React pages use these shared dictionaries.
const translations = {
  pt: {
    'page.title': 'Lucas Camargo | QA Engineer',
    'page.description':
      'Portfólio de Lucas Camargo, QA Engineer com experiência em automação, testes de API, CI/CD e inteligência artificial.',
    'nav.home': 'Início',
    'nav.about': 'Sobre',
    'nav.experience': 'Experiência',
    'nav.skills': 'Ferramentas',
    'nav.results': 'Resultados',
    'nav.projects': 'Skills & projetos',
    'nav.education': 'Formação',
    'nav.languages': 'Idiomas',
    'nav.contact': 'Contato',
    'accessibility.navigation': 'Navegação principal',
    'accessibility.siteActions': 'Ações do site',
    'accessibility.languageSelector': 'Selecionar idioma',
    'accessibility.profile': 'Perfil',
    'accessibility.portrait': 'Retrato de Lucas Camargo',
    'hero.role': 'QA Engineer | Playwright & Cypress | CI/CD | IA | Testes Manuais',
    'hero.description':
      'QA Engineer com mais de 4 anos de experiência em automação, testes de API, validação funcional e processos com IA para produtos web, mobile, ERP, fintech e seguros.',
    'hero.linkedin': 'LinkedIn',
    'hero.email': 'Contato',
    'section.about': 'Sobre',
    'about.title': 'Perfil profissional',
    'about.summary':
      'QA Engineer focado em automação estratégica, inteligência artificial e testes manuais para melhorar a qualidade do ciclo de vida do software, reduzir riscos, acelerar entregas e otimizar o time-to-market. Trabalho com projetos web, mobile, ERP, financeiros, seguros e integrações governamentais. E para tudo isso funcionar, atuo em total colaboração com o time e negócio.',
    'stats.years': 'Anos de experiência',
    'stats.projects': 'Projetos e sistemas',
    'stats.ai': 'QA com IA',
    'stats.languages': 'Bilíngue',
    'section.experience': 'Experiência',
    'experience.title': 'Trajetória profissional',
    'experience.expandAll': 'Expandir experiências',
    'experience.collapseAll': 'Recolher experiências',
    'date.avanade': 'Out 2026 - Atual',
    'date.gazin': 'Ago 2025 - Out 2026',
    'date.finnet': 'Fev 2025 - Jul 2025',
    'date.sabium': 'Jan 2024 - Fev 2025',
    'date.ncs': 'Dez 2021 - Dez 2023',
    'experience.avanade':
      `Desenvolvi agentes de IA para automatizar tarefas repetitivas, como análise de documentação, criação de casos de teste e execução de testes de caixa branca, estabelecendo integrações entre Azure DevOps, Jira, Playwright e bancos de dados por meio de MCP.
Implementei suítes de automação E2E com Playwright, TypeScript e GitHub Copilot, utilizando o padrão Page Object Model (POM) e configurando pipelines de CI/CD no Azure DevOps.
Acelerei o ciclo de qualidade integrando agentes de IA e LLMs ao fluxo de trabalho, reduzindo o tempo operacional da equipe e permitindo foco em decisões técnicas críticas.
Estruturei e liderei todos os processos de qualidade, do planejamento à entrega final, colaborando diretamente com a área de negócios e participando ativamente das cerimônias ágeis.
Defini e governei critérios de aceite (Definition of Done) com stakeholders, garantindo entregas com valor direto para o negócio e sem retrabalho.
Monitorei anomalias e antecipei falhas em ambientes de desenvolvimento e homologação por meio do Kibana, aumentando a estabilidade das releases antes da implantação em produção.
Atuei como ponto focal técnico entre negócios, QA e desenvolvimento, alinhando requisitos desde o refinamento (Shift-Left) e eliminando gargalos de comunicação.
Centralizei decisões relacionadas à qualidade do produto, como foco dos testes, documentação de achados e aprovação dos ciclos, com suporte ao Jira e Microsoft 365.
Participei do desenvolvimento de produtos de seguros, validando integrações de serviços de assistência entre um banco e um provedor global de gestão de assistência.`,
    'experience.gazin':
      `Arquitetei e mantive frameworks de automação E2E criados do zero com Playwright e TypeScript para web, além de Appium e Robot Framework para mobile, reduzindo significativamente o tempo de regressão manual.
Elaborei estratégias de testes de API com Postman e Swagger para identificar gargalos de integração antecipadamente e executei consultas complexas no PostgreSQL e SQL Server para validar integridade dos dados e consistência do back-end.
Potencializei o uso de LLMs, como GitHub Copilot e Claude Code, no fluxo de QA, acelerando a criação de scripts para automação de testes e monitoramento.
Desenvolvi e evoluí continuamente agentes de IA para automatizar processos de qualidade, incluindo criação de casos de teste, entendimento de regras de negócio, execução de testes de caixa branca e testes de segurança.
Integrei suítes automatizadas a pipelines de CI/CD com GitLab e Jenkins, provisionei ambientes isolados com Docker e monitorei a saúde e a performance das aplicações com Datadog e Grafana.
Liderei a adoção de práticas de BDD para alinhar a execução técnica aos requisitos do produto e otimizei os ciclos de vida dos testes ágeis no Jira e Confluence, aprimorando a comunicação entre as equipes.
Entreguei soluções de qualidade para sistemas de venda de seguros, aplicativo mobile bancário, plataformas de gestão de varejo e aplicativo mobile de pedidos de venda.`,
    'experience.fintech':
      `Desenvolvi e mantive suítes de testes automatizados E2E e de API para aplicações financeiras web complexas com Cypress (JS/TS), Postman e Bruno, além de estruturar testes de performance e carga com k6 para garantir a estabilidade do sistema.
Validei a integridade dos dados no PostgreSQL e em arquiteturas serverless com AWS Lambda, monitorando a saúde das aplicações, os deploys e a performance da infraestrutura por meio do Datadog e Argo CD.
Otimizei a entrega contínua integrando execuções de testes automatizados aos pipelines do Azure DevOps e Bitbucket, reduzindo gargalos manuais e acelerando os ciclos de release.
Apliquei LLMs, como Gemini e GitHub Copilot, para acelerar o desenvolvimento de scripts de teste, aprimorando os fluxos de trabalho e a produtividade geral.
Gerenciei o ciclo de vida dos defeitos e a documentação de testes no Jira e Confluence, promovendo comunicação multifuncional dentro das equipes Scrum para alinhar entregas técnicas aos requisitos de negócio.
Liderei a homologação de APIs do sistema governamental brasileiro DATAPREV para o cliente Gooroo Crédito, posicionando a empresa entre as cinco instituições financeiras mais rápidas a concluir esse processo.`,
    'experience.sabium':
      `Projetei e implementei estratégias de automação de testes E2E e de API para sistemas ERP das áreas Fiscal e Contábil, além de aplicações web/mobile, utilizando Cypress, Playwright e TypeScript/JavaScript. Essa iniciativa reduziu em 50% o tempo de execução da suíte de regressão da principal aplicação web da empresa.
Conduzi testes de integração de API com Postman e Swagger e realizei consultas complexas no PostgreSQL para validar dados financeiros, garantindo integridade do banco de dados e precisão do sistema.
Provisionei ambientes de teste isolados em contêineres com Docker e integrei suítes automatizadas a pipelines de entrega contínua via GitHub Actions e GitLab, otimizando os processos de release.
Incorporei LLMs, como ChatGPT, Gemini e GitHub Copilot, para acelerar o desenvolvimento de scripts de automação, otimizando os fluxos diários de trabalho e a eficiência geral dos testes.
Gerenciei o ciclo de vida dos defeitos no Jira e mantive documentação detalhada de casos de teste e relatórios de execução, assegurando alinhamento com requisitos rigorosos de compliance e negócio.
Validei manualmente aplicativos mobile Android para gestão de inventário e pedidos de venda, garantindo funcionalidade e compatibilidade das aplicações.`,
    'experience.ncs':
      `Desenvolvi e mantive suítes de testes automatizados E2E para aplicações web e mobile, além de ERPs especializados em varejo de materiais de construção, utilizando Cypress com JavaScript e TypeScript.
Executei operações complexas no PostgreSQL, como consultas, inserções e atualizações, para validar regras de negócio e garantir integridade rigorosa dos dados e consistência do back-end em todo o ecossistema do ERP.
Gerenciei o ciclo de vida dos defeitos de ponta a ponta e acompanhei tarefas por meio de Redmine e Movidesk, estruturando matrizes abrangentes de planejamento de testes e relatórios de execução.
Conduzi testes de API e validei payloads no Postman, assegurando comunicação consistente entre os módulos do ERP e interfaces web/mobile externas.
Elaborei cenários e casos de teste no Excel para execução manual, com detalhamento e documentação dos resultados.
Liderei os testes de migração do sistema legado para web/mobile, garantindo o funcionamento correto e a usabilidade para o usuário final e recebendo feedback positivo dos clientes.`,
    'section.skills': 'Ferramentas',
    'skills.title': 'Principais ferramentas',
    'skills.aiAgents': 'Agentes de IA',
    'section.results': 'Resultados',
    'results.title': 'Principais conquistas',
    'section.portfolio': 'Portfólio',
    'projects.title': 'Skills & projetos',
    'projects.testCaseWriting': 'Escrita de casos de teste',
    'projects.testPrioritization': 'Priorização de testes',
    'testPrioritization.pageTitle': 'Como priorizo os testes? | Lucas Camargo',
    'testPrioritization.pageDescription':
      'Aqui mostro como priorizo testes de API e interface.',
    'testPrioritization.back': 'Voltar a Home',
    'testPrioritization.eyebrow': 'Guia prático',
    'testPrioritization.title': 'Como priorizo os testes?',
    'testPrioritization.description':
      'Aqui mostro como priorizo testes de API e interface.',
    'testPrioritization.sections': 'Seções da página',
    'testPrioritization.api': 'API',
    'testPrioritization.interface': 'Interface',
    'testPrioritization.openApi': 'Abrir documentação da API',
    'testPrioritization.openInterface': 'Abrir aplicação',
    'testPrioritization.frameworkTitle': 'Critérios de priorização',
    'testPrioritization.frameworkIntro':
      'A prioridade combina impacto da falha e probabilidade de ocorrência. Ajusto a ordem considerando também exposição, mudanças recentes, dependências e o custo de execução. Prioridade indica quando executar o teste; severidade descreve o impacto de um defeito encontrado.',
    'testPrioritization.scaleTitle': 'Níveis de prioridade',
    'testPrioritization.p0Title': 'P0 · Bloqueador',
    'testPrioritization.p0Body':
      'Fluxo essencial, risco de segurança ou perda/corrupção de dados. Executar primeiro e bloquear a liberação quando falhar.',
    'testPrioritization.p1Title': 'P1 · Alta',
    'testPrioritization.p1Body':
      'Regra de negócio importante ou caminho frequente, com impacto significativo. Executar a cada mudança relacionada e antes da liberação.',
    'testPrioritization.p2Title': 'P2 · Média',
    'testPrioritization.p2Body':
      'Variação, filtro ou cenário menos frequente, com alternativa ou impacto limitado. Incluir na regressão planejada.',
    'testPrioritization.p3Title': 'P3 · Baixa',
    'testPrioritization.p3Body':
      'Baixa exposição e baixo impacto, normalmente visual ou de conveniência. Executar quando houver capacidade ou mudança relevante.',
    'testPrioritization.orderTitle': 'Como aplicar na prática',
    'testPrioritization.order1':
      'Mapear objetivos de negócio, usuários, dados sensíveis e jornadas essenciais.',
    'testPrioritization.order2':
      'Avaliar impacto e probabilidade com evidências: histórico de defeitos, complexidade, frequência de uso, dependências e escopo da mudança.',
    'testPrioritization.order3':
      'Ordenar os testes por risco; executar primeiro o menor conjunto que dá confiança nos caminhos críticos.',
    'testPrioritization.order4':
      'Repriorizar quando o código, os incidentes, os requisitos ou o contexto de uso mudarem; registrar a justificativa.',
    'testPrioritization.apiHeading': 'Priorização para API',
    'testPrioritization.apiIntro':
      'No ServeRest, priorizo o contrato de autenticação e as operações que criam, alteram ou removem dados. Depois cubro filtros, variações de entrada e condições menos comuns.',
    'testPrioritization.apiExamplesTitle': 'Exemplos em ordem de execução',
    'testPrioritization.apiCase1Title': 'P0 · Login e autenticação',
    'testPrioritization.apiCase1Body':
      'POST /login com credenciais válidas e inválidas; verificar status, mensagem e emissão (ou ausência) do token. A falha impede autenticação e pode afetar todas as rotas protegidas.',
    'testPrioritization.apiCase2Title': 'P0 · Acesso protegido e dados',
    'testPrioritization.apiCase2Body':
      'Usar o token em uma operação protegida, como criar um carrinho, e conferir a associação à conta. Autorização incorreta pode permitir acesso indevido ou interromper uma jornada essencial.',
    'testPrioritization.apiCase3Title': 'P1 · Cadastro e unicidade do e-mail',
    'testPrioritization.apiCase3Body':
      'POST /usuarios com dados válidos e tentativa de repetir um e-mail. A criação e a regra de unicidade são centrais para identidade e consistência dos dados.',
    'testPrioritization.apiCase4Title': 'P1 · Atualização e exclusão com regras',
    'testPrioritization.apiCase4Body':
      'PUT /usuarios/{_id} para atualizar ou criar conforme o contrato; DELETE /usuarios/{_id} para validar exclusão e bloqueio quando existe carrinho associado. São operações mutáveis, então use dados isolados e limpeza.',
    'testPrioritization.apiCase5Title': 'P2 · Filtros e combinações',
    'testPrioritization.apiCase5Body':
      'GET /usuarios com filtros por ID, nome, e-mail ou administrador. Priorize filtros alterados e combinações importantes para consumidores da API.',
    'testPrioritization.apiCase6Title': 'P2/P3 · Entradas de borda e contrato',
    'testPrioritization.apiCase6Body':
      'Campos omitidos, formatos inesperados e consultas sem resultados. A especificação não define todos esses resultados; confirme o contrato esperado antes de torná-los bloqueadores.',
    'testPrioritization.interfaceHeading': 'Priorização para interface',
    'testPrioritization.interfaceIntro':
      'Na interface ServeRest, começo pela jornada de login e pelos dois caminhos de cadastro. Dou prioridade alta à escolha entre usuário normal e administrador, porque ela afeta os acessos disponíveis.',
    'testPrioritization.interfaceExamplesTitle': 'Exemplos em ordem de execução',
    'testPrioritization.uiCase1Title': 'P0 · Entrar e rejeitar credenciais inválidas',
    'testPrioritization.uiCase1Body':
      'Validar login válido, credenciais inválidas e retorno de erro sem abrir uma sessão. É o ponto de entrada para usuários existentes e protege o acesso às áreas autenticadas.',
    'testPrioritization.uiCase2Title': 'P0 · Respeitar o papel da conta',
    'testPrioritization.uiCase2Body':
      'Criar uma conta com a opção “Cadastrar como administrador?” desmarcada e outra marcada; validar os acessos de cada papel. Atribuição incorreta pode conceder privilégios indevidos ou bloquear trabalho.',
    'testPrioritization.uiCase3Title': 'P1 · Cadastro pelos dois caminhos',
    'testPrioritization.uiCase3Body':
      'Acessar o cadastro público por “Cadastre-se” e o cadastro autenticado pelo header ou card. Confirmar que ambos aplicam as mesmas regras e permitem concluir a jornada.',
    'testPrioritization.uiCase4Title': 'P1 · Impedir e-mail duplicado',
    'testPrioritization.uiCase4Body':
      'Tentar cadastrar novamente um e-mail existente nos dois caminhos. A duplicidade afeta identidade e consistência dos dados.',
    'testPrioritization.uiCase5Title': 'P1/P2 · Validações dos campos',
    'testPrioritization.uiCase5Body':
      'Verificar campos obrigatórios e formato do e-mail. Eleve a prioridade se a validação mudou ou se defeitos recentes indicarem regressão.',
    'testPrioritization.uiCase6Title': 'P2/P3 · Variações visuais e conveniência',
    'testPrioritization.uiCase6Body':
      'Verificar fechamento de alertas, navegação de retorno, mensagens e detalhes visuais. Suba a prioridade quando um problema impedir a conclusão ou afetar acessibilidade.',
    'testPrioritization.safetyNote':
      'As prioridades são exemplos iniciais, não uma classificação permanente. Ajuste-as ao impacto para o negócio, à mudança atual, ao histórico de falhas e aos critérios de liberação do produto. Use contas e dados descartáveis em operações que alteram o ambiente.',
    'testCases.pageTitle': 'Como eu escrevo meus casos de teste? | Lucas Camargo',
    'testCases.pageDescription': 'Exemplos de escrita de casos de teste manuais para API e interface.',
    'testCases.back': 'Voltar a Home',
    'testCases.eyebrow': 'Guia prático',
    'testCases.title': 'Como eu escrevo meus casos de teste?',
    'testCases.description': 'Exemplos de testes manuais para API e interface.',
    'testCases.sections': 'Seções da página',
    'testCases.api': 'API',
    'testCases.apiHeading': 'ServeRest API',
    'testCases.interface': 'Interface',
    'testCases.interfaceHeading': 'ServeRest Front',
    'testCases.brandLabel': 'Portfólio de Lucas Camargo',
    'testCases.openApi': 'Abrir documentação da API',
    'testCases.openInterface': 'Abrir aplicação',
    'testCases.caseGroup': '{endpoint} · Casos de teste ({count})',
    'testCases.loginGroup': 'Login',
    'testCases.usersGroup': 'Usuários',
    'testCases.userRegistrationGroup': 'Cadastro de usuário',
    'testCases.objective': 'Objetivo',
    'testCases.preconditions': 'Pré-condições',
    'testCases.steps': 'Passos',
    'testCases.expectedResult': 'Resultado esperado',
    'testCases.priority': 'Prioridade',
    'testCases.searchLabel': 'Buscar casos de teste',
    'testCases.searchPlaceholder': 'ID, título, endpoint ou texto do cenário',
    'testCases.endpointFilter': 'Endpoint ou fluxo',
    'testCases.allEndpoints': 'Todos os endpoints e fluxos',
    'testCases.priorityFilter': 'Prioridade',
    'testCases.allPriorities': 'Todas as prioridades',
    'testCases.priorityHigh': 'Alta',
    'testCases.priorityMedium': 'Média',
    'testCases.priorityLow': 'Baixa',
    'testCases.resultCount': 'Exibindo {visible} de {total} casos',
    'testCases.noResults': 'Nenhum caso corresponde aos filtros.',
    'results.item1': 'Liderei a validação de APIs governamentais brasileiras para um sistema de empréstimos e ajudei a empresa a entrar entre as mais rápidas da integração, gerando aumento de 24x nas vendas.',
    'results.item2': 'Reduzi o tempo de execução de suítes de regressão em 50% ao desenvolver do zero suítes de automação de testes com Cypress e Playwright focadas em risco e arquitetura POM, entregando o produto de maneira mais rápida e confiável',
    'results.item3': 'Utilizei MCP Gitlab + LLM para revisar commits e compará-los com a documentação criada por meio de cards, também usando MCP Jira.',
    'results.item4': 'Liderei a estratégia de QA, desde o levantamento de requisitos e regras de negócio, para migração de ERP para web, alémcontribuir para aprovação do cliente com alto nível de qualidade e usabilidade.',
    'section.education': 'Formação',
    'education.title': 'Formação acadêmica',
    'education.degree': 'Bacharelado em Engenharia de Software',
    'section.languages': 'Idiomas',
    'languages.title': 'Idiomas',
    'languages.portuguese': 'Português',
    'languages.pt': 'Nativo / Bilíngue',
    'languages.en': 'Proficiência profissional completa',
    'section.contact': 'Contato',
    'contact.title': 'Vamos conversar',
  },
  en: {
    'page.title': 'Lucas Camargo | QA Engineer',
    'page.description':
      'Lucas Camargo’s portfolio: QA Engineer experienced in test automation, API testing, CI/CD, and artificial intelligence.',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.experience': 'Experience',
    'nav.skills': 'Tools',
    'nav.results': 'Results',
    'nav.projects': 'Skills & Projects',
    'nav.education': 'Education',
    'nav.languages': 'Languages',
    'nav.contact': 'Contact',
    'accessibility.navigation': 'Main navigation',
    'accessibility.siteActions': 'Site actions',
    'accessibility.languageSelector': 'Select language',
    'accessibility.profile': 'Profile',
    'accessibility.portrait': 'Portrait of Lucas Camargo',
    'hero.role': 'QA Engineer | Playwright & Cypress | CI/CD | AI Prompt | Manual Testing',
    'hero.description':
      'QA Engineer with 4+ years of experience in automation, API testing, functional validation, and AI-assisted QA workflows for web, mobile, ERP, fintech, and insurance products.',
    'hero.linkedin': 'LinkedIn',
    'hero.email': 'Contact',
    'section.about': 'About',
    'about.title': 'Professional profile',
    'about.summary':
      'QA Engineer focused on strategic automation and AI to improve SDLC quality, reduce risk, accelerate delivery, and optimize time-to-market. I work across web, mobile, ERP, financial, insurance, and government integration projects.',
    'stats.years': 'Years of experience',
    'stats.projects': 'Projects and systems',
    'stats.ai': 'AI-assisted QA',
    'stats.languages': 'Bilingual',
    'section.experience': 'Experience',
    'experience.title': 'Career journey',
    'experience.expandAll': 'Expand experiences',
    'experience.collapseAll': 'Collapse experiences',
    'date.avanade': 'Oct 2026 - Present',
    'date.gazin': 'Aug 2025 - Oct 2026',
    'date.finnet': 'Feb 2025 - Jul 2025',
    'date.sabium': 'Jan 2024 - Feb 2025',
    'date.ncs': 'Dec 2021 - Dec 2023',
    'experience.avanade':
      `Developed AI agents to automate repetitive tasks, including documentation analysis, test case creation, and white-box test execution, establishing integrations between Azure DevOps, Jira, Playwright, and databases through MCP.
Implemented E2E automation suites with Playwright, TypeScript, and GitHub Copilot using the Page Object Model (POM) pattern and configuring CI/CD pipelines in Azure DevOps.
Accelerated the quality cycle by integrating AI agents and LLMs into the workflow, reducing team operational time and enabling focus on critical technical decisions.
Structured and led all quality processes from planning through final delivery, collaborating directly with the business area and actively participating in agile ceremonies.
Defined and governed acceptance criteria (Definition of Done) with stakeholders, ensuring direct business-value delivery without rework.
Tracked anomalies and anticipated failures in development and staging environments through Kibana, increasing release stability before production deployment.
Acted as a technical focal point between business, QA, and development, aligning requirements from refinement (Shift-Left) and eliminating communication bottlenecks.
Centralized product-quality decisions, including test focus, findings documentation, and cycle sign-off, supported by Jira and Microsoft 365.
Participated in insurance product development, validating assistance-service integrations between a bank and a global assistance management provider.`,
    'experience.gazin':
      `Architected and maintained E2E automation frameworks built from scratch using Playwright with TypeScript for web, as well as Appium and Robot Framework for mobile, significantly reducing manual regression time.
Designed API testing strategies with Postman and Swagger to identify integration bottlenecks early and ran complex PostgreSQL and SQL Server queries to validate data integrity and back-end consistency.
Leveraged LLMs, including GitHub Copilot and Claude Code, within the QA workflow to accelerate the creation of test automation and monitoring scripts.
Developed and continuously evolved AI agents to automate quality processes, including test case creation, business-rule analysis, white-box testing, and security testing.
Integrated automated suites into CI/CD pipelines using GitLab and Jenkins, provisioned isolated environments with Docker, and monitored application health and performance with Datadog and Grafana.
Led the adoption of BDD practices to align technical execution with product requirements and optimized agile test lifecycles in Jira and Confluence to improve cross-team communication.
Delivered quality solutions for insurance sales systems, a mobile banking application, retail management platforms, and a mobile sales-order application.`,
    'experience.fintech':
      `Developed and maintained automated E2E and API test suites for complex financial web applications using Cypress (JS/TS), Postman, and Bruno, while designing performance and load tests with k6 to ensure system stability.
Validated data integrity in PostgreSQL and serverless architectures using AWS Lambda, monitoring application health, deployments, and infrastructure performance through Datadog and Argo CD.
Optimized continuous delivery by integrating automated test executions into Azure DevOps and Bitbucket pipelines, reducing manual bottlenecks and accelerating release cycles.
Applied LLMs, including Gemini and GitHub Copilot, to accelerate test script development and improve daily workflows and overall productivity.
Managed end-to-end defect lifecycles and test documentation in Jira and Confluence, fostering strong cross-functional communication within Scrum teams to align technical deliveries with business requirements.
Led the homologation of Brazilian government DATAPREV APIs for Gooroo Crédito, positioning the company among the five financial institutions that completed the process fastest.`,
    'experience.sabium':
      `Designed and implemented E2E and API test automation strategies for Fiscal and Accounting ERP systems and web/mobile applications using Cypress, Playwright, and TypeScript/JavaScript. This initiative reduced regression-suite execution time for the company’s main web application by 50%.
Conducted API integration tests with Postman and Swagger and ran complex PostgreSQL queries to validate financial data, ensuring database integrity and system accuracy.
Provisioned isolated test environments in Docker containers and integrated automated suites into continuous delivery pipelines through GitHub Actions and GitLab, optimizing release processes.
Incorporated LLMs, including ChatGPT, Gemini, and GitHub Copilot, to accelerate automation script development and optimize daily workflows and testing efficiency.
Managed the end-to-end defect lifecycle in Jira and maintained detailed test case documentation and execution reports, ensuring alignment with strict compliance and business requirements.
Manually validated Android mobile applications for inventory management and sales orders, ensuring application functionality and compatibility.`,
    'experience.ncs':
      `Developed and maintained E2E automated test suites for web and mobile applications and construction-retail ERPs using Cypress with JavaScript and TypeScript.
Executed complex PostgreSQL operations, including queries and data insertions and updates, to validate business rules and ensure rigorous data integrity and back-end consistency across the ERP ecosystem.
Managed the end-to-end defect lifecycle and tracked tasks through Redmine and Movidesk, structuring comprehensive test planning matrices and execution reports.
Conducted API testing and validated payloads in Postman, ensuring consistent communication between ERP modules and external web/mobile interfaces.
Created test scenarios and cases in Excel for manual execution, with detailed documentation of results.
Led tests for the migration from a legacy system to web/mobile, ensuring correct functionality and usability for end users and receiving positive client feedback.`,
    'section.skills': 'Tools',
    'skills.title': 'Key tools',
    'skills.aiAgents': 'AI agents',
    'section.results': 'Results',
    'results.title': 'Key achievements',
    'section.portfolio': 'Portfolio',
    'projects.title': 'Skills & Projects',
    'projects.testCaseWriting': 'Test Case Writing',
    'projects.testPrioritization': 'Test Prioritization',
    'testPrioritization.pageTitle': 'How do I prioritize tests? | Lucas Camargo',
    'testPrioritization.pageDescription':
      'Here I show how I prioritize API and interface tests.',
    'testPrioritization.back': 'Back to portfolio',
    'testPrioritization.eyebrow': 'Practical guide',
    'testPrioritization.title': 'How do I prioritize tests?',
    'testPrioritization.description':
      'Here I show how I prioritize API and interface tests.',
    'testPrioritization.sections': 'Page sections',
    'testPrioritization.api': 'API',
    'testPrioritization.interface': 'Interface',
    'testPrioritization.openApi': 'Open API documentation',
    'testPrioritization.openInterface': 'Open application',
    'testPrioritization.frameworkTitle': 'Prioritization criteria',
    'testPrioritization.frameworkIntro':
      'Priority combines failure impact and likelihood. I also consider exposure, recent changes, dependencies, and execution cost when ordering tests. Priority tells us when to run a test; severity describes the impact of a defect found.',
    'testPrioritization.scaleTitle': 'Priority levels',
    'testPrioritization.p0Title': 'P0 · Blocker',
    'testPrioritization.p0Body':
      'Essential flow, security risk, or data loss/corruption. Run first and block release if it fails.',
    'testPrioritization.p1Title': 'P1 · High',
    'testPrioritization.p1Body':
      'Important business rule or frequent path with significant impact. Run for every related change and before release.',
    'testPrioritization.p2Title': 'P2 · Medium',
    'testPrioritization.p2Body':
      'Variation, filter, or less frequent scenario with a workaround or limited impact. Include in planned regression.',
    'testPrioritization.p3Title': 'P3 · Low',
    'testPrioritization.p3Body':
      'Low exposure and low impact, usually visual or convenience-related. Run when capacity or relevant changes warrant it.',
    'testPrioritization.orderTitle': 'How to apply it',
    'testPrioritization.order1':
      'Map business goals, users, sensitive data, and essential journeys.',
    'testPrioritization.order2':
      'Assess impact and likelihood using evidence: defect history, complexity, usage frequency, dependencies, and change scope.',
    'testPrioritization.order3':
      'Order tests by risk; run the smallest set that builds confidence in critical paths first.',
    'testPrioritization.order4':
      'Reprioritize when code, incidents, requirements, or usage context change; record the rationale.',
    'testPrioritization.apiHeading': 'API prioritization',
    'testPrioritization.apiIntro':
      'For ServeRest, I prioritize the authentication contract and operations that create, update, or delete data. Then I cover filters, input variations, and less common conditions.',
    'testPrioritization.apiExamplesTitle': 'Examples in execution order',
    'testPrioritization.apiCase1Title': 'P0 · Login and authentication',
    'testPrioritization.apiCase1Body':
      'POST /login with valid and invalid credentials; verify status, message, and token issuance (or absence). Failure blocks authentication and may affect every protected route.',
    'testPrioritization.apiCase2Title': 'P0 · Protected access and data',
    'testPrioritization.apiCase2Body':
      'Use the token in a protected operation, such as creating a cart, and verify its association with the account. Incorrect authorization can allow unauthorized access or interrupt an essential journey.',
    'testPrioritization.apiCase3Title': 'P1 · User creation and email uniqueness',
    'testPrioritization.apiCase3Body':
      'POST /usuarios with valid data and an attempt to reuse an email. Creation and uniqueness are central to identity and data consistency.',
    'testPrioritization.apiCase4Title': 'P1 · Updates and deletion rules',
    'testPrioritization.apiCase4Body':
      'PUT /usuarios/{_id} to update or create as defined by the contract; DELETE /usuarios/{_id} to verify deletion and the block when a cart exists. These operations mutate data, so use isolated data and clean it up.',
    'testPrioritization.apiCase5Title': 'P2 · Filters and combinations',
    'testPrioritization.apiCase5Body':
      'GET /usuarios with filters for ID, name, email, or administrator. Prioritize changed filters and combinations important to API consumers.',
    'testPrioritization.apiCase6Title': 'P2/P3 · Edge inputs and contract',
    'testPrioritization.apiCase6Body':
      'Omitted fields, unexpected formats, and queries with no results. The specification does not define every outcome; confirm the expected contract before making these release blockers.',
    'testPrioritization.interfaceHeading': 'Interface prioritization',
    'testPrioritization.interfaceIntro':
      'For the ServeRest interface, I start with login and the two user-registration paths. I give high priority to the choice between standard and administrator accounts because it affects available access.',
    'testPrioritization.interfaceExamplesTitle': 'Examples in execution order',
    'testPrioritization.uiCase1Title': 'P0 · Sign in and reject invalid credentials',
    'testPrioritization.uiCase1Body':
      'Validate successful login, invalid credentials, and an error response without starting a session. This is the entry point for existing users and protects authenticated areas.',
    'testPrioritization.uiCase2Title': 'P0 · Enforce the account role',
    'testPrioritization.uiCase2Body':
      'Create one account with “Register as administrator?” (“Cadastrar como administrador?”) unchecked and another checked; validate access for each role. Incorrect assignment can grant undue privileges or block work.',
    'testPrioritization.uiCase3Title': 'P1 · Registration through both paths',
    'testPrioritization.uiCase3Body':
      'Open public registration through “Sign up” (“Cadastre-se”) and authenticated registration through the header or card. Confirm both paths apply the same rules and complete the journey.',
    'testPrioritization.uiCase4Title': 'P1 · Prevent duplicate email addresses',
    'testPrioritization.uiCase4Body':
      'Attempt to register an existing email through both paths. Duplicates affect identity and data consistency.',
    'testPrioritization.uiCase5Title': 'P1/P2 · Field validation',
    'testPrioritization.uiCase5Body':
      'Check required fields and email format. Raise priority when validation changes or recent defects indicate regression risk.',
    'testPrioritization.uiCase6Title': 'P2/P3 · Visual and convenience variations',
    'testPrioritization.uiCase6Body':
      'Check alert dismissal, return navigation, messages, and visual details. Raise priority when an issue blocks completion or affects accessibility.',
    'testPrioritization.safetyNote':
      'These priorities are starting examples, not permanent classifications. Adjust them to business impact, current changes, defect history, and product release criteria. Use disposable accounts and data for operations that change the environment.',
    'testCases.pageTitle': 'How I write my test cases | Lucas Camargo',
    'testCases.pageDescription': 'Manual test case writing examples for APIs and user interfaces.',
    'testCases.back': 'Back to portfolio',
    'testCases.eyebrow': 'Practical guide',
    'testCases.title': 'How I write my test cases',
    'testCases.description': 'Manual testing examples for APIs and user interfaces.',
    'testCases.sections': 'Page sections',
    'testCases.api': 'API',
    'testCases.apiHeading': 'ServeRest API',
    'testCases.interface': 'Interface',
    'testCases.interfaceHeading': 'ServeRest Frontend',
    'testCases.brandLabel': 'Lucas Camargo portfolio',
    'testCases.openApi': 'Open API documentation',
    'testCases.openInterface': 'Open application',
    'testCases.caseGroup': '{endpoint} · Test cases ({count})',
    'testCases.loginGroup': 'Login',
    'testCases.usersGroup': 'Users',
    'testCases.userRegistrationGroup': 'User registration',
    'testCases.objective': 'Objective',
    'testCases.preconditions': 'Preconditions',
    'testCases.steps': 'Steps',
    'testCases.expectedResult': 'Expected result',
    'testCases.priority': 'Priority',
    'testCases.searchLabel': 'Search test cases',
    'testCases.searchPlaceholder': 'ID, title, endpoint, or scenario text',
    'testCases.endpointFilter': 'Endpoint or flow',
    'testCases.allEndpoints': 'All endpoints and flows',
    'testCases.priorityFilter': 'Priority',
    'testCases.allPriorities': 'All priorities',
    'testCases.priorityHigh': 'High',
    'testCases.priorityMedium': 'Medium',
    'testCases.priorityLow': 'Low',
    'testCases.resultCount': 'Showing {visible} of {total} test cases',
    'testCases.noResults': 'No test cases match the filters.',
    'results.item1': 'Led validation of Brazilian government APIs for a loan platform, helping the company rank among the fastest to integrate and driving a 24-fold increase in sales.',
    'results.item2': 'Reduced regression suite execution time by 50% by building Cypress and Playwright test automation suites from scratch, focusing on risk and POM architecture to deliver the product faster and more reliably.',
    'results.item3': 'Used GitLab MCP and LLMs to review commits against documentation created in Jira cards, also using the Jira MCP.',
    'results.item4': 'Led the QA strategy for an ERP-to-web migration, from requirements gathering and business-rule analysis through to supporting customer approval with a high standard of quality and usability.',
    'section.education': 'Education',
    'education.title': 'Academic background',
    'education.degree': 'Bachelor’s Degree in Software Engineering',
    'section.languages': 'Languages',
    'languages.title': 'Languages',
    'languages.portuguese': 'Portuguese',
    'languages.pt': 'Native / Bilingual',
    'languages.en': 'Full professional proficiency',
    'section.contact': 'Contact',
    'contact.title': 'Let’s connect',
  }
};

// Expose translations to the React entry points that import this file.
window.portfolioTranslations = translations;
