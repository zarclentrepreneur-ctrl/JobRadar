/** @type {Array<[string, string, string, string, string, string, number, number, string, string, string]>} */
const profiles = [
  ['Product Designer', 'Studio Nébula', 'Abidjan', 'CDI', 'Hybride', 'Design', 48, 58, 'N', 'violet', 'il y a 2 h'],
  ['Développeur Front-end React', 'Atlas Tech', 'Bouaké', 'CDI', 'Télétravail', 'Tech', 50, 65, 'A', 'blue', 'il y a 5 h'],
  ['Chargé de marketing digital', 'Maison Élan', 'San Pedro', 'CDD', 'Sur site', 'Marketing', 32, 40, 'E', 'peach', 'hier'],
  ['Data Analyst', 'Data Verve', 'Abidjan', 'Stage', 'Hybride', 'Data', 15, 20, 'V', 'mint', 'hier'],
  ['UX Researcher', 'Atelier Sillage', 'Yamoussoukro', 'Freelance', 'Télétravail', 'Design', 48, 62, 'S', 'violet', 'il y a 2 j'],
  ['Business Developer', 'Cap Horizon', 'Korhogo', 'CDI', 'Hybride', 'Commerce', 38, 52, 'H', 'blue', 'il y a 2 j'],
  ['Technicien support informatique', 'Orbite Services', 'Bouaké', 'CDD', 'Sur site', 'Tech', 28, 35, 'O', 'blue', 'il y a 3 j'],
  ['Technicien de maintenance', 'Atelier Volt', 'Yamoussoukro', 'Intérim', 'Sur site', 'Industrie', 29, 36, 'V', 'mint', 'il y a 3 j']
];

export const jobs = profiles.map(([title, company, city, contract, mode, field, min, max, letter, color, age], id) => ({
  id: id + 1, title, company, city, contract, mode, field, min: min * 10000, max: max * 10000, letter, color, age,
  experience: ['2 ans', '3 ans', '2 ans', 'Débutant accepté', '3 ans', '2 ans', '1 an', '2 ans'][id],
  skills: [['Figma','Prototypage'],['React','Accessibilité'],['SEO','Analyse de campagnes'],['SQL','Tableaux de bord'],['Entretiens utilisateurs','Tests utilisateurs'],['Prospection','Négociation'],['Support informatique','Réseau'],['Maintenance préventive','Diagnostic']][id],
  mission: [
    'Concevoir des parcours accessibles, du premier prototype au design system.',
    'Développer des interfaces React accessibles et maintenir une bibliothèque de composants.',
    'Piloter les campagnes d’acquisition et analyser leurs performances.',
    'Construire des tableaux de bord et fiabiliser les indicateurs métier.',
    'Mener des entretiens et des tests utilisateurs pour guider la feuille de route.',
    'Identifier de nouveaux prospects et accompagner les clients de la découverte à la signature.',
    'Diagnostiquer les incidents informatiques et accompagner les utilisateurs dans leur résolution.',
    'Assurer la maintenance préventive et corrective des équipements d’un atelier.'
  ][id]
}));

export const fields = ['Tech', 'Design', 'Marketing', 'Data', 'Commerce', 'Industrie'];
export const contracts = ['CDI', 'CDD', 'Stage', 'Intérim', 'Freelance'];
export const modes = ['Hybride', 'Télétravail', 'Sur site'];
