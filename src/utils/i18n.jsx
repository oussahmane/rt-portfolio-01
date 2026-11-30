import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  fr: {
    meta: {
      title: "Oussama Abderrahmane | Développeur Logiciel — Web, Mobile, Desktop & Cybersécurité",
      description:
        "Découvrez les projets et réalisations d'Oussama Abderrahmane, développeur logiciel spécialisé dans les applications Web, mobiles, desktop et les solutions de gestion pour les entreprises.",
      keywords:
        "Oussama Abderrahmane, développeur logiciel, développement web, applications mobiles, Flutter, Laravel, applications desktop, cybersécurité, systèmes de gestion",
      locale: "fr_FR",
    },
    nav: {
      skip: "Aller au contenu",
      primary: "Navigation principale",
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      certifications: "Certifications",
      education: "Formation",
      contact: "Contact",
      language: "Langue",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      newTab: "S'ouvre dans un nouvel onglet",
    },
    hero: {
      brand: "Oussama",
      eyebrow: "Développeur logiciel",
      name: "Oussama Abderrahmane",
      headline: "Web, mobile, desktop et cybersécurité.",
      description:
        "Je conçois et développe des logiciels qui répondent à des besoins métier concrets. Mon travail couvre le web, le mobile et le bureau, les systèmes de gestion, le commerce en ligne, des solutions liées à la santé et la cybersécurité.",
      viewProjects: "Voir les projets",
      contactMe: "Contact",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "E-mail",
    },
    about: {
      eyebrow: "À propos",
      title: "Du besoin métier au logiciel qui le traite.",
      description:
        "Je développe des systèmes de gestion et des applications sur le web, le mobile et le bureau. Les projets viennent de contextes différents : distribution, commerce, santé, éducation, cadre institutionnel et sécurité. J'analyse le besoin, puis je le traduis en solution utilisable. Je poursuis en parallèle une pratique des réseaux, de Linux et des laboratoires de sécurité.",
      areas: {
        web: {
          title: "Développement web",
          text: "Applications web, systèmes de gestion, commerce en ligne, tableaux de bord et API. PHP, Laravel, JavaScript, React, Vue.js, HTML, CSS, PostgreSQL et MySQL.",
        },
        mobile: {
          title: "Développement mobile",
          text: "Applications Android pour des usages métier, des événements et des rappels de traitement. Flutter et Dart.",
        },
        desktop: {
          title: "Développement desktop",
          text: "Logiciels de gestion commerciale pour poste de travail. Tauri, React, TypeScript, C#, ASP.NET Core et PostgreSQL, selon les projets.",
        },
        security: {
          title: "Cybersécurité",
          text: "Reconnaissance réseau, scan de ports TCP, tests de sécurité d'applications web et laboratoires. TryHackMe, Hack The Box, DVWA, OWASP Juice Shop et WebGoat.",
        },
        networks: {
          title: "Réseaux et systèmes",
          text: "Administration Linux, configuration réseau, TCP/IP, réseaux Cisco, virtualisation et diagnostic, en environnement de laboratoire.",
        },
        ai: {
          title: "Intelligence artificielle",
          text: "Domaine d'intérêt et de formation, appuyé par l'attestation Cisco Deep Learning. Ce n'est pas une activité d'ingénierie IA présentée comme une expérience professionnelle.",
        },
      },
    },
    skills: {
      eyebrow: "Compétences",
      title: "Technologies utilisées dans le travail.",
      description:
        "Langages, frameworks et outils regroupés par domaine. Les pastilles ne portent pas de pourcentage : elles indiquent ce qui est employé ou pratiqué.",
      categories: {
        languages: "Langages",
        frontend: "Frontend",
        backend: "Backend",
        mobile: "Mobile",
        desktop: "Desktop",
        databases: "Bases de données",
        security: "Cybersécurité et réseaux",
        tools: "Outils et environnement",
      },
      labels: {
        rest: "API REST",
        cisco: "Réseaux Cisco",
        recon: "Reconnaissance réseau",
        webTesting: "Tests d'applications web",
        labs: "Laboratoires de pénétration",
      },
    },
    works: {
      eyebrow: "Projets",
      title: "Réalisations et travaux en cours.",
      description:
        "Applications classées par domaine. Le périmètre indiqué vient du code public ou des informations vérifiées. Les laboratoires de sécurité sont distincts des projets menés pour des organisations.",
      moreLabel: "Autres projets",
      domainLabel: "Domaine",
      statusLabel: "Statut",
      problemLabel: "Besoin",
      builtLabel: "Solution",
      source: "Code source",
      demo: "Démo en ligne",
      preview: "Aperçu",
      items: {
        health: {
          name: "Gestion de files d'attente pour cliniques",
          domain: "Santé",
          status: "Projet logiciel public",
          problem:
            "Une clinique a besoin d'organiser l'accueil, le travail du personnel et l'information affichée en salle d'attente.",
          built:
            "Solution web de gestion pour des cliniques, avec une API Laravel et des interfaces Vue.js. Le dépôt public couvre l'administration des cliniques, le portail du personnel, l'enregistrement côté patient et un affichage de salle, avec des mises à jour en temps réel et plusieurs salles. Base MySQL.",
          highlights: [
            "API Laravel et interfaces Vue.js",
            "Portail du personnel, vue patient et affichage de salle",
            "Files d'attente et plusieurs salles",
            "MySQL",
          ],
        },
        gropro: {
          name: "Gropro — gestion de gros",
          domain: "Distribution et gestion commerciale",
          status: "En développement",
          problem:
            "Une activité de gros a besoin de suivre les produits, les commandes et le travail de plusieurs opérateurs.",
          built:
            "Solution de gestion pour la distribution de gros. Le dépôt public est une application Laravel sur PostgreSQL : authentification, espace administrateur, espace opérateur et traitement des commandes. Le périmètre visé comprend aussi les produits, la préparation des commandes et une application mobile Flutter.",
          highlights: [
            "Commandes, statuts et prise en charge par un opérateur",
            "Espaces administrateur et opérateur",
            "Laravel et PostgreSQL",
            "Application Flutter dans le périmètre visé",
          ],
        },
        bdl: {
          name: "Gestion des parrainages — BDL",
          domain: "Institutionnel et gestion",
          status: "Informations publiques limitées",
          problem: "BDL avait besoin d'un outil pour gérer des parrainages.",
          built:
            "Solution de gestion des parrainages réalisée pour BDL. Les détails techniques, les données et les éléments de marque ne sont pas publiés.",
          highlights: [
            "Gestion des parrainages",
            "Logiciel métier pour un cadre institutionnel",
            "Aucune donnée ni élément de marque publié",
          ],
        },
        fashion: {
          name: "Commerce en ligne — mode féminine",
          domain: "Commerce et vente au détail",
          status: "En développement",
          problem:
            "Une activité de mode féminine a besoin d'un catalogue bilingue et d'une prise de commande directe, sans paiement en ligne.",
          built:
            "Plateforme Laravel en français et en arabe. Le catalogue, les catégories, les images, les tailles, les couleurs et le prix de chaque variante sont en place. La commande part de la fiche produit. L'administration gère les produits et les commandes. Le site n'est pas déployé.",
          highlights: [
            "Français et arabe, avec sens de lecture droite-gauche",
            "Catalogue, catégories, images, tailles et couleurs",
            "Prix propre à chaque variante",
            "Commande client et administration des produits et des commandes",
          ],
        },
        library: {
          name: "Gestion de librairie",
          domain: "Commerce et gestion",
          status: "Périmètre non détaillé publiquement",
          problem: "Une librairie a besoin d'un logiciel adapté à la gestion de son activité.",
          built:
            "Solution de gestion destinée à une librairie et à la vente de livres. Les fonctions détaillées, les technologies et les liens ne figurent pas dans un dépôt public.",
          highlights: [
            "Gestion d'une activité de librairie",
            "Aucun dépôt public ni capture vérifiée",
          ],
        },
        petshop: {
          name: "Gestion d'animalerie",
          domain: "Commerce et gestion",
          status: "Périmètre non détaillé publiquement",
          problem: "Une animalerie a besoin d'un logiciel de gestion commerciale.",
          built:
            "Solution de gestion commerciale destinée à une animalerie. Les fonctions détaillées, les technologies et les liens ne figurent pas dans un dépôt public.",
          highlights: [
            "Gestion commerciale pour une animalerie",
            "Aucun dépôt public ni capture vérifiée",
          ],
        },
        school: {
          name: "Événements scolaires",
          domain: "Éducation et mobile",
          status: "Application mobile",
          problem: "Un cadre scolaire a besoin d'une application pour organiser des événements.",
          built:
            "Application mobile Flutter pour la gestion d'événements scolaires. Aucune fonction supplémentaire n'est décrite, faute de dépôt public.",
          highlights: ["Application mobile Flutter", "Usage éducatif", "Dépôt public non identifié"],
        },
        reminder: {
          name: "CuraLuma — rappels de médication",
          domain: "Santé et mobile",
          status: "En développement, non publiée",
          problem:
            "Une personne a besoin de retrouver sur son téléphone les horaires de ses médicaments, sans compte ni serveur.",
          built:
            "Application Flutter, prévue d'abord pour Android. Le planning et les rappels restent sur l'appareil. L'application ne pose pas de diagnostic et ne propose pas de modifier un traitement. Elle n'est pas publiée sur une boutique d'applications.",
          highlights: [
            "Rappels et planning de médicaments en local",
            "Médicaments, historique, renouvellements et sauvegarde",
            "Anglais, français et arabe",
            "Aucun compte, aucune publicité, aucun serveur",
          ],
        },
        pexilio: {
          name: "Pexilio — gestion commerciale",
          domain: "Desktop et gestion commerciale",
          status: "En développement",
          problem:
            "Des commerces de détail et de gros ont besoin d'un logiciel de gestion sur poste de travail, avec une base de données et une API.",
          built:
            "Application de bureau en cours de construction, avec Tauri, React et TypeScript, une API ASP.NET Core en C# et PostgreSQL. Le dépôt couvre la société, les comptes, les catégories, les produits, le stock et des brouillons d'achat. Ce n'est pas un produit terminé : l'installeur Windows, la facturation et un réseau local multi-postes ne sont pas livrés.",
          highlights: [
            "Application de bureau et API",
            "Société, comptes, catégories et produits",
            "Stock et brouillons d'achat",
            "PostgreSQL",
            "Installeur Windows non livré",
          ],
        },
        pyrecon: {
          name: "PyRecon — reconnaissance réseau",
          domain: "Cybersécurité",
          status: "Outil technique public",
          problem:
            "Les exercices de sécurité autorisés demandent d'identifier les ports TCP ouverts d'une cible choisie.",
          built:
            "Outil en ligne de commande, écrit en Python, pour le scan TCP sur des systèmes dont le test est autorisé. La cible, la plage de ports, le délai de connexion et le nombre de workers sont réglables. Le scan est multithread.",
          highlights: [
            "Cible configurable",
            "Plages de ports et délai de connexion",
            "Scan multithread et nombre de workers réglable",
            "Détection des ports TCP ouverts",
          ],
        },
        labs: {
          name: "Laboratoires de cybersécurité",
          domain: "Cybersécurité et pratique",
          status: "Exercices personnels, distincts des projets pour des organisations",
          problem:
            "Progresser en sécurité demande des environnements d'exercice, séparés des logiciels réalisés pour des organisations.",
          built:
            "Ensemble de notes et de laboratoires : TryHackMe, Hack The Box, DVWA, OWASP Juice Shop et WebGoat. Les thèmes travaillés sont l'injection SQL, la reconnaissance réseau, la sécurité Linux et la sécurité des applications web. Un dépôt porte sur un laboratoire Metasploitable 2. PyNetScan et un script de relevé réseau local complètent cette pratique.",
          highlights: [
            "TryHackMe, Hack The Box, DVWA, OWASP Juice Shop et WebGoat",
            "Injection SQL, reconnaissance, Linux et applications web",
            "Laboratoire Metasploitable 2 et notes personnelles",
            "PyNetScan et relevé d'informations réseau local",
          ],
        },
      },
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Certifications et formations.",
      description:
        "Formations Cisco. Aucune date, aucun identifiant et aucun lien de vérification ne sont affichés lorsqu'ils ne sont pas disponibles. Les attestations restent des formations, pas des certifications professionnelles d'un autre organisme.",
      items: {
        cert1: {
          title: "Cisco Ethical Hacker",
          context: "Cisco",
          points: ["Formation Cisco au hacking éthique."],
        },
        cert2: {
          title: "CCNA 1",
          context: "Cisco",
          points: [
            "Formation réseaux Cisco, module CCNA 1. Elle n'est pas présentée ici comme la certification professionnelle CCNA.",
          ],
        },
        cert3: {
          title: "CCNA 2",
          context: "Cisco",
          points: [
            "Formation réseaux Cisco, module CCNA 2. Elle n'est pas présentée ici comme la certification professionnelle CCNA.",
          ],
        },
        cert4: {
          title: "CCNA 3",
          context: "Cisco",
          points: [
            "Formation réseaux Cisco, module CCNA 3. Elle n'est pas présentée ici comme la certification professionnelle CCNA.",
          ],
        },
        cert5: {
          title: "Attestation Cisco Deep Learning",
          context: "Cisco",
          points: [
            "Attestation de formation en deep learning. Elle documente un apprentissage, pas une expérience professionnelle en ingénierie de l'intelligence artificielle.",
          ],
        },
      },
    },
    education: {
      eyebrow: "Formation",
      title: "Études et formation professionnelle.",
      description: "Diplômes et formation. Les établissements ne sont pas indiqués.",
      items: {
        edu1: {
          title: "Baccalauréat en Sciences",
          context: "2012",
          points: ["Diplôme de fin d'études secondaires, filière sciences."],
        },
        edu2: {
          title: "Licence en Comptabilité",
          context: "2015",
          points: ["Diplôme universitaire en comptabilité."],
        },
        edu3: {
          title: "Master en Comptabilité",
          context: "2018",
          points: ["Diplôme de master en comptabilité."],
        },
        edu4: {
          title: "Formation en Développement Web et Mobile",
          context: "2024",
          points: ["Formation professionnelle au développement web et mobile."],
        },
        edu5: {
          title: "Baccalauréat en Sciences",
          context: "2024",
          points: [
            "Diplôme d'études secondaires, filière scientifique.",
            "Année d'obtention : 2024.",
          ],
        },
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Parler d'un besoin logiciel.",
      description: "Envoyez un message, ou écrivez-moi directement.",
      nameLabel: "Nom",
      namePlaceholder: "Votre nom",
      emailLabel: "E-mail",
      emailPlaceholder: "vous@entreprise.com",
      messageLabel: "Message",
      messagePlaceholder: "Décrivez le besoin ou le contexte.",
      send: "Envoyer",
      sending: "Envoi…",
      success: "Message envoyé. Je répondrai par e-mail.",
      error: "Le message n'a pas pu être envoyé. Écrivez-moi directement par e-mail.",
      nameRequired: "Indiquez votre nom.",
      emailRequired: "Indiquez votre e-mail.",
      emailInvalid: "Indiquez une adresse e-mail valide.",
      messageRequired: "Écrivez un message.",
      profiles: "Profils",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    meta: {
      title: "Oussama Abderrahmane | Software Developer — Web, Mobile, Desktop & Cybersecurity",
      description:
        "Projects and software by Oussama Abderrahmane, a software developer focused on web, mobile, and desktop applications and business management systems.",
      keywords:
        "Oussama Abderrahmane, software developer, web development, mobile apps, Flutter, Laravel, desktop applications, cybersecurity, business systems",
      locale: "en_US",
    },
    nav: {
      skip: "Skip to content",
      primary: "Primary navigation",
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      certifications: "Certifications",
      education: "Education",
      contact: "Contact",
      language: "Language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      newTab: "Opens in a new tab",
    },
    hero: {
      brand: "Oussama",
      eyebrow: "Software developer",
      name: "Oussama Abderrahmane",
      headline: "Web, mobile, desktop, and cybersecurity.",
      description:
        "I design and develop software for real business needs. The work spans web, mobile, and desktop development, business management systems, e-commerce, healthcare solutions, and cybersecurity.",
      viewProjects: "View projects",
      contactMe: "Contact",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "Email",
    },
    about: {
      eyebrow: "About",
      title: "From a business need to software that handles it.",
      description:
        "I build management systems and applications for the web, mobile, and desktop. The projects come from distribution, retail, healthcare, education, institutional work, and security. I start from the operational need and turn it into usable software. I also keep a hands-on practice in networking, Linux, and security labs.",
      areas: {
        web: {
          title: "Web development",
          text: "Web applications, business systems, e-commerce, dashboards, and APIs. PHP, Laravel, JavaScript, React, Vue.js, HTML, CSS, PostgreSQL, and MySQL.",
        },
        mobile: {
          title: "Mobile development",
          text: "Android applications for business use, events, and medication reminders. Flutter and Dart.",
        },
        desktop: {
          title: "Desktop development",
          text: "Commercial management software for the desktop. Tauri, React, TypeScript, C#, ASP.NET Core, and PostgreSQL, depending on the project.",
        },
        security: {
          title: "Cybersecurity",
          text: "Network reconnaissance, TCP port scanning, web application security testing, and labs. TryHackMe, Hack The Box, DVWA, OWASP Juice Shop, and WebGoat.",
        },
        networks: {
          title: "Networking and systems",
          text: "Linux administration, network configuration, TCP/IP, Cisco networking, virtualization, and troubleshooting, in lab environments.",
        },
        ai: {
          title: "Artificial intelligence",
          text: "A technical interest and a training area, supported by the Cisco Deep Learning attestation. It is not presented as professional AI engineering experience.",
        },
      },
    },
    skills: {
      eyebrow: "Skills",
      title: "Technologies used in the work.",
      description:
        "Languages, frameworks, and tools grouped by area. The labels do not show a proficiency score.",
      categories: {
        languages: "Languages",
        frontend: "Frontend",
        backend: "Backend",
        mobile: "Mobile",
        desktop: "Desktop",
        databases: "Databases",
        security: "Cybersecurity and networking",
        tools: "Tools and environment",
      },
      labels: {
        rest: "REST APIs",
        cisco: "Cisco networking",
        recon: "Network reconnaissance",
        webTesting: "Web application security testing",
        labs: "Penetration-testing labs",
      },
    },
    works: {
      eyebrow: "Projects",
      title: "Work delivered and work in progress.",
      description:
        "Applications grouped by domain. Scope comes from public code or verified information. Security labs are separate from work done for organizations.",
      moreLabel: "Additional projects",
      domainLabel: "Domain",
      statusLabel: "Status",
      problemLabel: "Need",
      builtLabel: "Solution",
      source: "Source code",
      demo: "Live demo",
      preview: "Preview",
      items: {
        health: {
          name: "Clinic queue management",
          domain: "Healthcare",
          status: "Public software project",
          problem: "A clinic needs to organize reception, staff work, and the information shown in the waiting room.",
          built:
            "A web management solution for clinics, with a Laravel API and Vue.js interfaces. The public repository covers clinic administration, a staff portal, patient registration, and a room display, with real-time updates and multiple rooms. MySQL database.",
          highlights: [
            "Laravel API and Vue.js interfaces",
            "Staff portal, patient view, and room display",
            "Queues and multiple rooms",
            "MySQL",
          ],
        },
        gropro: {
          name: "Gropro — wholesale management",
          domain: "Wholesale distribution",
          status: "In development",
          problem: "A wholesale operation needs to track products, customer orders, and work shared by several operators.",
          built:
            "A management solution for wholesale distribution. The public repository is a Laravel application on PostgreSQL: authentication, an admin area, an operator area, and order handling. The intended scope also includes products, order preparation, and a Flutter mobile application.",
          highlights: [
            "Orders, statuses, and operator claim handling",
            "Admin and operator areas",
            "Laravel and PostgreSQL",
            "Flutter application in the intended scope",
          ],
        },
        bdl: {
          name: "Sponsorship management — BDL",
          domain: "Institutional management",
          status: "Limited public information",
          problem: "BDL needed software to manage sponsorships.",
          built:
            "A sponsorship management solution built for BDL. Technical details, data, and brand assets are not published.",
          highlights: [
            "Sponsorship management",
            "Business software for an institutional setting",
            "No client data or brand assets published",
          ],
        },
        fashion: {
          name: "E-commerce — women's fashion",
          domain: "Retail",
          status: "In development",
          problem: "A women's fashion business needs a bilingual catalog and direct ordering, without online payment.",
          built:
            "A Laravel platform in French and Arabic. The catalog, categories, images, sizes, colors, and per-variant prices are in place. The customer orders from the product page. Administration covers products and orders. The site is not deployed.",
          highlights: [
            "French and Arabic, including right-to-left layout",
            "Catalog, categories, images, sizes, and colors",
            "A price for each variant",
            "Customer orders and administration of products and orders",
          ],
        },
        library: {
          name: "Library and bookshop management",
          domain: "Retail and business management",
          status: "Detailed scope not public",
          problem: "A bookshop needs software suited to running the business.",
          built:
            "A management solution for a library and bookshop. Detailed features, technologies, and links are not available in a public repository.",
          highlights: ["Management for a bookshop", "No public repository or verified screenshot"],
        },
        petshop: {
          name: "Pet shop management",
          domain: "Retail and business management",
          status: "Detailed scope not public",
          problem: "A pet shop needs commercial management software.",
          built:
            "A commercial management solution for a pet shop. Detailed features, technologies, and links are not available in a public repository.",
          highlights: ["Commercial management for a pet shop", "No public repository or verified screenshot"],
        },
        school: {
          name: "School events",
          domain: "Education and mobile",
          status: "Mobile application",
          problem: "A school setting needs an application to organize events.",
          built:
            "A Flutter mobile application for school event management. No further features are described, because no public repository was identified.",
          highlights: ["Flutter mobile application", "Educational use", "No public repository identified"],
        },
        reminder: {
          name: "CuraLuma — medication reminders",
          domain: "Healthcare and mobile",
          status: "In development, not published",
          problem: "A person needs medication times on their phone, without an account or a server.",
          built:
            "A Flutter application, Android-first. The schedule and reminders stay on the device. It does not diagnose or recommend a dose change. It is not published to an app store.",
          highlights: [
            "Local medication reminders and schedule",
            "Medicines, history, refills, and backup",
            "English, French, and Arabic",
            "No account, ads, or server",
          ],
        },
        pexilio: {
          name: "Pexilio — commercial management",
          domain: "Desktop and business management",
          status: "In development",
          problem: "Retailers and wholesalers need desktop management software with a database and an API.",
          built:
            "A desktop application under development, with Tauri, React, and TypeScript, an ASP.NET Core API in C#, and PostgreSQL. The repository covers the company, accounts, categories, products, stock, and purchase drafts. It is not a finished product: the Windows installer, invoicing, and a multi-station local network are not delivered.",
          highlights: [
            "Desktop application and API",
            "Company, accounts, categories, and products",
            "Stock and purchase drafts",
            "PostgreSQL",
            "Windows installer not delivered",
          ],
        },
        pyrecon: {
          name: "PyRecon — network reconnaissance",
          domain: "Cybersecurity",
          status: "Public technical tool",
          problem: "Authorized security exercises need a way to identify open TCP ports on a chosen target.",
          built:
            "A Python command-line tool for TCP scanning on systems the operator is allowed to test. The target, port range, connection timeout, and worker count are configurable. Scanning is multithreaded.",
          highlights: [
            "Configurable target",
            "Port ranges and connection timeout",
            "Multithreaded scanning and a configurable worker count",
            "TCP port detection",
          ],
        },
        labs: {
          name: "Cybersecurity laboratories",
          domain: "Cybersecurity practice",
          status: "Personal exercises, separate from organizational projects",
          problem: "Security practice needs lab environments, kept apart from software built for organizations.",
          built:
            "Notes and labs: TryHackMe, Hack The Box, DVWA, OWASP Juice Shop, and WebGoat. The topics covered are SQL injection, network reconnaissance, Linux security, and web application security. One repository is a Metasploitable 2 lab. PyNetScan and a local network-information script are part of the same practice.",
          highlights: [
            "TryHackMe, Hack The Box, DVWA, OWASP Juice Shop, and WebGoat",
            "SQL injection, reconnaissance, Linux, and web applications",
            "Metasploitable 2 lab and personal notes",
            "PyNetScan and a local network-information script",
          ],
        },
      },
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Certifications and training.",
      description:
        "Cisco training. Dates, credential IDs, and verification links are omitted where they are not available. Training attestations are not presented as professional certifications from another body.",
      items: {
        cert1: {
          title: "Cisco Ethical Hacker",
          context: "Cisco",
          points: ["Cisco training in ethical hacking."],
        },
        cert2: {
          title: "CCNA 1",
          context: "Cisco",
          points: ["Cisco networking training, CCNA 1. It is not presented here as the professional CCNA certification."],
        },
        cert3: {
          title: "CCNA 2",
          context: "Cisco",
          points: ["Cisco networking training, CCNA 2. It is not presented here as the professional CCNA certification."],
        },
        cert4: {
          title: "CCNA 3",
          context: "Cisco",
          points: ["Cisco networking training, CCNA 3. It is not presented here as the professional CCNA certification."],
        },
        cert5: {
          title: "Cisco Deep Learning attestation",
          context: "Cisco",
          points: [
            "A training attestation in deep learning. It records study, not professional experience in AI engineering.",
          ],
        },
      },
    },
    education: {
      eyebrow: "Education",
      title: "Degrees and professional training.",
      description: "Degrees and training. Institutions are not listed.",
      items: {
        edu1: {
          title: "Baccalaureate in Science",
          context: "2012",
          points: ["Secondary-school diploma, science track."],
        },
        edu2: {
          title: "Bachelor's degree in Accounting",
          context: "2015",
          points: ["University degree in accounting."],
        },
        edu3: {
          title: "Master's degree in Accounting",
          context: "2018",
          points: ["Master's degree in accounting."],
        },
        edu4: {
          title: "Web and Mobile Development training",
          context: "2024",
          points: ["Professional training in web and mobile development."],
        },
        edu5: {
          title: "Baccalaureate in Science",
          context: "2024",
          points: [
            "Secondary-school diploma, science track.",
            "Year obtained: 2024.",
          ],
        },
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Talk about a software need.",
      description: "Send a message, or email me directly.",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      messageLabel: "Message",
      messagePlaceholder: "Describe the need or the context.",
      send: "Send message",
      sending: "Sending…",
      success: "Message sent. I will reply by email.",
      error: "The message could not be sent. Please email me directly.",
      nameRequired: "Enter your name.",
      emailRequired: "Enter your email.",
      emailInvalid: "Enter a valid email address.",
      messageRequired: "Enter a message.",
      profiles: "Profiles",
      rights: "All rights reserved.",
    },
  },
  ar: {
    meta: {
      title: "أسامة عبد الرحمن | مطور برمجيات — ويب، هاتف، سطح مكتب وأمن سيبراني",
      description:
        "مشاريع أسامة عبد الرحمن، مطور برمجيات متخصص في تطبيقات الويب والهاتف وسطح المكتب وأنظمة إدارة الأعمال.",
      keywords:
        "أسامة عبد الرحمن, مطور برمجيات, تطوير الويب, تطبيقات الهاتف, Flutter, Laravel, تطبيقات سطح المكتب, الأمن السيبراني, أنظمة الإدارة",
      locale: "ar_AR",
    },
    nav: {
      skip: "تخطي إلى المحتوى",
      primary: "التنقل الرئيسي",
      home: "الرئيسية",
      about: "نبذة",
      skills: "المهارات",
      projects: "المشاريع",
      certifications: "الشهادات",
      education: "التكوين",
      contact: "تواصل",
      language: "اللغة",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
      newTab: "يفتح في علامة تبويب جديدة",
    },
    hero: {
      brand: "أسامة",
      eyebrow: "مطور برمجيات",
      name: "أسامة عبد الرحمن",
      headline: "ويب، هاتف، سطح مكتب، وأمن سيبراني.",
      description:
        "أصمم وأطور برمجيات تستجيب لحاجات عمل حقيقية. يشمل عملي الويب والهاتف وسطح المكتب، وأنظمة الإدارة، والتجارة الإلكترونية، وحلولًا مرتبطة بالصحة، والأمن السيبراني.",
      viewProjects: "عرض المشاريع",
      contactMe: "تواصل",
      github: "GitHub",
      linkedin: "LinkedIn",
      email: "البريد",
    },
    about: {
      eyebrow: "نبذة",
      title: "من حاجة العمل إلى برنامج يعالجها.",
      description:
        "أطور أنظمة إدارة وتطبيقات للويب والهاتف وسطح المكتب. تأتي المشاريع من التوزيع، والتجارة، والصحة، والتعليم، والعمل المؤسسي، والأمن. أبدأ من الحاجة التشغيلية ثم أحولها إلى برنامج قابل للاستخدام. أواصل أيضًا التدريب العملي على الشبكات ولينكس ومختبرات الأمن.",
      areas: {
        web: {
          title: "تطوير الويب",
          text: "تطبيقات ويب، وأنظمة إدارة، وتجارة إلكترونية، ولوحات متابعة، وواجهات برمجة. PHP وLaravel وJavaScript وReact وVue.js وHTML وCSS وPostgreSQL وMySQL.",
        },
        mobile: {
          title: "تطوير الهاتف",
          text: "تطبيقات أندرويد لاستعمالات مهنية، وللأحداث، ولتذكير الأدوية. Flutter وDart.",
        },
        desktop: {
          title: "تطوير سطح المكتب",
          text: "برمجيات إدارة تجارية للحاسوب. Tauri وReact وTypeScript وC# وASP.NET Core وPostgreSQL، بحسب المشروع.",
        },
        security: {
          title: "الأمن السيبراني",
          text: "استطلاع الشبكة، وفحص منافذ TCP، واختبار أمان تطبيقات الويب، والمختبرات. TryHackMe وHack The Box وDVWA وOWASP Juice Shop وWebGoat.",
        },
        networks: {
          title: "الشبكات والأنظمة",
          text: "إدارة لينكس، وإعداد الشبكة، وTCP/IP، وشبكات Cisco، والافتراضية، والتشخيص، في بيئات مخبرية.",
        },
        ai: {
          title: "الذكاء الاصطناعي",
          text: "مجال اهتمام وتكوين، تدعمه شهادة Cisco في التعلم العميق. لا يُعرض كخبرة مهنية في هندسة الذكاء الاصطناعي.",
        },
      },
    },
    skills: {
      eyebrow: "المهارات",
      title: "تقنيات مستعملة في العمل.",
      description: "لغات وأطر وأدوات مجمعة حسب المجال. لا تُعرض نسب إتقان.",
      categories: {
        languages: "اللغات",
        frontend: "الواجهة",
        backend: "الخادم",
        mobile: "الهاتف",
        desktop: "سطح المكتب",
        databases: "قواعد البيانات",
        security: "الأمن السيبراني والشبكات",
        tools: "الأدوات والبيئة",
      },
      labels: {
        rest: "واجهات REST",
        cisco: "شبكات Cisco",
        recon: "الاستطلاع الشبكي",
        webTesting: "اختبار أمان تطبيقات الويب",
        labs: "مختبرات اختبار الاختراق",
      },
    },
    works: {
      eyebrow: "المشاريع",
      title: "أعمال منجزة وأعمال قيد التطوير.",
      description:
        "تطبيقات مرتبة حسب المجال. النطاق مأخوذ من الشيفرة العامة أو من معلومات تم التحقق منها. مختبرات الأمن منفصلة عن المشاريع المنجزة لمنظمات.",
      moreLabel: "مشاريع إضافية",
      domainLabel: "المجال",
      statusLabel: "الحالة",
      problemLabel: "الحاجة",
      builtLabel: "الحل",
      source: "الشيفرة المصدرية",
      demo: "عرض مباشر",
      preview: "معاينة",
      items: {
        health: {
          name: "إدارة طوابير العيادات",
          domain: "الصحة",
          status: "مشروع برمجي عام",
          problem: "تحتاج العيادة إلى تنظيم الاستقبال وعمل الطاقم والمعلومات المعروضة في قاعة الانتظار.",
          built:
            "حل ويب لإدارة العيادات، بواجهة برمجة Laravel وواجهات Vue.js. يغطي المستودع العام إدارة العيادات، وبوابة الطاقم، وتسجيل المريض، وعرض القاعة، مع تحديث مباشر وعدة قاعات. قاعدة MySQL.",
          highlights: [
            "واجهة Laravel وواجهات Vue.js",
            "بوابة الطاقم وعرض المريض وشاشة القاعة",
            "طوابير وعدة قاعات",
            "MySQL",
          ],
        },
        gropro: {
          name: "Gropro — إدارة الجملة",
          domain: "التوزيع وإدارة الأعمال",
          status: "قيد التطوير",
          problem: "يحتاج نشاط الجملة إلى متابعة المنتجات والطلبات وعمل عدة مشغلين.",
          built:
            "حل إدارة لتوزيع الجملة. المستودع العام تطبيق Laravel على PostgreSQL: مصادقة، وفضاء للمسؤول، وفضاء للمشغل، ومعالجة الطلبات. يشمل النطاق المستهدف أيضًا المنتجات وتجهيز الطلبات وتطبيق Flutter.",
          highlights: [
            "طلبات وحالات وتولي المشغل للطلب",
            "فضاء للمسؤول وفضاء للمشغل",
            "Laravel وPostgreSQL",
            "تطبيق Flutter ضمن النطاق المستهدف",
          ],
        },
        bdl: {
          name: "إدارة الرعاية — BDL",
          domain: "إدارة مؤسسية",
          status: "معلومات عامة محدودة",
          problem: "احتاجت BDL إلى أداة لإدارة الرعاية.",
          built: "حل لإدارة الرعاية أُنجز لصالح BDL. لا تُنشر التفاصيل التقنية ولا البيانات ولا عناصر الهوية البصرية.",
          highlights: ["إدارة الرعاية", "برنامج مهني في إطار مؤسسي", "لا بيانات ولا هوية بصرية منشورة"],
        },
        fashion: {
          name: "تجارة إلكترونية — أزياء نسائية",
          domain: "التجارة بالتجزئة",
          status: "قيد التطوير",
          problem: "يحتاج نشاط أزياء نسائية إلى فهرس بلغتين وطلب مباشر دون دفع عبر الإنترنت.",
          built:
            "منصة Laravel بالفرنسية والعربية. الفهرس والتصنيفات والصور والمقاسات والألوان وسعر كل متغير جاهزة. يُرسل الطلب من صفحة المنتج. تدير الإدارة المنتجات والطلبات. الموقع غير منشور.",
          highlights: [
            "الفرنسية والعربية مع اتجاه من اليمين إلى اليسار",
            "فهرس وتصنيفات وصور ومقاسات وألوان",
            "سعر خاص بكل متغير",
            "طلب الزبون وإدارة المنتجات والطلبات",
          ],
        },
        library: {
          name: "إدارة مكتبة لبيع الكتب",
          domain: "التجارة والإدارة",
          status: "التفاصيل غير منشورة",
          problem: "تحتاج مكتبة لبيع الكتب إلى برنامج يناسب إدارة نشاطها.",
          built: "حل إدارة لمكتبة وبيع الكتب. الوظائف التفصيلية والتقنيات والروابط غير متوفرة في مستودع عام.",
          highlights: ["إدارة نشاط مكتبة", "لا مستودع عام ولا لقطة شاشة موثقة"],
        },
        petshop: {
          name: "إدارة متجر حيوانات",
          domain: "التجارة والإدارة",
          status: "التفاصيل غير منشورة",
          problem: "يحتاج متجر الحيوانات إلى برنامج إدارة تجارية.",
          built: "حل إدارة تجارية لمتجر حيوانات. الوظائف التفصيلية والتقنيات والروابط غير متوفرة في مستودع عام.",
          highlights: ["إدارة تجارية لمتجر حيوانات", "لا مستودع عام ولا لقطة شاشة موثقة"],
        },
        school: {
          name: "أحداث مدرسية",
          domain: "التعليم والهاتف",
          status: "تطبيق هاتف",
          problem: "يحتاج إطار مدرسي إلى تطبيق لتنظيم الأحداث.",
          built: "تطبيق Flutter لإدارة الأحداث المدرسية. لا تُذكر وظائف إضافية لعدم وجود مستودع عام.",
          highlights: ["تطبيق Flutter", "استعمال تعليمي", "لم يُحدد مستودع عام"],
        },
        reminder: {
          name: "CuraLuma — تذكير بالأدوية",
          domain: "الصحة والهاتف",
          status: "قيد التطوير، غير منشور",
          problem: "يحتاج الشخص إلى مواعيد أدويته على هاتفه، دون حساب ودون خادم.",
          built:
            "تطبيق Flutter موجه أولًا لأندرويد. يبقى الجدول والتذكير على الجهاز. لا يشخص التطبيق ولا يقترح تغيير الجرعة. وهو غير منشور في متجر تطبيقات.",
          highlights: [
            "تذكير وجدول أدوية محليًا",
            "أدوية وسجل وتجديد ونسخة احتياطية",
            "الإنجليزية والفرنسية والعربية",
            "بلا حساب ولا إعلانات ولا خادم",
          ],
        },
        pexilio: {
          name: "Pexilio — إدارة تجارية",
          domain: "سطح المكتب وإدارة الأعمال",
          status: "قيد التطوير",
          problem: "تحتاج متاجر التجزئة والجملة إلى برنامج إدارة على الحاسوب مع قاعدة بيانات وواجهة برمجة.",
          built:
            "تطبيق مكتب قيد البناء، بـ Tauri وReact وTypeScript، وواجهة ASP.NET Core بلغة C#، وPostgreSQL. يغطي المستودع الشركة والحسابات والتصنيفات والمنتجات والمخزون ومسودات الشراء. ليس منتجًا مكتملًا: مثبّت ويندوز والفوترة وشبكة محلية لعدة أجهزة غير مسلّمة.",
          highlights: [
            "تطبيق مكتب وواجهة برمجة",
            "شركة وحسابات وتصنيفات ومنتجات",
            "مخزون ومسودات شراء",
            "PostgreSQL",
            "مثبّت ويندوز غير مسلّم",
          ],
        },
        pyrecon: {
          name: "PyRecon — استطلاع الشبكة",
          domain: "الأمن السيبراني",
          status: "أداة تقنية عامة",
          problem: "تحتاج تمارين الأمن المصرح بها إلى معرفة منافذ TCP المفتوحة على هدف محدد.",
          built:
            "أداة سطر أوامر بلغة Python لفحص TCP على أنظمة يُسمح باختبارها. الهدف ونطاق المنافذ ومهلة الاتصال وعدد العمال قابلة للضبط. الفحص متعدد الخيوط.",
          highlights: [
            "هدف قابل للضبط",
            "نطاقات منافذ ومهلة اتصال",
            "فحص متعدد الخيوط وعدد عمال قابل للضبط",
            "كشف منافذ TCP",
          ],
        },
        labs: {
          name: "مختبرات الأمن السيبراني",
          domain: "ممارسة الأمن السيبراني",
          status: "تمارين شخصية، منفصلة عن مشاريع المنظمات",
          problem: "التقدم في الأمن يحتاج بيئات تمرين منفصلة عن البرامج المنجزة لمنظمات.",
          built:
            "ملاحظات ومختبرات: TryHackMe وHack The Box وDVWA وOWASP Juice Shop وWebGoat. المواضيع هي حقن SQL والاستطلاع الشبكي وأمن لينكس وأمن تطبيقات الويب. مستودع مخصص لمختبر Metasploitable 2. PyNetScan وسكربت لمعلومات الشبكة المحلية جزء من هذه الممارسة.",
          highlights: [
            "TryHackMe وHack The Box وDVWA وOWASP Juice Shop وWebGoat",
            "حقن SQL والاستطلاع ولينكس وتطبيقات الويب",
            "مختبر Metasploitable 2 وملاحظات شخصية",
            "PyNetScan ومعلومات الشبكة المحلية",
          ],
        },
      },
    },
    certifications: {
      eyebrow: "الشهادات",
      title: "شهادات وتكوين.",
      description:
        "تكوين Cisco. لا تُعرض التواريخ ولا أرقام الاعتماد ولا روابط التحقق عندما لا تكون متاحة. شهادات التكوين لا تُقدَّم كشهادات مهنية من جهة أخرى.",
      items: {
        cert1: {
          title: "Cisco Ethical Hacker",
          context: "Cisco",
          points: ["تكوين Cisco في الاختراق الأخلاقي."],
        },
        cert2: {
          title: "CCNA 1",
          context: "Cisco",
          points: ["تكوين شبكات Cisco، الوحدة CCNA 1. لا تُعرض هنا كشهادة CCNA المهنية."],
        },
        cert3: {
          title: "CCNA 2",
          context: "Cisco",
          points: ["تكوين شبكات Cisco، الوحدة CCNA 2. لا تُعرض هنا كشهادة CCNA المهنية."],
        },
        cert4: {
          title: "CCNA 3",
          context: "Cisco",
          points: ["تكوين شبكات Cisco، الوحدة CCNA 3. لا تُعرض هنا كشهادة CCNA المهنية."],
        },
        cert5: {
          title: "شهادة Cisco في التعلم العميق",
          context: "Cisco",
          points: ["شهادة تكوين في التعلم العميق. توثق تعلمًا، لا خبرة مهنية في هندسة الذكاء الاصطناعي."],
        },
      },
    },
    education: {
      eyebrow: "التكوين",
      title: "الدراسة والتكوين المهني.",
      description: "شهادات وتكوين. المؤسسات غير مذكورة.",
      items: {
        edu1: {
          title: "بكالوريا علوم",
          context: "2012",
          points: ["شهادة نهاية التعليم الثانوي، شعبة العلوم."],
        },
        edu2: {
          title: "ليسانس في المحاسبة",
          context: "2015",
          points: ["شهادة جامعية في المحاسبة."],
        },
        edu3: {
          title: "ماستر في المحاسبة",
          context: "2018",
          points: ["شهادة ماستر في المحاسبة."],
        },
        edu4: {
          title: "تكوين في تطوير الويب والهاتف",
          context: "2024",
          points: ["تكوين مهني في تطوير تطبيقات الويب والهاتف."],
        },
        edu5: {
          title: "بكالوريا علوم",
          context: "2024",
          points: [
            "شهادة التعليم الثانوي، شعبة علمية.",
            "سنة الحصول: 2024.",
          ],
        },
      },
    },
    contact: {
      eyebrow: "تواصل",
      title: "الحديث عن حاجة برمجية.",
      description: "أرسل رسالة، أو راسلني مباشرة.",
      nameLabel: "الاسم",
      namePlaceholder: "اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "you@company.com",
      messageLabel: "الرسالة",
      messagePlaceholder: "صف الحاجة أو السياق.",
      send: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
      success: "أُرسلت الرسالة. سأرد عبر البريد الإلكتروني.",
      error: "تعذر إرسال الرسالة. راسلني مباشرة عبر البريد الإلكتروني.",
      nameRequired: "أدخل اسمك.",
      emailRequired: "أدخل بريدك الإلكتروني.",
      emailInvalid: "أدخل بريدًا إلكترونيًا صالحًا.",
      messageRequired: "اكتب رسالة.",
      profiles: "الحسابات",
      rights: "جميع الحقوق محفوظة.",
    },
  },
};

const locales = ["en", "fr", "ar"];

const LanguageContext = createContext();

const setMetaContent = (selector, content) => {
  const element = document.querySelector(selector);
  if (element) element.setAttribute("content", content);
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    const stored = localStorage.getItem("appLang");
    return locales.includes(stored) ? stored : "fr";
  });

  useEffect(() => {
    const copy = translations[language].meta;
    localStorage.setItem("appLang", language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    document.title = copy.title;
    setMetaContent('meta[name="description"]', copy.description);
    setMetaContent('meta[name="keywords"]', copy.keywords);
    setMetaContent('meta[property="og:title"]', copy.title);
    setMetaContent('meta[property="og:description"]', copy.description);
    setMetaContent('meta[property="og:locale"]', copy.locale);
    setMetaContent('meta[name="twitter:title"]', copy.title);
    setMetaContent('meta[name="twitter:description"]', copy.description);
  }, [language]);

  const setLanguage = (nextLanguage) => {
    if (!locales.includes(nextLanguage) || nextLanguage === language) return;
    setLanguageState(nextLanguage);
  };

  const t = (keyString) => {
    const keys = keyString.split(".");
    let result = translations[language];
    for (const key of keys) {
      if (result && Object.prototype.hasOwnProperty.call(result, key)) {
        result = result[key];
      } else {
        return keyString;
      }
    }
    return result;
  };

  const isRtl = language === "ar";

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRtl }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
