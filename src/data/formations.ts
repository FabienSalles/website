// Types
export interface Recommendation {
  name: string;
  recommendation: string;
  note: number; // 1 à 5
}

export interface FormationSession {
  name: string;
  number: number;
  date: string; // format "yyyy-mm"
  recommendations?: Recommendation[];
}

// Données des formations
export const formationSessions: FormationSession[] = [
  {
    date: '2026-12',
    name: 'git',
    number: 8,
    recommendations: [
      {
        name: 'Participant',
        note: 5,
        recommendation: "Les exercices sont parfaitement construits, préparés et adaptés"
      },
      {
        name: 'Yves Dubois-Pèlerin',
        note: 5,
        recommendation: "J'ai apprécié le fait que Fabien creuse vraiment les sujets, en l'occurrence la richesse et les pièges des commandes Git. Les exercices sont très bien conçus, réalisés et présentés. Fabien est nuancé dans ses opinions qui sont nourries par une solide expérience."
      },
      {
        name: 'Nicolas Wallart',
        note: 5,
        recommendation: "Formation super intéressante et avec un côté pratique encourageant pour lâcher les interfaces graphiques.\nJ'ai bien apprécié ces 2 jours. Les exercices expliquent bien le fonctionnement dans des scénarios facilement transposable dans le travail quotidien."
      }
    ]
  },
  {
    date: '2026-12',
    name: 'git',
    number: 8,
    recommendations: [
      {
        name: 'Participant',
        note: 5,
        recommendation: "Très bon équilibre entre la théorie et la pratique. Merci pour la formation"
      },
      {
        name: 'Miguel I.',
        note: 5,
        recommendation: "Fabien maîtrise parfaitement son sujet et jouit d'une grande expérience. Il est pédagogue et disponible. Les exercices sont très bien structurés. Le contenu du cours est destiné à un public averti"
      },
      {
        name: 'Kevin Notari',
        note: 5,
        recommendation: "Un intervenant vraiment au top : à l'écoute, disponible et compétent. Merci !\nUne formation bien structurée et simple à suivre : les commandes prêtes à l'emploi pour mettre en place chaque exercice font gagner un temps précieux"
      }
    ]
  },
  {
    date: '2026-12',
    name: 'phpunit',
    number: 3,
    recommendations: [
      {
        name: 'Participant',
        note: 5,
        recommendation: "Notre formateur Fabien est très compétent et passionné par les sujets présentés."
      }
    ]
  },
  {
    date: '2026-10',
    name: 'git',
    number: 10,
    recommendations: [
      {
        name: 'Xavier Ferrer',
        note: 5,
        recommendation: "J'avais un peu peur de traîner trop sur les bases de git\nMais la deuxième journée répond pile a mon attente (reviewer, corriger les bêtises, y compris les miennes)"
      },
      {
        name: 'Vincent A.',
        note: 5,
        recommendation: "Pédagogue, motivé, et très disponible"
      }
    ]
  },
  {
    date: '2026-08',
    name: 'git',
    number: 5,
    recommendations: [
      {
        name: 'Michael P.',
        note: 5,
        recommendation: "Très bonne formation, avec un formateur également très compétent et pédagogue. Le contenu est intéressant et bien présenté."
      },
      {
        name: 'Participant',
        note: 5,
        recommendation: "Le formateur maîtrise très bien son sujet et sait le rendre accessible. Ses explications sont claires, il prend le temps de répondre aux questions et son approche pédagogique rend la formation vivante et intéressante !"
      },
      {
        name: 'Franck Boivin',
        note: 5,
        recommendation: "Présentation complète qui doit répondre a ce que l on peut rencontrer dans notre domaine."
      }
    ]
  },
  {
    date: '2026-05',
    name: 'phpunit',
    number: 5,
    recommendations: [
      {
        name: 'Enzo B.',
        note: 4.5,
        recommendation: "Contenu et explications claires, avec un formateur à l'écoute !"
      },
      {
        name: 'Participant',
        note: 4.5,
        recommendation: "J'ai apprécié l'apprentissage de nouvelles connaissances et l'approche par des exemples concrets."
      },
      {
        name: 'Bouchnak Samy',
        note: 5,
        recommendation: "Le formateur est à l'écoute et sait s'adapter à mes besoins."
      },
      {
        name: 'Benjamin Renard',
        note: 5,
        recommendation: "J'ai apprécié voir des cas de tests sur des projets concrets."
      },
      {
        name: 'Participant',
        note: 5,
        recommendation: "Formateur clair et à l'écoute !"
      },
      {
        name: 'Participant',
        note: 4.5,
        recommendation: "J'ai apprécié que le formateur maîtrise son sujet. La découpe théorie/exos."
      }
    ]
  },
  {
    date: '2026-04',
    name: 'ddd',
    number: 28,
    recommendations: [
      {
        name: 'Participant',
        note: 5,
        recommendation: "Un bon passage sur les points chauds du dev produit en entreprise. On voit un peu plus comment communiquer avec nos PO ainsi que de préparer la logique du produit avec la technique."
      },
      {
        name: 'Participant',
        note: 5,
        recommendation: "Le formateur connaît très bien son sujet et le support de cours est complet et de qualité."
      },
      {
        name: 'Participant',
        note: 5,
        recommendation: "Sympa, sûrement une des formations les plus utiles que j'ai suivies."
      }
    ]
  },
  {
    date: '2026-04',
    name: 'git',
    number: 10,
  },
  {
    date: '2026-03',
    name: 'phpunit',
    number: 13,
  },
  {
    date: '2026-02',
    name: 'ddd',
    number: 22,
  },
  {
    date: '2025-12',
    name: 'phpunit',
    number: 4,
    recommendations: [
      {
        name: 'Igor G.',
        note: 4.9,
        recommendation: "Bonne pédagogie de Fabien. Beaucoup d’informations importantes distillées au cours de la formation pour agrémenter le support de cours et qui permettent de réfléchir sur l’importance des tests pour clarifier le code et permettre d’améliorer la compréhension du code pour des personnes arrivant sur un projet."
      }
    ]
  },
  {
    date: '2025-11',
    name: 'git',
    number: 4,
  },
  {
    date: '2025-04',
    name: 'git',
    number: 5,
    recommendations: [
      {
        name: 'Gilles S.',
        note: 4.7,
        recommendation: "Le formateur connait bien son sujet. Globalement bonne pédagogie, attentif à chaque stagiaire."
      }
    ]
  },
  {
    date: '2024-12',
    name: 'phpunit',
    number: 3
  },
  {
    date: '2024-09',
    name: 'git',
    number: 6,
    recommendations: [
      {
        name: 'Audrey N.',
        note:  4.7,
        recommendation: "Formation répondant parfaitement à mes objectifs : beaucoup de notions vues, explications et réponses aux questions très claires, beaucoup de pratique afin de se sentir à l'aise pour utiliser les commandes GIT."
      }
    ]
  },
  {
    date: '2024-06',
    name: 'git',
    number: 11,
    recommendations: [
      {
        name: 'Sarah Z.',
        note: 5,
        recommendation: "Contenu très complet et intervenant pédagogue et patient"
      }
    ]
  },
  {
    date: '2024-03',
    name: 'git',
    number: 4,
    recommendations: [
      {
        name: 'Victor B.',
        note: 4.9,
        recommendation: 'formateur pédagogue, étant en nombre restreint, il a pu nous expliquer en longueur les détails sur lesquels nous avions des soucis.'
      },
      {
        name: 'Yann M.',
        note: 4.9,
        recommendation: "Intéressant car on a testé de vrais cas et on a comparé avec notre situation professionnelle réelle++ : Souplesse du formateur sur l’adaptation du cours"
      },
      {
        name: 'Fredy R.',
        note: 4.6,
        recommendation: "Stage très vivant et formateur, le formateur a su s’adapter aux besoins de chacun !"
      },
      {
        name: 'Alexandre T.',
        note: 4.7,
        recommendation: "Très bien, le formateur s’adapte aux besoins spécifiques des participants. On a pu faire des exercices sur notre environnement de travail (Eclipse)"
      }
    ]
  },
  {
    date: "2020-01",
    name: 'git',
    number: 10
  },
  {
    date: "2019-12",
    name: 'phpunit',
    number: 5,
  },
  {
    date: '2019-09',
    name: 'phpunit',
    number: 6,
  },
  {
    date: '2019-01',
    name: 'symfony',
    number: 8,
  },
  {
    date: '2018-05',
    name: 'symfony',
    number: 14,
  },
  {
    date: '2017-12',
    name: 'phpunit',
    number: 3,
    recommendations: [
      {
        name: 'Rodolphe S.',
        note: 4,
        recommendation: "Animateur très compétent et sympathique"
      }
    ]
  },
  {
    date: '2017-12',
    name: 'phpunit',
    number: 2,
    recommendations: [
      {
        name: 'Jessica A',
        note: 4.6,
        recommendation: "Fabien SALLES connait très bien son sujet et est très à l'écoute."
      },
      {
        name: 'Paul Jean P.',
        note: 4.6,
        recommendation: 'Flexible sur le contenu'
      }
    ]
  },
  {
    date: '2017-06',
    name: 'phpunit',
    number: 3
  },
  {
    date: '2017-02',
    name: 'symfony',
    number: 7,
    recommendations: [
      {
        name: "Kevin G.",
        note: 4.7,
        recommendation: "RAS, très disponible et pédagogue",
      },
      {
        name: 'François D.',
        note: 4.9,
        recommendation: "Formation très enrichissante. Réponse précises et complètes aux questions"
      },
      {
        name: 'Alexandre S.',
        note: 4.7,
        recommendation: "Dynamique, sympa et professionnel"
      }
    ]
  },
  {
    date: '2016-12',
    name: 'symfony',
    number:  6,
    recommendations: [
      {
        name: "Thierry S.",
        note: 5,
        recommendation: "Formation claire et utile",
      },
      {
        name: 'Benjamin B.',
        note: 5,
        recommendation: "Formateur bon pédagogue, à l'écoute et pertinent dans ses réponses"
      }
    ]
  },
  {
    date: '2016-11',
    name: 'symfony',
    number:  4
  },
  {
    date: '2016-07',
    name: 'sql',
    number: 10,
  }
];

