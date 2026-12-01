export type Lang = 'fr' | 'en'

export const translations = {
  fr: {
    nav: {
      projects: 'Projets',
      experience: 'Expérience',
      education: 'Formation',
      stack: 'Stack',
      contact: 'Contact',
      available: 'Disponible janv. 2027',
    },
    hero: {
      subtitle: 'Full Stack & AI Engineer',
      school: 'École 42 Paris',
      degree: 'Master 2 Finance',
      escp: 'ESCP Option E',
      available: 'Disponible janv. 2027',
      ctaPrimary: 'Voir mes projets',
      ctaSecondary: 'GitHub',
      scroll: 'Scroll',
    },
    projects: {
      sectionLabel: '// 01 — Projets',
      sectionTitle1: 'Ce que j\'ai',
      sectionTitle2: 'construit',
      proLabel: 'Projets professionnels',
      personalLabel: 'Projets personnels',
      otherLabel: 'Autres projets',
      otherItems: {
        'atelier-napoli': { context: 'Prototype client', description: 'Application de commande pour un restaurant : parcours client, écran cuisine et back-office.' },
        'sully': { context: 'Projet d\'école · ESCP · en cours', description: 'Copilote pour les voyageurs à l\'aéroport de Paris-Orly : porte, sécurité, temps de marche, guidage pas à pas.' },
        'jeu-entraineur': { context: 'Projet perso · été 2026', description: 'Jeu de pronostics pour la Coupe du monde 2026, branché sur des APIs de matchs et de résultats.' },
      } as Record<string, { context: string; description: string }>,
      proItems: {
        'pv-studio': 'Site d\'une directrice artistique et coordinatrice de défilés de mode. Direction visuelle haut de gamme, CMS headless Sanity.',
        'gil-anselmi': 'Portfolio photo et film. Galeries dynamiques, expérience visuelle épurée.',
        'atelier-terre-libre': 'Site vitrine pour un atelier de poterie et céramique parisien. CMS headless Sanity, galeries photos, planning des cours.',
        'ld-productions': 'Site d\'une agence de production événementielle internationale (Paris, Bruxelles…). CMS headless Sanity.',
        'baylinc': 'Site de marque pour une maison de sirops et spiritueux artisanaux à Paris. CMS headless Sanity, interface animée au scroll.',
        'dix-huit-zero-cinq': 'Site vitrine pour une marque de cocktails artisanaux. Design immersif, identité visuelle forte.',
        'hugo-daquin': 'Site d\'un avocat pénaliste du Barreau du Val-de-Marne. Design éditorial sobre, fil conducteur animé, contact d\'urgence.',
        'cherubins': 'Site pour une société indépendante de production de cinéma. Expérience immersive, direction artistique haut de gamme.',
        'natacha-goudchaux': 'Portfolio pour une architecte d\'intérieur parisienne. CMS headless Sanity, galeries de projets, transitions de page soignées.',
      } as Record<string, string>,
      personalItems: {
        'ft_transcendence': 'Pong multijoueur temps réel avec authentification OAuth2, système de tournoi et chat en temps réel.',
        'ft_irc': 'Serveur IRC from scratch conforme au protocole RFC 1459, gestion multi-clients par multiplexing I/O.',
        'inception': 'Infrastructure DevOps complète orchestrée par Docker Compose avec reverse proxy nginx et certificats SSL.',
        'minishell': 'Shell Unix from scratch avec parsing complet, redirections, pipes, variables d\'environnement et signaux.',
      } as Record<string, string>,
    },
    experience: {
      sectionLabel: '// 02 — Expérience',
      sectionTitle1: 'Là où j\'ai',
      sectionTitle2: 'travaillé',
      items: [
        {
          role: 'Ingénieur Full Stack & IA',
          period: 'Nov 2025 – Mai 2026',
          description: 'Développement backend Java Spring Boot, intégration de LLM APIs (OpenAI, Mistral) pour automatisation, déploiement sur GCP.',
        },
        {
          role: 'Analyste Finance',
          period: 'Mars – Août 2022',
          description: 'Analyse financière et automatisation de reporting sur un budget de 2.4M EUR. Développement d\'outils Python et Excel VBA.',
        },
      ],
    },
    education: {
      sectionLabel: '// 03 — Formation',
      sectionTitle1: 'Où j\'ai',
      sectionTitle2: 'appris',
      featured: {
        program: 'Option E — Disruptive Entrepreneurship',
        place: 'Paris + Berlin',
        tags: ['Entrepreneurship', 'Venture Building', 'Product Strategy'],
      },
      items: [
        { program: 'Cursus Ingénieur Logiciel' },
        { program: 'Risque, Assurance et Décision · Université de Paris' },
        { program: 'Mention Bien · Université Paris 1 Panthéon-Sorbonne' },
        { program: 'Prépa Intégrale Paris 8e / Lycée Claude Bernard' },
      ],
    },
    stack: {
      sectionLabel: '// 04 — Stack',
      sectionTitle1: 'Mes',
      sectionTitle2: 'technologies',
    },
    contact: {
      sectionLabel: '// 05 — Contact',
      sectionTitle1: 'Travaillons',
      sectionTitle2: 'ensemble',
      description: 'Disponible à partir de janvier 2027 pour des opportunités Full Stack ou ingénierie IA. Ouvert aux missions freelance en parallèle.',
    },
    footer: {
      built: 'Fait avec React · Three.js · GSAP',
      backToTop: '↑ Haut de page',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      stack: 'Stack',
      contact: 'Contact',
      available: 'Available Jan 2027',
    },
    hero: {
      subtitle: 'Full Stack & AI Engineer',
      school: 'École 42 Paris',
      degree: 'MSc Finance',
      escp: 'ESCP Option E',
      available: 'Available Jan 2027',
      ctaPrimary: 'View my projects',
      ctaSecondary: 'GitHub',
      scroll: 'Scroll',
    },
    projects: {
      sectionLabel: '// 01 — Projects',
      sectionTitle1: 'What I\'ve',
      sectionTitle2: 'built',
      proLabel: 'Professional projects',
      personalLabel: 'Personal projects',
      otherLabel: 'Other projects',
      otherItems: {
        'atelier-napoli': { context: 'Client prototype', description: 'Ordering app for a restaurant: customer flow, kitchen screen and back office.' },
        'sully': { context: 'School project · ESCP · ongoing', description: 'A travel co-pilot inside Paris-Orly airport: gate, security, walking times, step-by-step guidance.' },
        'jeu-entraineur': { context: 'Side project · summer 2026', description: 'World Cup 2026 prediction game, wired to match and results APIs.' },
      } as Record<string, { context: string; description: string }>,
      proItems: {
        'pv-studio': 'Website for a fashion art director and show coordinator. High-end visual direction, headless Sanity CMS.',
        'gil-anselmi': 'Photography and film portfolio. Dynamic galleries, clean visual experience.',
        'atelier-terre-libre': 'Showcase website for a Parisian pottery and ceramics workshop. Headless Sanity CMS, photo galleries, course schedule.',
        'ld-productions': 'Website for an international event production agency (Paris, Brussels…). Headless Sanity CMS.',
        'baylinc': 'Brand website for a Paris house of craft syrups and spirits. Headless Sanity CMS, scroll-driven interface.',
        'dix-huit-zero-cinq': 'Showcase website for an artisanal cocktail brand. Immersive design, strong visual identity.',
        'hugo-daquin': 'Website for a criminal defence lawyer (Val-de-Marne bar). Sober editorial design, animated guiding line, emergency contact.',
        'cherubins': 'Website for an independent film production company. Immersive experience, high-end art direction.',
        'natacha-goudchaux': 'Portfolio for a Parisian interior designer. Headless Sanity CMS, project galleries, refined page transitions.',
      } as Record<string, string>,
      personalItems: {
        'ft_transcendence': 'Real-time multiplayer Pong with OAuth2 authentication, tournament system and live chat.',
        'ft_irc': 'IRC server built from scratch, RFC 1459 compliant, multi-client management via I/O multiplexing.',
        'inception': 'Full DevOps infrastructure orchestrated with Docker Compose, nginx reverse proxy and SSL certificates.',
        'minishell': 'Unix shell from scratch with full parsing, redirections, pipes, environment variables and signals.',
      } as Record<string, string>,
    },
    experience: {
      sectionLabel: '// 02 — Experience',
      sectionTitle1: 'Where I\'ve',
      sectionTitle2: 'worked',
      items: [
        {
          role: 'Full Stack & AI Engineer',
          period: 'Nov 2025 – May 2026',
          description: 'Java Spring Boot backend development, LLM API integration (OpenAI, Mistral) for automation, GCP deployment.',
        },
        {
          role: 'Finance Analyst',
          period: 'Mar – Aug 2022',
          description: 'Financial analysis and reporting automation on a €2.4M budget. Development of Python and Excel VBA tools.',
        },
      ],
    },
    education: {
      sectionLabel: '// 03 — Education',
      sectionTitle1: 'Where I\'ve',
      sectionTitle2: 'learned',
      featured: {
        program: 'Option E — Disruptive Entrepreneurship',
        place: 'Paris + Berlin',
        tags: ['Entrepreneurship', 'Venture Building', 'Product Strategy'],
      },
      items: [
        { program: 'Software Engineering Program' },
        { program: 'Risk, Insurance & Decision-Making · Université de Paris' },
        { program: 'High Honors · Université Paris 1 Panthéon-Sorbonne' },
        { program: 'Prépa Intégrale Paris 8e / Lycée Claude Bernard' },
      ],
    },
    stack: {
      sectionLabel: '// 04 — Stack',
      sectionTitle1: 'My',
      sectionTitle2: 'technologies',
    },
    contact: {
      sectionLabel: '// 05 — Contact',
      sectionTitle1: 'Let\'s work',
      sectionTitle2: 'together',
      description: 'Available from January 2027 for Full Stack or AI engineering roles. Open to freelance projects in the meantime.',
    },
    footer: {
      built: 'Built with React · Three.js · GSAP',
      backToTop: '↑ Back to top',
    },
  },
}

export type Translations = typeof translations.fr