// Fonctions utilitaires

/**
 * Récupère toutes les sessions triées par date décroissante
 */
export function getAllSessions(): FormationSession[] {
  return [...formationSessions].sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Récupère les sessions par nom de formation
 */
export function getSessionsByFormation(formationName: string): FormationSession[] {
  return formationSessions
    .filter(s => s.name.toLowerCase().includes(formationName.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Récupère toutes les recommandations de toutes les formations
 */
export function getAllRecommendations(): (Recommendation & { formationName: string; date: string })[] {
  return formationSessions
    .flatMap(session =>
      (session.recommendations || []).map(reco => ({
        ...reco,
        formationName: session.name,
        date: session.date
      }))
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Récupère les recommandations pour une formation spécifique
 */
export function getRecommendationsByFormation(formationName: string): (Recommendation & { date: string })[] {
  return formationSessions
    .filter(s => s.name.toLowerCase().includes(formationName.toLowerCase()))
    .flatMap(session =>
      (session.recommendations || []).map(reco => ({
        ...reco,
        date: session.date
      }))
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Récupère les recommandations pour une page de formation dédiée.
 * Tri : noms identifiés en premier (alpha asc), "Participant" en dernier,
 * puis par date desc à nom égal.
 */
export function getRecommendationsForFormationPage(formationName: string): (Recommendation & { date: string })[] {
  return getRecommendationsByFormation(formationName).sort((a, b) => {
    const aIsAnon = a.name === 'Participant';
    const bIsAnon = b.name === 'Participant';
    if (aIsAnon && !bIsAnon) return 1;
    if (!aIsAnon && bIsAnon) return -1;
    const nameCompare = a.name.localeCompare(b.name, 'fr');
    if (nameCompare !== 0) return nameCompare;
    return b.date.localeCompare(a.date);
  });
}

/**
 * Calcule les statistiques globales
 */
export function getStats(): { sessions: number; participants: number; recommendations: number } {
  return {
    sessions: formationSessions.length,
    participants: formationSessions.reduce((sum, s) => sum + s.number, 0),
    recommendations: formationSessions.reduce((sum, s) => sum + (s.recommendations?.length || 0), 0)
  };
}

/**
 * Formate une date yyyy-mm en "Mois Année"
 */
export function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split('-');
  const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  return `${months[parseInt(month) - 1]} ${year}`;
}
