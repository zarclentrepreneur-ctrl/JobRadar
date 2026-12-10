import { jobs, fields, contracts, modes } from './data.mjs';

const paths = {
  search: "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />",
  pin: "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /><circle cx=\"12\" cy=\"10\" r=\"3\" />",
  arrow: "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />",
  back: "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />",
  heart: "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />",
  brief: "<path d=\"M12 12h.01\" /><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" /><path d=\"M22 13a18.15 18.15 0 0 1-20 0\" /><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />",
  sparkle: "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" />",
  grid: "<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />",
  menu: "<path d=\"M4 5h16\" /><path d=\"M4 12h16\" /><path d=\"M4 19h16\" />",
  check: "<path d=\"M20 6 9 17l-5-5\" />",
  shield: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />",
  file: "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />",
  bell: "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
  mic: "<path d=\"M12 19v3\" /><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />",
  card: "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\" /><line x1=\"2\" x2=\"22\" y1=\"10\" y2=\"10\" /><path d=\"M6 14h2\" />",
  settings: "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
  filter: "<path d=\"M2 5h20\" /><path d=\"M6 12h12\" /><path d=\"M9 19h6\" />",

  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 7-7"/><circle cx="12" cy="12" r="1"/>',
};
const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const normalized = (value = '') => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
const amount = new Intl.NumberFormat('fr-CI');
const money = j => j.max == null ? 'Salaire non communiqué' : `${amount.format(j.min)} – ${amount.format(j.max)} FCFA / mois`;
const jobLink = j => `#offre/${j.id}`;
const wordCount = (n, singular, plural = singular + 's') => `${n} ${n === 1 ? singular : plural}`;
const logo = `<a class="brand" href="#offres" aria-label="JobRadar, accueil"><span class="brand-mark">${icon('radar')}</span>Job<span>Radar</span></a>`;
const narrowOffers = '(max-width: 759px)';
const workspaceNav = [
  ['espace','Tableau de bord','grid'], ['offres','Offres d’emploi','search'],
  ['accueil','Assistant IA','sparkle'], ['cv','Mon CV','file'], ['candidatures','Mes candidatures','brief'],
  ['favoris','Favoris','heart'], ['alertes','Alertes emploi','bell'], ['entretiens','Préparation aux entretiens','mic'],
  ['abonnement','Abonnement','card'], ['profil','Paramètres','settings']
];
const mobileNav = [['espace','Accueil','grid'],['offres','Emplois','search'],['accueil','Assistant IA','sparkle'],['candidatures','Candidatures','brief'],['profil','Profil','settings']];
const stages = ['À postuler', 'Envoyée', 'Entretien', 'Terminée'];
const tasks = { cv: 'Adapter le CV', letter: 'Rédiger la lettre', followup: 'Noter la date de relance' };
const profileFields = [['role','Métier'], ['city','Ville'], ['mode','Mode de travail'], ['contract','Contrat']];
const discoveryQuestions = [
  { key: 'role', label: 'Quel métier ou secteur recherchez-vous ?', choices: ['Design', 'Tech', 'Data', 'Marketing', 'Sans préférence'] },
  { key: 'city', label: 'Dans quelle ville souhaitez-vous travailler ?', choices: ['Abidjan', 'Bouaké', 'San Pedro', 'Yamoussoukro', 'Korhogo', 'Partout'] },
  { key: 'mode', label: 'Quel mode de travail vous convient ?', choices: [...modes, 'Tous les modes'] },
  { key: 'contract', label: 'Quel type de contrat recherchez-vous ?', choices: [...contracts, 'Tous les contrats'] }
];
const openAnswers = new Set(['sans preference', 'partout', 'tous les modes', 'tous les contrats']);
const relatedTerms = {
  Tech: 'informatique logiciel développeur développement programmation software',
  Design: 'ux ui designer conception recherche utilisateur',
  Data: 'données analyste analytics analyse',
  Commerce: 'vente commercial prospection sales',
  Marketing: 'communication acquisition publicité digital'
};

function recommend(answers, includeUnmatched = false) {
  const hasPreference = key => answers[key] && !openAnswers.has(normalized(answers[key]));
  return jobs.map(job => {
    const tokens = normalized(answers.role).match(/[a-z0-9+#]+/g) || [];
    const roleText = normalized([job.title, job.field, job.mission, relatedTerms[job.field]].join(' '));
    const role = !hasPreference('role') || (tokens.length > 0 && tokens.every(token => roleText.split(/[^a-z0-9+#]+/).some(term => term === token || (token.length >= 4 && term.startsWith(token)))));
    const checks = [
      ['role', role, `Métier ou secteur proche de « ${answers.role} »`],
      ['city', normalized(job.city) === normalized(answers.city), `Lieu souhaité · ${job.city}`],
      ['mode', normalized(job.mode) === normalized(answers.mode), `Organisation souhaitée · ${job.mode}`],
      ['contract', normalized(job.contract) === normalized(answers.contract), `Contrat souhaité · ${job.contract}`]
    ].filter(([key]) => hasPreference(key));
    return {
      job, role, score: checks.filter(([, matches]) => matches).length,
      reasons: checks.filter(([, matches]) => matches).map(([, , reason]) => reason),
      differences: checks.filter(([, matches]) => !matches).map(([key]) => ({role: job.field, city: job.city, mode: job.mode, contract: job.contract})[key]),
      exact: checks.every(([, matches]) => matches)
    };
  }).filter(result => includeUnmatched || result.role && (hasPreference('role') || result.score > 0 || discoveryQuestions.every(({key}) => !hasPreference(key))))
    .sort((a,b) => Number(b.exact) - Number(a.exact) || b.score - a.score);
}
const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('jobradar:' + key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem('jobradar:' + key, JSON.stringify(value)); } catch {}
};
const titleBlock = (tag, title, text) => `<header class="page-intro"><div class="eyebrow">${tag}</div><h1 id="page-title" tabindex="-1">${esc(title)}</h1><p>${esc(text)}</p></header>`;
const blank = (symbol, title, message, link = '', label = '') => `<div class="empty"><span class="tile mint">${icon(symbol)}</span><h2>${title}</h2><p>${message}</p>${link ? `<a class="btn primary" href="${link}">${label} ${icon('arrow')}</a>` : ''}</div>`;

export function mount(root) {
  if (!root) return;
  let favorites = new Set(load('favoris', []));
  let applications = new Set(load('candidatures', []));
  let plan = load('abonnement', 'Essentiel');
  let draft = { type: 'Lettre', role: '', skills: '', result: '' };
  let adminFilter = '';
  let collapsed = load('navigation-reduite', false);
  let previousScroll = null;
  let lastOfferTab = null;
  let offerSection = 'mission';
  let offerListScroll = 0;
  let cv = load('cv-candidat', { role: '', skills: '', result: '' });
  let chatHistory = load('historique-assistant', []);
  let interviewAnswer = load('entretien-reponse', '');
  const generatedChats = new Map(load('questions-ia-locale', []));
  let pendingQuestion = null;
  let generationError = null;
  let modelProgress = '';

  function localAssistant(job) {
    const key = job?.id ?? 'general';
    const turns = generatedChats.get(key) ?? [];
    const busy = pendingQuestion?.key === key;
    const error = generationError?.key === key ? generationError.message : '';
    return `<section class="panel career-chat" aria-label="Chat IA JobRadar">
      <div class="career-chat-heading"><span class="tile mint">${icon('sparkle')}</span><div><h2>${job ? 'Interroger l’IA sur cette offre' : 'Poser une question à JobRadar'}</h2>
      <p>Gemini Nano · traitement sur votre appareil · Chrome ordinateur</p></div></div>
      ${turns.length || busy ? `<div class="career-chat-turns" aria-live="polite">${turns.map(({ question, answer }) =>
        `<p class="user-message">${esc(question)}</p><p class="career-answer">${esc(answer)}</p>`).join('')}
        ${busy ? `<p class="user-message">${esc(pendingQuestion.question)}</p><p role="status" data-model-progress>${esc(modelProgress || 'Préparation de la réponse…')}</p>` : ''}</div>` : ''}
      ${error ? `<p class="model-error" role="alert">${esc(error)}</p>` : ''}
      <form data-form="generate" data-job-id="${job?.id ?? ''}" class="career-composer">
        <label class="field">Votre question<textarea name="question" rows="2" maxlength="1000" required placeholder="${job ? 'Que devrais-je préparer avant l’entretien ?' : 'Quelles offres de la démo correspondent à mon profil ?'}">${esc(error ? generationError.question : '')}</textarea></label>
        <button class="btn primary" type="submit"${pendingQuestion ? ' disabled' : ''}>Envoyer ${icon('arrow')}</button>
      </form>
      <p class="career-chat-note">Chrome peut télécharger le modèle au premier envoi. Les offres disponibles dans JobRadar sont fictives.</p>
    </section>`;
  }

  async function generateAnswer(question, job) {
    if (!question || pendingQuestion) return;
    const key = job?.id ?? 'general';
    const origin = location.hash;
    pendingQuestion = { key, question };
    generationError = null;
    modelProgress = '';
    render();
    let session;
    try {
      const model = globalThis.LanguageModel;
      const options = { expectedInputs: [{ type: 'text', languages: ['fr'] }],
        expectedOutputs: [{ type: 'text', languages: ['fr'] }] };
      if (!model || await model.availability(options) === 'unavailable') {
        generationError = { key, question, message: 'Le modèle local est indisponible sur cet appareil. Ouvrez JobRadar dans une version récente de Chrome sur un ordinateur compatible. La recherche guidée reste accessible.' };
        return;
      }
      session = await model.create({
        ...options,
        initialPrompts: [{ role: 'system', content: 'Tu es l’assistant emploi de JobRadar. Réponds en français, clairement et brièvement. Le catalogue et les entreprises de JobRadar sont fictifs. Pour les faits sur une offre, utilise uniquement les données fournies et signale tout détail inconnu. Tu peux donner des conseils généraux en les distinguant des faits. Ne prétends jamais avoir envoyé une candidature ou recherché sur Internet.' }],
        monitor(monitor) {
          monitor.addEventListener('downloadprogress', event => {
            modelProgress = `Téléchargement du modèle · ${Math.round(event.loaded * 100)} %`;
            const status = root.querySelector('[data-model-progress]');
            if (status) status.textContent = modelProgress;
          });
        }
      });
      const summarize = ({ title, company, city, contract, mode, mission, min, max, skills }) =>
        ({ title, company, city, contract, mode, mission, min, max, skills });
      const turns = generatedChats.get(key) ?? [];
      const context = {
        offreOuverte: job ? summarize(job) : null,
        catalogueFictif: jobs.map(summarize),
        preferences: discovery,
        competences: cv.skills,
        derniersEchanges: turns.slice(-2),
        question
      };
      const answer = (await session.prompt(JSON.stringify(context))).trim();
      if (!answer) throw new Error('Réponse vide');
      generatedChats.set(key, [...turns.slice(-7), { question, answer }]);
      save('questions-ia-locale', [...generatedChats]);
    } catch {
      generationError = { key, question, message: 'La génération est indisponible pour le moment. Réessayez après le téléchargement du modèle ou utilisez la recherche guidée.' };
    } finally {
      session?.destroy();
      pendingQuestion = null;
      if (location.hash === origin) render();
      else root.querySelectorAll('[data-form=generate] button').forEach(button => { button.disabled = false; });
    }
  }
  const progress = () => profileFields.filter(([key]) => discovery[key]).length * 25;
  const profileProgress = () => `<section class="panel prose"><h2>Mon profil de recherche</h2>
    <progress max="100" value="${progress()}" aria-label="Progression du profil"></progress>
    <p>${progress()} % renseigné</p><a class="text-link" href="#profil">Modifier mon profil</a></section>`;
  function matching(job) {
    const supplied = cv.skills.split(/[,;\n]/).map(normalized).filter(Boolean);
    const matched = job.skills.filter(skill => supplied.includes(normalized(skill)));
    return { matched, missing: job.skills.filter(skill => !matched.includes(skill)),
      score: supplied.length ? Math.round(100 * matched.length / job.skills.length) : null };
  }
  function matchBadge(job) {
    const { score } = matching(job);
    return `<div class="match-badge"><span class="match-ring" style="--score:${score ?? 0}%">${score === null ? '—' : score + '%'}</span><span>Matching simulé</span></div>`;
  }
  let detailBack = '#offres';
  let route = '';
  let flash = '';
  let discovery = load('profil-recherche', {});
  let records = load('plans-candidature', {});
  let alerts = load('alertes-emploi', []);
  let savedFilters = load('filtres-enregistres', []);
  let offerChatId = jobs[0]?.id ?? null;
  const offerConversations = new Map(load('conversations-offres', []));
  let profileOpen = false;
  let assistantMode = '';
  let strategyGoal = '';
  let assistantRequest = '';
  let assistantPrompt = '';
  let assistantDraftQuery = '';
  const isProfileComplete = () => profileFields.every(([key]) => discovery[key]);
  const record = id => records[id] ?? { stage: 'À postuler', date: '', done: [] };
  function updateRecord(id, changes) {
    records = { ...records, [id]: { ...record(id), ...changes } };
    save('plans-candidature', records);
  }
  const localDate = date => {
    if (!date) return '';
    return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'));
  };

  const card = j => `<article class="job-card" data-job="${j.id}">
    <div class="card-top"><span class="tile ${j.color}">${j.letter}</span>
    <button class="icon-btn save-job" type="button" data-favorite="${j.id}" aria-label="Favori · ${j.title}" aria-pressed="${favorites.has(j.id)}">${icon('heart')}</button></div>
    <h3><a href="${jobLink(j)}">${j.title}</a></h3><p class="company">${j.company}</p>
    <div class="job-location">${icon('pin')} ${j.city} <span>·</span> ${j.mode}</div>
    <div class="card-bottom"><span class="salary">${money(j)}</span><span class="age">Publié ${j.age}</span></div>
    <div class="tags"><span>${j.contract}</span><span>${j.experience}</span></div><div class="card-bottom">${matchBadge(j)}<a class="text-link" href="${jobLink(j)}">Consulter</a></div>
  </article>`;

  const search = (query = '', city = '') => `<form class="search-box" data-form="search" aria-label="Recherche d’offres">
    <label>${icon('search')}<input name="q" value="${esc(query)}" placeholder="Métier, mot-clé ou entreprise" aria-label="Métier, mot-clé ou entreprise"></label>
    <label>${icon('pin')}<input name="city" value="${esc(city)}" placeholder="Ville ou lieu" aria-label="Ville ou lieu"></label>
    <button class="btn primary" type="submit">Rechercher ${icon('arrow')}</button>
  </form>`;

  function discoveryPanel() {
    const step = Object.keys(discovery).length;
    const question = discoveryQuestions[step];
    const transcript = discoveryQuestions.slice(0, step).map(({key, label}) =>
      `<div class="chat-turn"><span>${label}</span><strong>${esc(discovery[key])}</strong></div>`).join('');
    return `<div class="discovery-body"><div class="conversation-context"><strong>Recherche d’emploi</strong><span class="chat-step">${question ? `${step + 1} / ${discoveryQuestions.length}` : 'Profil prêt'}</span></div>
      ${transcript ? `<details class="chat-history" open><summary>Mes réponses (${step})</summary>${transcript}</details>` : ''}
      ${profileOpen ? profileEditor() : ''}
      ${step ? recommendations() : ''}
      ${question ? `<div class="chat-message"><h3 id="discovery-question" tabindex="-1">${question.label}</h3><p>${step ? 'Répondez si vous souhaitez affiner les offres ci-dessus.' : 'Indiquez votre métier pour que je vous propose des offres ici.'}</p></div>
      <div class="chat-choices">${question.choices.map(value => `<button type="button" data-discovery-answer="${esc(value)}">${esc(value)}</button>`).join('')}</div>
      ${step < 2 ? composer('discovery', step === 0 ? 'Ex. Développeur React' : 'Ex. Yamoussoukro', 'Votre réponse', 100) : ''}
      ${step ? '<button class="chat-reset" type="button" data-discovery-back>Question précédente</button>' : ''}` :
      `<button id="discovery-question" class="chat-reset" type="button" data-discovery-reset>Recommencer la recherche</button>`}
      </div>`;
  }

  const assistantChoices = [
    ['search', 'search', 'Trouver des offres', 'Affiner mes critères et voir les postes adaptés'],
    ['strategy', 'radar', 'Construire ma stratégie', 'Choisir mes priorités et obtenir un plan d’action'],
    ['apply', 'brief', 'Préparer une candidature', 'Travailler mon CV, ma lettre ou une offre précise']
  ];
  const strategyGoals = [
    ['target', 'Clarifier le poste à viser'],
    ['pace', 'Structurer ma recherche'],
    ['interview', 'Préparer un entretien']
  ];

  function composer(kind, placeholder, label, limit = 300) {
    return `<form class="chat-form assistant-composer" data-form="${kind}"><input name="answer" placeholder="${placeholder}" aria-label="${label}" maxlength="${limit}" required><button class="btn primary" type="submit" aria-label="Envoyer">${icon('arrow')}</button></form>`;
  }

  function strategyPanel() {
    const goal = strategyGoals.find(([key]) => key === strategyGoal)?.[1];
    const target = discovery.role && !openAnswers.has(normalized(discovery.role)) ? esc(discovery.role) : 'le métier que vous ciblez';
    const city = discovery.city && !openAnswers.has(normalized(discovery.city)) ? ' à ' + esc(discovery.city) : '';
    const upcoming = jobs.find(job => applications.has(job.id) && record(job.id).stage === 'Entretien');
    const plans = {
      target: [
        `Relevez les compétences et tâches qui reviennent dans trois offres pour ${target}${city}.`,
        'Choisissez deux tâches que vous souhaitez faire régulièrement et associez chacune à une réalisation concrète.',
        'Testez votre cible avec une recherche guidée. Ajustez un seul critère si les résultats sont rares.'
      ],
      pace: [
        `En début de semaine, repérez trois offres pour ${target}${city} et enregistrez les plus pertinentes.`,
        'Préparez deux candidatures ciblées. Pour chacune, reliez une exigence de l’annonce à un résultat de votre parcours.',
        'En fin de semaine, vérifiez les réponses et fixez une date de relance pour les candidatures envoyées.'
      ],
      interview: [
        upcoming ? `Relisez l’offre ${upcoming.title} chez ${upcoming.company} et notez ses deux missions principales.` : 'Relisez la fiche du poste et notez les deux missions dont vous souhaitez parler.',
        'Préparez deux exemples en quatre temps : situation, objectif, action et résultat.',
        'Répétez une présentation de 60 secondes et préparez deux questions sur l’équipe et les priorités du poste.'
      ]
    };
    return `<div class="discovery-body"><div class="conversation-context"><strong>Stratégie de recherche</strong></div>
      ${goal ? `<div class="user-message">${goal}</div><div class="chat-message strategy-plan"><h2 tabindex="-1" data-conversation-focus>Votre plan en trois actions</h2><ol>${plans[strategyGoal].map(action => `<li>${action}</li>`).join('')}</ol></div>
      <div class="profile-actions">${strategyGoal === 'target' ? '<button type="button" class="btn primary" data-assistant-mode="search">Lancer une recherche guidée</button>' : '<a class="btn primary" href="#espace">Ouvrir mon suivi</a>'}<button type="button" class="btn outline" data-assistant-mode="strategy">Choisir un autre objectif</button></div>` :
      `<div class="chat-message"><h2 tabindex="-1" data-conversation-focus>Sur quoi voulez-vous avancer ?</h2><p>Choisissez un objectif pour obtenir trois actions concrètes.</p></div><div class="chat-choices">${strategyGoals.map(([key,label]) => `<button type="button" data-strategy-goal="${key}">${label}</button>`).join('')}</div>`}</div>`;
  }

  function applyPanel() {
    return `<div class="discovery-body"><div class="conversation-context"><strong>Préparation de candidature</strong></div><div class="chat-message"><h2 tabindex="-1" data-conversation-focus>Que souhaitez-vous préparer ?</h2><p>Choisissez un brouillon ou partez d’une offre pour préparer votre dossier.</p></div>
      <div class="profile-actions"><a class="btn primary" href="#assistant?type=CV">Préparer mon CV</a><a class="btn outline" href="#assistant?type=Lettre">Rédiger ma lettre</a><a class="btn outline" href="#offres">Choisir une offre</a></div></div>`;
  }

  function recommendations() {
    const matches = recommend(discovery);
    const exact = matches.filter(result => result.exact);
    const chosen = (exact.length ? exact : matches).slice(0, 3);
    return `<section class="chat-message chat-results" id="recommandations"><div class="chat-result-heading"><span class="tile mint">${icon('radar')}</span><div>
      <h2 tabindex="-1">${exact.length ? 'Vos offres recommandées' : chosen.length ? 'Offres proches de votre recherche' : 'Aucune offre correspondante'}</h2>
      <p>${exact.length ? `J’ai trouvé ${wordCount(exact.length, 'offre')} selon les critères indiqués.${exact.length > chosen.length ? ` Voici les ${chosen.length} premières.` : ''}` : chosen.length ? 'Voici les résultats les plus proches et les critères qui diffèrent.' : 'Je n’ai pas trouvé de poste dans ce catalogue fictif. Essayez un métier ou un secteur plus large.'}</p></div></div>
      ${chosen.length ? `<div class="job-grid">${chosen.map(result => `<div class="recommendation">${card(result.job)}<div class="recommendation-note"><strong>Pourquoi cette offre ?</strong>
      ${result.reasons.length ? `<ul>${result.reasons.map(reason => `<li>${icon('check')}${esc(reason)}</li>`).join('')}</ul>` : '<p>Offre disponible dans le catalogue de démonstration.</p>'}
      ${result.differences.length ? `<p class="gap-note"><strong>Critères différents</strong> · ${result.differences.join(' · ')}</p>` : ''}</div></div>`).join('')}</div>` : ''}
      ${isProfileComplete() ? profileSummary(true) : ''}${!chosen.length && !isProfileComplete() ? '<button type="button" class="chat-reset" data-discovery-reset>Essayer un autre métier</button>' : ''}</section>`;
  }

  function profileSummary(editable = false) {
    if (!Object.keys(discovery).length) return '<p>Vos critères s’afficheront au fil des réponses.</p>';
    return `<div class="profile-summary"><dl>${profileFields.map(([key,label]) => `<div><dt>${label}</dt><dd>${esc(discovery[key] || 'À préciser')}</dd></div>`).join('')}</dl>
      ${editable ? '<div class="profile-actions"><button class="btn outline" data-profile-edit>Modifier mes critères</button><a class="btn outline" href="#alertes">Créer une alerte</a></div>' : ''}</div>`;
  }

  function profileEditor() {
    const select = (key, options) => `<select name="${key}">${options.map(value => `<option${discovery[key] === value ? ' selected' : ''}>${value}</option>`).join('')}</select>`;
    return `<form class="panel profile-editor" data-form="profile"><h3 tabindex="-1">Modifier le profil de recherche</h3><div class="profile-form-fields">
      <label class="field">Métier ou secteur<input name="role" value="${esc(discovery.role)}" maxlength="100" required></label>
      <label class="field">Ville<input name="city" value="${esc(discovery.city)}" maxlength="100" required></label>
      <label class="field">Mode de travail${select('mode', [...modes, 'Tous les modes'])}</label>
      <label class="field">Contrat${select('contract', [...contracts, 'Tous les contrats'])}</label></div>
      <div class="profile-actions"><button class="btn primary" type="submit">Actualiser les offres</button><button class="btn outline" type="button" data-profile-close>Annuler</button></div></form>`;
  }

  const landing = () => workspace('accueil', `
    ${titleBlock('','Assistant IA','Posez une question libre ou avancez étape par étape dans votre recherche.')}
    <div class="assistant-workspace"><div class="assistant-chat-column">${localAssistant()}
    <nav class="assistant-resources panel" aria-label="Outils de candidature"><a href="#cv">${icon('file')} Mon CV</a><a href="#assistant?type=Lettre">${icon('brief')} Lettre de motivation</a><a href="#entretiens">${icon('mic')} Entretien</a></nav></div>
    <section class="guided-panel" aria-label="Recherche guidée"><h2 class="guided-title">Recherche guidée</h2>
    <section class="discovery conversation" aria-label="Conversation avec l’assistant JobRadar">
    ${assistantRequest ? `<div class="user-message initial-request">${esc(assistantRequest)}</div>` : ''}
    ${assistantMode === 'search' ? discoveryPanel() : assistantMode === 'strategy' ? strategyPanel() :
    assistantMode === 'apply' ? applyPanel() : `<div class="discovery-body"><p class="conversation-welcome" tabindex="-1" data-conversation-focus>${assistantPrompt || 'Bonjour ! Parlez-moi de votre recherche ou choisissez par quoi commencer.'}</p>
    ${composer('assistant-start', 'Ex. Je cherche un poste de développeur React', 'Votre message')}
    <div class="assistant-options">${assistantChoices.map(([mode,symbol,label,caption]) => `<button type="button" data-assistant-mode="${mode}"><span class="tile mint">${icon(symbol)}</span><strong>${label}</strong><small>${caption}</small></button>`).join('')}</div></div>`}
    ${assistantMode ? '<div class="conversation-footer"><button type="button" class="chat-reset" data-assistant-home>Changer d’objectif</button></div>' : ''}
    </section>${chatHistory.length ? `<details class="panel prose assistant-history"><summary>Historique de la recherche guidée</summary><ul>${chatHistory.map(entry => `<li>${esc(entry)}</li>`).join('')}</ul></details>` : ''}<div class="assistant-meta"><span>Recherche guidée par critères</span><a href="#offres">Explorer les offres ${icon('arrow')}</a></div>
    </section></div>`);

  function results(params) {
    const query = params.get('q') || '';
    const city = params.get('city') || '';
    const submitted = jobs.filter(job => applications.has(job.id) && record(job.id).stage !== 'À postuler');
    const tabs = [['all','Toutes les offres', jobs.length], ['recommended','Recommandées', null], ['saved','Favoris',favorites.size], ['tracked','Suivies',applications.size], ['submitted','Envoyées',submitted.length]];
    const category = tabs.some(([key]) => key === params.get('view')) ? params.get('view') : 'all';
    const tabIndex = tabs.findIndex(([key]) => key === category);
    const previousTabIndex = lastOfferTab ?? tabIndex;
    lastOfferTab = tabIndex;
    const comparisons = new Map(recommend(discovery, true).map(result => [result.job.id, result]));
    const matches = new Set(recommend(discovery).map(result => result.job.id));
    const source = ({ all: jobs, recommended: isProfileComplete() ? [...comparisons.values()].filter(result => matches.has(result.job.id)).map(result => result.job) : [],
      saved: jobs.filter(job => favorites.has(job.id)), tracked: jobs.filter(job => applications.has(job.id)), submitted })[category];
    const visible = source.filter(j => normalized([j.title,j.company,j.field,j.mission].join(' ')).includes(normalized(query)) &&
      normalized(j.city).includes(normalized(city)) &&
      ['contract','mode','field'].every(key => !params.get(key) || params.get(key) === j[key]));
    if (params.get('sort') === 'salary') visible.sort((a,b) => b.max - a.max);
    const selected = visible.find(job => String(job.id) === params.get('pick')) ?? visible[0];
    const mobileDetail = params.get('fiche') === '1' && Boolean(selected);
    const listParams = new URLSearchParams(params);
    listParams.delete('fiche');
    const listHref = '#offres' + (listParams.size ? '?' + listParams : '');
    const tabHref = key => {
      const next = new URLSearchParams(listParams);
      next.delete('pick');
      if (key === 'all') next.delete('view');
      else next.set('view', key);
      return '#offres' + (next.size ? '?' + next : '');
    };
    const filterValues = ['q','city','contract','mode','field','sort'].map(key => [key, params.get(key)]).filter(([,value]) => value);
    const savedQuery = new URLSearchParams(filterValues).toString();
    const facet = (key, hint, options) => `<label class="field">${hint}<select name="${key}"><option value="">Tous</option>${options.map(x => `<option${params.get(key) === x ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
    const savedPanel = `<details class="saved-filter-panel panel prose"${savedFilters.length ? ' open' : ''}><summary>Filtres enregistrés</summary>
      ${savedFilters.length ? savedFilters.map((item,index) => `<div class="saved-filter-row"><a href="#offres?${esc(item.query)}">${esc(item.label)}</a><button type="button" data-remove-search="${index}" aria-label="Supprimer le filtre ${esc(item.label)}">×</button></div>`).join('') : '<p>Enregistrez une combinaison de filtres pour la retrouver ici.</p>'}
      </details>`;
    return `<section class="jobs-workbench offer-workspace${mobileDetail ? ' mobile-offer-open' : ''}">
      <header class="opportunity-heading offer-intro">
        <div><h1 id="page-title" tabindex="-1">Offres d’emploi</h1><p class="offer-land">${icon('pin')} Côte d’Ivoire</p></div>
        <a class="btn outline" href="#accueil">${icon('sparkle')} Assistant IA</a>
      </header>
      <div class="opportunities"><div class="offer-toolbar">
      <nav class="opportunity-nav" aria-label="Vues des offres" style="--selected-tab:${tabIndex};--previous-tab:${previousTabIndex}">${tabs.map(([key,label,count]) => `<a href="${esc(tabHref(key))}"${key === category ? ' aria-current="page"' : ''}>${label}${count === null ? '' : ` <span>${count}</span>`}</a>`).join('')}<i aria-hidden="true"></i></nav>
      ${category === 'recommended' && !isProfileComplete() ? '' : `<div class="opportunity-controls">${search(query, city)}
      <details class="filter-disclosure"><summary>${icon('filter')} Filtres</summary><form class="panel opportunity-filters" data-form="filters">
      ${facet('contract','Contrat',contracts)}${facet('mode','Organisation',modes)}${facet('field','Secteur',fields)}
      <button class="btn primary" type="submit">Appliquer</button><a class="text-link" href="${category === 'all' ? '#offres' : '#offres?view=' + category}">Réinitialiser</a></form></details>
      ${filterValues.length ? `<div class="applied-filters"><div class="tags">${filterValues.filter(([key]) => key !== 'sort').map(([,value]) => `<span>${esc(value)}</span>`).join('')}</div><button class="btn outline" type="button" data-save-search="${esc(savedQuery)}">Enregistrer ces filtres</button></div>` : ''}</div>`}</div>
      ${category === 'recommended' && !isProfileComplete() ? blank('radar','Définissez votre profil de recherche','Indiquez à l’assistant le poste et les conditions recherchées pour obtenir des recommandations.','#accueil?mode=search','Compléter mes critères') : `
      <div class="opportunity-grid"><section class="offer-feed" aria-label="Liste des offres"><div class="results-head"><h2>${wordCount(visible.length,'offre')}</h2><label>Trier par <select data-sort><option value="">${category === 'recommended' ? 'Pertinence' : 'Date de publication'}</option><option value="salary"${params.get('sort') === 'salary' ? ' selected' : ''}>Salaire décroissant</option></select></label></div>
      ${visible.length ? `<div class="opportunity-list">${visible.map(j => `<article class="opportunity-row" data-job="${j.id}"><button class="opportunity-pick" type="button" data-pick="${j.id}" aria-pressed="${j.id === selected.id}">
      <span class="tile ${j.color}">${j.letter}</span><span class="row-job"><strong>${j.title}</strong><small>${j.company} · ${j.city}</small><span class="row-tags"><span>${j.contract}</span><span>${j.mode}</span><span>${j.experience}</span></span><small class="row-pay">${money(j)} <span>· ${j.age}</span></small><span class="text-link">Consulter l’aperçu</span></span></button>
      <div class="row-actions">${matchBadge(j)}<button class="icon-btn save-job" type="button" data-favorite="${j.id}" aria-label="Favori · ${j.title}" aria-pressed="${favorites.has(j.id)}">${icon('heart')}</button></div></article>`).join('')}</div>` :
      category === 'saved' && !favorites.size ? blank('heart','Aucun favori','Enregistrez une offre avec le cœur.','#offres','Explorer les offres') :
      category === 'tracked' && !applications.size ? blank('brief','Aucune offre suivie','Ajoutez une offre à votre suivi depuis son aperçu.','#offres','Explorer les offres') :
      category === 'submitted' && !submitted.length ? blank('brief','Aucune candidature envoyée','Mettez à jour le statut de vos candidatures dans le tableau de suivi.','#espace','Ouvrir le suivi') :
      blank('search','Aucune offre trouvée','Essayez une autre ville ou élargissez vos filtres.',category === 'all' ? '#offres' : '#offres?view=' + category,'Réinitialiser la recherche')}</section>
      </div>`}</div><aside class="candidate-context" aria-label="Détail de l’offre et espace de recherche">
      ${mobileDetail ? `<a class="mobile-offer-back text-link" href="${esc(listHref)}" data-mobile-offer-back>${icon('back')} Retour aux résultats</a>` : ''}
      ${selected ? opportunityPreview(selected, comparisons.get(selected.id), mobileDetail) : ''}
      <div class="context-tools">${profileProgress()}${savedPanel}</div></aside></section>`;
  }

  function matchExplanation(job) {
    const { score, matched, missing } = matching(job);
    return `<section class="preview-fit"><h3>Compatibilité des compétences</h3>${matchBadge(job)}
      ${score === null ? '<p>Ajoutez vos compétences dans Mon CV pour calculer un score de démonstration.</p>' :
        `<p><strong>Correspondances</strong> · ${matched.map(esc).join(', ') || 'Aucune'}</p>`}
      <p><strong>Compétences à documenter</strong> · ${missing.map(esc).join(', ') || 'Toutes les compétences de l’offre sont renseignées.'}</p>
      <p>Ajoutez un exemple concret de réalisation pour les compétences que vous maîtrisez.</p>
      <a class="text-link" href="#cv">Mettre à jour mon CV</a></section>`;
  }

  function opportunityPreview(job, comparison, mobileDetail) {
    const activeCriteria = profileFields.filter(([key]) => discovery[key] && !openAnswers.has(normalized(discovery[key]))).length;
    return `<aside class="opportunity-preview${mobileDetail ? ' preview-enter' : ''}" aria-label="Aperçu de l’offre">
      <div class="offer-masthead"><div class="opportunity-company"><span class="tile ${job.color}">${job.letter}</span><div><div class="eyebrow">${job.company}</div><p>Publié ${job.age}</p></div></div>
      <h2 tabindex="-1">${job.title}</h2><p class="job-location">${icon('pin')} ${job.city} · ${job.mode}</p>
      <div class="offer-facts"><span><small>Contrat</small>${job.contract}</span><span><small>Salaire indicatif</small>${money(job)}</span><span><small>Expérience</small>${job.experience}</span></div></div>
      <div class="offer-decision"><div class="preview-actions"><a class="btn primary" href="#candidature/${job.id}">Préparer ma candidature</a><button class="btn outline" data-apply="${job.id}">${applications.has(job.id) ? 'Retirer du suivi' : 'Ajouter au suivi candidat'}</button></div>
      <nav class="offer-jump" aria-label="Dans cette offre">${[['mission','Le poste'],['preview-fit','Compatibilité'],['career-chat','Interroger l’IA']].map(([key,label]) => `<button type="button" data-preview-jump="${key}" aria-controls="offer-section-${key}" aria-pressed="${offerSection === key}">${label}</button>`).join('')}</nav></div>
      <div class="preview-content">
      <section id="offer-section-mission" class="offer-section preview-overview"${offerSection === 'mission' ? '' : ' hidden'}><h3>Le poste en bref</h3><p class="opportunity-mission">${job.mission}</p><h3>Compétences recherchées</h3><div class="tags">${job.skills.map(skill => `<span>${esc(skill)}</span>`).join('')}</div><a class="text-link" href="${jobLink(job)}">Voir l’offre complète ${icon('arrow')}</a></section>
      <section id="offer-section-preview-fit" class="offer-section"${offerSection === 'preview-fit' ? '' : ' hidden'}>${matchExplanation(job)}<div class="preview-fit"><div class="preview-fit-title">${icon('sparkle')} <h3>Compatibilité avec vos préférences</h3></div>
       ${activeCriteria ? `<p><strong>${comparison.score} / ${activeCriteria} critères renseignés correspondent</strong></p>
       ${comparison.reasons.length ? `<ul>${comparison.reasons.map(reason => `<li>${esc(reason)}</li>`).join('')}</ul>` : ''}
       ${comparison.differences.length ? `<p>Écarts repérés · ${comparison.differences.map(esc).join(' · ')}</p>` : ''}` :
       `<p>Renseignez vos préférences pour voir les critères qui correspondent à cette offre.</p>`}
       <a class="text-link" href="#profil">${activeCriteria ? 'Revoir mon profil' : 'Définir mon profil'} ${icon('arrow')}</a></div></section>
      <section id="offer-section-career-chat" class="offer-section"${offerSection === 'career-chat' ? '' : ' hidden'}>${localAssistant(job)}
      <section class="offer-assistant" aria-label="Aide guidée de l’offre">
      <button class="offer-assistant-toggle" type="button" data-offer-chat="${job.id}" aria-expanded="${offerChatId === job.id}" aria-controls="offer-conversation"><span class="tile mint">${icon('file')}</span><span><strong>Aide guidée sur cette offre</strong><small>Réponses par règles à partir du catalogue</small></span><span aria-hidden="true">${offerChatId === job.id ? '−' : '+'}</span></button>
      <div id="offer-conversation"${offerChatId === job.id ? '' : ' hidden'}>${offerChatId === job.id ? offerConversation(job) : ''}</div></section></section>
      </div></aside>`;
  }

  const offerPrompts = [
    ['fit', 'Quels sont les écarts avec mes critères ?'],
    ['apply', 'Que préparer avant de postuler ?'],
    ['compare', 'Comparer avec une autre offre']
  ];

  function offerConversation(job) {
    const messages = offerConversations.get(job.id) ?? [];
    return `<div class="offer-chat-body">
      <p>Je regarde l’offre <strong>${job.title}</strong> chez ${job.company}. Que voulez-vous savoir ?</p>
      ${messages.map(({ question, answer, alternative }, index) => `<div class="user-message">${esc(question)}</div><div class="offer-chat-reply"${index === messages.length - 1 ? ' tabindex="-1" data-offer-reply' : ''}><p>${esc(answer)}</p>${alternative ? `<a class="text-link" href="${jobLink(alternative)}">Voir l’autre offre ${icon('arrow')}</a>` : ''}</div>`).join('')}
      <div class="chat-choices">${offerPrompts.map(([key,label]) => `<button type="button" data-offer-prompt="${key}">${label}</button>`).join('')}</div>
      ${composer('offer-question', 'Posez une question sur cette offre', 'Votre question sur cette offre')}</div>`;
  }

  function answerOfferQuestion(question, intent) {
    const job = jobs.find(item => item.id === offerChatId);
    if (!job || !question.trim()) return;
    const text = normalized(question);
    const action = intent || (/compar|autre offre/.test(text) ? 'compare' : /ecart|profil|correspond|compatible/.test(text) ? 'fit' : /postul|prepar|entretien|\bcv\b|lettre/.test(text) ? 'apply' : /salaire|contrat|teletravail|ville|lieu/.test(text) ? 'facts' : '');
    const fit = recommend(discovery, true).find(result => result.job.id === job.id);
    let alternative;
    let answer;
    if (action === 'fit') {
      answer = fit.reasons.length || fit.differences.length
        ? `Correspondances : ${fit.reasons.join(', ') || 'aucun des critères renseignés'}. Écarts : ${fit.differences.join(', ') || 'aucun parmi les critères renseignés'}.`
        : 'Renseignez vos préférences via « Définir mon profil » pour que je puisse les comparer à cette offre.';
    } else if (action === 'apply') {
      answer = `Mission annoncée : ${job.mission} Dans votre CV, choisissez une réalisation qui montre comment vous avez abordé un travail similaire. Dans la lettre, reliez ce résultat à la mission. Le bouton « Préparer ma candidature » ouvre le plan et les brouillons.`;
    } else if (action === 'compare') {
      alternative = jobs.find(item => item.id !== job.id && item.field === job.field) ?? jobs.find(item => item.id !== job.id && item.city === job.city);
      answer = alternative
        ? `Chez ${job.company} : ${job.city}, ${job.mode.toLowerCase()}, ${job.contract}, ${money(job)}. Pour « ${alternative.title} » chez ${alternative.company} : ${alternative.city}, ${alternative.mode.toLowerCase()}, ${alternative.contract}, ${money(alternative)}.`
        : 'Le catalogue fictif ne contient pas d’autre offre dans ce secteur ou cette ville à comparer.';
    } else if (action === 'facts') {
      answer = `${job.company} · ${job.city} · ${job.mode} · ${job.contract}. Salaire indicatif : ${money(job)}.`;
    } else {
      answer = 'Dans cette démo, je peux résumer les conditions de l’offre, les comparer à vos critères, proposer une autre offre ou vous aider à préparer votre candidature.';
    }
    const previous = offerConversations.get(job.id) ?? [];
    offerConversations.set(job.id, [...previous.slice(-7), { question, answer, alternative }]);
    save('conversations-offres', [...offerConversations]);
    render();
    root.querySelector('[data-offer-reply]').focus();
  }

  function detail(j) {
    if (!j) return `<section class="wrap page">${blank('search','Offre introuvable','Cette offre est absente de la démo.','#offres','Voir les offres')}</section>`;
    return `<section class="wrap page"><a class="text-link back-link" href="${esc(detailBack)}">${icon('back')} ${detailBack === '#accueil' ? 'Retour aux recommandations' : 'Retour aux offres'}</a>
      <div class="detail-heading panel"><span class="tile ${j.color}">${j.letter}</span><div><div class="eyebrow">${j.company}</div><h1 id="page-title" tabindex="-1">${j.title}</h1><div class="job-location">${icon('pin')} ${j.city} · ${j.mode} · ${j.age}</div></div>
      <button class="icon-btn save-job" data-favorite="${j.id}" aria-label="Favori · ${j.title}" aria-pressed="${favorites.has(j.id)}">${icon('heart')}</button></div>
      <div class="detail-grid"><article class="panel prose"><h2>Le poste</h2><p>${j.mission}</p><p>Expérience · ${j.experience}</p>${matchExplanation(j)}<h2>Vos missions</h2><ul><li>Collaborer avec les équipes métier pour définir les priorités.</li><li>Documenter les décisions et partager les résultats de votre travail.</li></ul><h2>Ce que recherche l’équipe</h2><p>Une expérience en ${j.field.toLowerCase()}, le goût du travail en équipe et la capacité à expliquer vos choix.</p></article>
      <aside class="panel prose"><h2>En bref</h2><dl><dt>Contrat</dt><dd>${j.contract}</dd><dt>Organisation</dt><dd>${j.mode}</dd><dt>Rémunération indicative</dt><dd>${money(j)}</dd></dl>
      <a class="btn primary full" href="#candidature/${j.id}">Préparer ma candidature</a><button class="btn outline full" data-apply="${j.id}">${applications.has(j.id) ? 'Retirer du suivi' : 'Ajouter au suivi candidat'}</button><p class="fine">Offre fictive. Le suivi reste dans cette démo.</p></aside></div></section>`;
  }

  const workspace = (active, body) => `<section class="wrap page workspace-main candidate-page" data-screen="${active}">${body}</section>`;

  function dashboard(trackingOnly = false) {
    const tracked = jobs.filter(j => applications.has(j.id));
    const recommended = isProfileComplete() ? recommend(discovery).slice(0, 3).map(({job}) => job) : [];
    const spotlight = recommended.length ? recommended : jobs.slice(0, 3);
    return workspace(trackingOnly ? 'candidatures' : 'espace', `${trackingOnly ? titleBlock('','Mes candidatures','Suivez vos candidatures à chaque étape.') :
      `<section class="dashboard-hero enter">
        <div class="hero-copy"><p class="hero-kicker">TABLEAU DE BORD</p><h1 id="page-title" tabindex="-1">Trouvez votre prochain<br class="hero-break"> poste en Côte d’Ivoire.</h1>
        <p>Repérez les offres, préparez votre CV et gardez le fil de vos candidatures.</p>
        <div class="hero-actions"><a class="btn" href="#offres">Explorer les offres ${icon('arrow')}</a><a class="btn" href="#accueil">${icon('sparkle')} Ouvrir l’assistant</a></div></div>
        <div class="radar-visual" aria-hidden="true"><div class="radar-screen"><span class="radar-sweep"></span><i></i><i></i><i></i><b></b></div></div>
      </section>`}
      <div class="metrics dashboard-metrics enter"><a class="panel metric" href="#favoris"><span class="tile mint">${icon('heart')}</span><strong>${favorites.size}</strong><span>Offres favorites</span></a><a class="panel metric" href="#offres?view=tracked"><span class="tile blue">${icon('brief')}</span><strong>${applications.size}</strong><span>Offres suivies</span></a><a class="panel metric" href="#alertes"><span class="tile violet">${icon('bell')}</span><strong>${alerts.length}</strong><span>Alertes emploi</span></a></div>
      ${trackingOnly ? '' : `<div class="dashboard-content enter"><section class="panel dashboard-feed">
        <div class="dashboard-heading"><h2>${recommended.length ? 'Offres recommandées' : 'Offres à découvrir'}</h2><a class="text-link" href="#offres">Toutes les offres ${icon('arrow')}</a></div>
        ${!isProfileComplete() ? '<a class="text-link feed-profile-link" href="#profil">Compléter le profil pour personnaliser les offres</a>' : ''}
        <div class="dashboard-job-list">${spotlight.map(job => `<a class="dashboard-job" href="${jobLink(job)}"><span class="tile ${job.color}">${job.letter}</span>
          <span><strong>${job.title}</strong><small>${job.company} · ${job.city}</small></span><span class="dashboard-job-type">${job.contract}</span>${icon('arrow')}</a>`).join('')}</div>
      </section><aside class="dashboard-tools">
        ${profileProgress()}
        <section class="panel dashboard-shortcuts"><h2>Préparer ma candidature</h2>
          <a href="#cv"><span class="tile blue">${icon('file')}</span><span><strong>Travailler mon CV</strong><small>Mettre en valeur mes compétences</small></span>${icon('arrow')}</a>
          <a href="#entretiens"><span class="tile mint">${icon('mic')}</span><span><strong>Préparer un entretien</strong><small>M’entraîner sur une question type</small></span>${icon('arrow')}</a>
          <a href="#alertes"><span class="tile violet">${icon('bell')}</span><span><strong>Gérer mes alertes</strong><small>${alerts.length ? esc(alerts.at(-1).answers.role) + ' · ' + esc(alerts.at(-1).frequency) : 'Enregistrer mes critères'}</small></span>${icon('arrow')}</a>
        </section>
      </aside></div>`}
      <div class="section-head pipeline-heading"><h2>Suivi des candidatures</h2><a class="text-link" href="#offres?view=tracked">Voir les offres suivies ${icon('arrow')}</a></div><div class="pipeline">${stages.map((stage, index) => {
        const entries = tracked.filter(job => record(job.id).stage === stage);
        return `<section class="pipeline-column" data-step="${index}"><h3>${stage} <span>${entries.length}</span></h3>
          ${entries.map(job => `<article class="pipeline-card" data-job="${job.id}"><a href="${jobLink(job)}"><strong>${job.title}</strong></a><p>${job.company}</p>
          <p class="pipeline-next">${nextAction(record(job.id))}</p><a class="text-link" href="#candidature/${job.id}">Ouvrir le plan ${icon('arrow')}</a>
          <label class="field">Déplacer vers<select data-stage="${job.id}" aria-label="Statut · ${job.title}">${stageOptions(stage)}</select></label></article>`).join('') || '<p class="pipeline-empty">Aucune candidature</p>'}</section>`;
      }).join('')}</div>${tracked.length ? '' : `<a class="btn outline pipeline-explore" href="#offres">Explorer les offres ${icon('arrow')}</a>`}`);
  }

  const stageOptions = stage => stages.map(value => `<option${value === stage ? ' selected' : ''}>${value}</option>`).join('');
  function nextAction(entry) {
    if (entry.stage === 'Terminée') return 'Candidature clôturée';
    if (entry.stage === 'Entretien') return 'Prochaine action · Préparer l’entretien';
    if (entry.stage === 'Envoyée') return entry.date ? `Relance prévue le ${localDate(entry.date)}` : 'Prochaine action · Planifier la relance';
    const pendingTask = Object.keys(tasks).find(key => !entry.done.includes(key));
    return 'Prochaine action · ' + (tasks[pendingTask] || 'Envoyer la candidature');
  }

  function applicationPlan(job) {
    if (!job) return workspace('candidatures', blank('brief', 'Offre introuvable', 'Cette offre est absente de la démo.', '#offres', 'Voir les offres'));
    const entry = record(job.id);
    return workspace('candidatures', `${titleBlock('CANDIDATURE','Préparer ma candidature', job.title + ' · ' + job.company)}
      <div class="detail-grid"><form class="panel prose form-stack" data-form="application" data-job-id="${job.id}"><h2>Plan de candidature</h2>
      <fieldset class="checklist"><legend>Mes tâches</legend>${Object.entries(tasks).map(([key,label]) => `<label><input type="checkbox" name="task" value="${key}"${key === 'followup' ? ' disabled aria-label="Date de relance renseignée"' : ''}${entry.done.includes(key) ? ' checked' : ''}> ${label}</label>`).join('')}</fieldset>
      <label class="field">Date de relance<input type="date" name="date" value="${esc(entry.date)}"></label>
      <label class="field">Statut<select name="stage">${stageOptions(entry.stage)}</select></label>
      <button class="btn primary" type="submit">Enregistrer dans mon suivi</button></form>
      <aside class="panel prose application-tools"><h2>Outils de candidature</h2><p>${nextAction(entry)}</p>
      <a class="btn outline full" href="#assistant?poste=${encodeURIComponent(job.title)}&type=CV">Adapter mon CV</a>
      <a class="btn outline full" href="#assistant?poste=${encodeURIComponent(job.title)}&type=Lettre">Préparer ma lettre</a>
      <a class="text-link" href="#espace">Voir mon suivi ${icon('arrow')}</a></aside></div>`);
  }

  function alertsPage() {
    const frequencies = ['Tous les jours', 'Toutes les semaines'];
    return workspace('alertes', `${titleBlock('MON ESPACE','Alertes emploi','Enregistrez vos critères et choisissez la fréquence de votre alerte. Les notifications sont simulées dans cette démo.')}
      <div class="manage-grid"><div class="panel prose"><h2>Créer une alerte</h2>${isProfileComplete() ? `${profileSummary()}<form class="alert-form" data-form="alert">
      <label class="field">Fréquence<select name="frequency">${frequencies.map(value => `<option>${value}</option>`).join('')}</select></label>
      <button class="btn primary" type="submit">Enregistrer l’alerte</button></form>` : '<p>Terminez votre recherche guidée pour enregistrer ses critères.</p><a class="btn outline" href="#accueil">Ouvrir l’assistant emploi</a>'}</div>
      <section class="panel prose"><h2 class="alerts-heading" tabindex="-1">Mes alertes</h2>${alerts.length ? `<div class="alerts-list">${alerts.map(alert => `<article class="alert-card"><span class="tile mint">${icon('bell')}</span><div><h3>${esc(alert.answers.role)}</h3><p>${['city','mode','contract'].map(key => esc(alert.answers[key])).join(' · ')}</p><p>${esc(alert.frequency)}</p></div>
      <div class="profile-actions"><button class="btn outline" data-alert-test="${alert.id}">Simuler une alerte</button><button class="btn outline" data-alert-remove="${alert.id}">Supprimer</button></div></article>`).join('')}</div>` : '<p>Aucune alerte enregistrée.</p>'}</section></div>`);
  }

  function favoritePage() {
    const list = jobs.filter(j => favorites.has(j.id));
    return workspace('favoris', `${titleBlock('MON ESPACE','Mes favoris',wordCount(list.length, 'offre enregistrée', 'offres enregistrées'))}${list.length ? `<div class="job-grid results-grid">${list.map(card).join('')}</div>` : blank('heart','Aucun favori pour le moment','Utilisez le cœur sur une offre pour la retrouver ici.','#offres','Explorer les offres')}`);
  }

  function assistantPage() {
    return workspace('assistant', `${titleBlock('CANDIDATURE','Assistant IA','Préparez un brouillon de CV ou de lettre. Cette démo utilise des modèles et simule la génération IA.')}
      <div class="detail-grid ai-grid"><form class="panel prose form-stack" data-form="draft"><h2>Votre candidature</h2>
      <label class="field">Type de document<select name="type"><option${draft.type === 'Lettre' ? ' selected' : ''}>Lettre</option><option${draft.type === 'CV' ? ' selected' : ''}>CV</option></select></label>
      <label class="field">Poste visé<input name="role" required maxlength="100" placeholder="Ex. Product Designer" value="${esc(draft.role)}"></label>
      <label class="field">Compétences ou expérience<textarea name="skills" required maxlength="1000" rows="4" placeholder="Ex. Recherche utilisateur, Figma, 3 ans en agence">${esc(draft.skills)}</textarea></label>
      <button class="btn primary" type="submit">${icon('sparkle')} Générer le brouillon</button></form>
      <div class="panel prose"><h2>Brouillon</h2>${draft.result ? `<label class="field">Texte modifiable<textarea data-draft-output rows="12">${esc(draft.result)}</textarea></label><button class="btn outline" data-copy>Copier le texte</button>` : '<p>Votre texte apparaîtra ici après la génération.</p>'}</div></div>`);
  }

  function cvPage() {
    return workspace('cv', `${titleBlock('','Mon CV','Renseignez vos compétences pour comparer votre profil aux offres fictives.')}
      <div class="detail-grid cv-grid"><form class="panel prose form-stack" data-form="cv"><h2>Modifier le CV</h2>
        <label class="field">Poste visé<input name="role" required maxlength="100" value="${esc(cv.role)}"></label>
        <label class="field">Compétences<textarea name="skills" required maxlength="1000" rows="4" placeholder="Ex. React, Accessibilité">${esc(cv.skills)}</textarea></label>
        <label class="field">Expériences et formation<textarea name="result" rows="7" maxlength="4000">${esc(cv.result)}</textarea></label>
        <button class="btn primary" type="submit">Enregistrer mon CV</button>
      </form><aside class="panel prose cv-preview"><h2>Aperçu de mon CV</h2><div class="cv-sheet"><span class="tile mint">${icon('file')}</span>
        <h3 data-cv-preview="role">${esc(cv.role || 'Poste visé')}</h3><h4>Compétences</h4><p data-cv-preview="skills">${esc(cv.skills || 'Vos compétences apparaîtront ici.')}</p>
        <h4>Expériences et formation</h4><p data-cv-preview="result">${esc(cv.result || 'Ajoutez vos expériences et votre formation.')}</p></div>
        <a class="text-link" href="#assistant?type=CV&poste=${encodeURIComponent(cv.role)}">Ouvrir l’outil de rédaction ${icon('arrow')}</a></aside></div>`);
  }

  function settingsPage() {
    return workspace('profil', `${titleBlock('','Profil et paramètres','Gérez vos préférences de recherche.')}
      <div class="manage-grid">${profileEditor()}<aside class="profile-tools">${profileProgress()}<nav class="panel prose profile-links" aria-label="Autres rubriques">
        ${workspaceNav.filter(([key]) => ['cv','favoris','alertes','entretiens','abonnement'].includes(key)).map(([key,label,symbol]) =>
          `<a class="text-link" href="#${key}">${icon(symbol)} ${label}</a>`).join('')}
      </nav></aside></div>`);
  }

  function interviewPage() {
    return workspace('entretiens', `${titleBlock('','Préparation aux entretiens','Exercez-vous sur une question type. Les conseils sont simulés.')}
      <div class="manage-grid"><form class="panel prose form-stack" data-form="interview"><h2>Parlez d’un problème que vous avez résolu.</h2>
      <label class="field">Votre réponse<textarea name="answer" required maxlength="2000" rows="6">${esc(interviewAnswer)}</textarea></label>
      <button class="btn primary" type="submit">Enregistrer ma réponse</button>
      ${interviewAnswer ? '<p>Vérifiez que votre réponse décrit le contexte, votre mission, vos actions et un résultat mesurable.</p>' : ''}
      </form><aside class="panel prose interview-guide"><h2>Structurer ma réponse</h2><ol><li><strong>Contexte</strong> Situez le problème.</li><li><strong>Mission</strong> Expliquez votre rôle.</li><li><strong>Action</strong> Décrivez ce que vous avez fait.</li><li><strong>Résultat</strong> Donnez un résultat concret.</li></ol></aside></div>`);
  }

  function subscription() {
    const plans = [['Essentiel','0 FCFA','Recherche et filtres','Offres favorites','Suivi des offres'],['Plus','5 000 FCFA','Tous les outils Essentiel','Brouillons de CV et lettres','Préparation des candidatures']];
    return workspace('abonnement', `${titleBlock('FORMULES','Choisir un abonnement','Tarifs fictifs. Vous pouvez essayer un changement de formule sans paiement.')}
      <div class="plan-grid">${plans.map(([name,price,...items]) => `<article class="panel plan ${name === 'Plus' ? 'plan-plus' : ''}"><div class="section-head"><h2>${name}</h2>${plan === name ? '<span class="status">Formule active</span>' : ''}</div><p class="price">${price}<small> / mois</small></p><ul>${items.map(x => `<li>${icon('check')} ${x}</li>`).join('')}</ul><button class="btn ${name === 'Plus' ? 'primary' : 'outline'} full" data-plan="${name}" ${plan === name ? 'disabled' : ''}>${plan === name ? 'Formule actuelle' : 'Simuler la sélection'}</button></article>`).join('')}</div>`);
  }

  function admin() {
    const visible = jobs.filter(j => normalized([j.title,j.company,j.city].join(' ')).includes(normalized(adminFilter)));
    return workspace('admin', `${titleBlock('APERÇU ADMIN','Administration de démonstration','Catalogue fictif et actions de ce navigateur. L’accès authentifié est prévu pour une future intégration.')}
      <p><a class="text-link" href="#espace">Retour à l’espace candidat</a></p>
      <div class="metrics"><div class="panel metric"><strong>${jobs.length}</strong><span>Offres du catalogue</span></div><div class="panel metric"><strong>${new Set(jobs.map(j => j.company)).size}</strong><span>Entreprises fictives</span></div><div class="panel metric"><strong>${applications.size}</strong><span>Offres suivies localement</span></div></div>
      <div class="panel prose"><h2>Catalogue des offres</h2><form class="admin-form" data-form="admin"><input name="filter" aria-label="Filtrer le catalogue" value="${esc(adminFilter)}" placeholder="Offre, entreprise ou ville"><button class="btn outline" type="submit">Filtrer</button></form>
      <div class="table-scroll" tabindex="0" aria-label="Catalogue défilable"><table><thead><tr><th>Offre</th><th>Entreprise</th><th>Ville</th><th>Contrat</th></tr></thead><tbody>${visible.map(j => `<tr><td><a class="text-link" href="${jobLink(j)}">${j.title}</a></td><td>${j.company}</td><td>${j.city}</td><td>${j.contract}</td></tr>`).join('') || '<tr><td colspan="4">Aucune offre correspondante.</td></tr>'}</tbody></table></div></div>`);
  }

  function render({ navigate = false } = {}) {
    const [nextRoute, query] = (location.hash.slice(1) || 'offres').split('?');
    const params = new URLSearchParams(query);
    const changePage = !route || route !== nextRoute;
    if (route === 'offres' && !navigate) offerListScroll = root.querySelector('.offer-feed')?.scrollTop || 0;
    if (navigate && params.get('fiche') !== '1') offerListScroll = 0;
    if (nextRoute === 'accueil' && params.get('mode') === 'search' && (navigate || !route)) assistantMode = 'search';
    if (nextRoute === 'assistant' && query && assistantDraftQuery !== query) {
      draft = { type: params.get('type') === 'CV' ? 'CV' : 'Lettre', role: params.get('poste') || '', skills: '', result: '' };
    }
    assistantDraftQuery = nextRoute === 'assistant' ? query : '';
    route = nextRoute;
    let page;
    if (route.startsWith('offre/')) page = detail(jobs.find(j => String(j.id) === route.split('/')[1]));
    else if (route.startsWith('candidature/')) page = applicationPlan(jobs.find(j => String(j.id) === route.split('/')[1]));
    else {
      const screens = { accueil: landing, offres: () => results(params), espace: dashboard, favoris: favoritePage, alertes: alertsPage, assistant: assistantPage, abonnement: subscription, admin, cv: cvPage, profil: settingsPage, candidatures: () => dashboard(true), entretiens: interviewPage };
      page = Object.hasOwn(screens, route) ? screens[route]() :
        `<section class="wrap page">${blank('radar','Page introuvable','Revenez à l’accueil pour poursuivre.','#accueil','Retour à l’accueil')}</section>`;
    }
    const active = route.startsWith('offre/') ? 'offres' : route.startsWith('candidature/') ? 'candidatures' : route === 'assistant' ? 'accueil' : route;
    const links = items => items.map(([key,label,symbol]) => `<a href="#${key}" title="${label}" aria-label="${label}"${active === key ? ' aria-current="page"' : ''}>${icon(symbol)}<span>${label}</span></a>`).join('');
    root.innerHTML = `<a class="skip" href="#contenu">Aller au contenu</a>
      <div class="app-shell${collapsed ? ' collapsed' : ''}"${route === 'admin' ? ' data-admin' : ''}>
        <aside class="app-sidebar"><div class="sidebar-brand">${logo}<button class="icon-btn" type="button" data-collapse aria-expanded="${!collapsed}" aria-label="${collapsed ? 'Déployer' : 'Réduire'} la navigation">${icon('menu')}</button></div>
        <nav aria-label="Navigation principale"><div class="nav-group"><p>Recherche</p>${links(workspaceNav.slice(0,3))}</div><div class="nav-group"><p>Candidature</p>${links(workspaceNav.slice(3,8))}</div><div class="nav-group"><p>Compte</p>${links(workspaceNav.slice(8))}</div></nav></aside>
        <div class="app-body"><header class="app-topbar">${logo}<span class="workspace-location">Espace candidat <span aria-hidden="true">/</span> ${workspaceNav.find(([key]) => key === active)?.[1] ?? 'JobRadar'}</span><div class="topbar-actions"><span class="demo-status">Données fictives</span><a class="icon-btn" href="#profil" aria-label="Mon profil">${icon('settings')}</a></div></header>
        <main id="contenu" tabindex="-1"${changePage ? ' class="page-enter"' : ''}>${page}</main></div>
      </div>${route === 'admin' ? '' : `<nav class="app-mobile-nav" aria-label="Navigation mobile">${links(mobileNav)}</nav>`}
      <div class="toast${flash ? ' visible' : ''}" role="status"></div>`;
    if (offerListScroll && route === 'offres') {
      const feed = root.querySelector('.offer-feed');
      if (feed) feed.scrollTop = offerListScroll;
    }
    if (flash) root.querySelector('.toast').textContent = flash;
    if (navigate) {
      const returningToList = route === 'offres' && previousScroll?.hash === location.hash;
      const scroll = returningToList ? previousScroll.y : 0;
      if (returningToList) previousScroll = null;
      window.scrollTo(0, scroll);
      const focus = params.get('fiche') === '1'
        ? root.querySelector('.opportunity-preview h2') : root.querySelector('#page-title');
      (focus || root.querySelector('main')).focus({ preventScroll: true });
    }
  }

  let timeout;
  function notify(message) {
    flash = message;
    const toast = root.querySelector('.toast');
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      flash = '';
      const activeToast = root.querySelector('.toast');
      activeToast.textContent = '';
      activeToast.classList.remove('visible');
    }, 3200);
  }
  function navToResults(params) {
    location.hash = '#offres' + (params.size ? '?' + params.toString() : '');
  }
  function onRoute() {
    render({ navigate: true });
  }
  function updateDiscovery(value) {
    const question = discoveryQuestions[Object.keys(discovery).length];
    if (!question || !value.trim()) return;
    discovery[question.key] = value.trim();
    save('profil-recherche', discovery);
    render();
    const destination = root.querySelector('#recommandations h2') || root.querySelector('#discovery-question');
    destination.focus({ preventScroll: true });
    destination.scrollIntoView({ block: 'nearest' });
  }
  function showConversation() {
    render();
    const target = root.querySelector('[data-conversation-focus]') || root.querySelector('#discovery-question');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest' });
  }
  function startConversation(request) {
    if (!request) return;
    assistantRequest = request;
    chatHistory = [request, ...chatHistory.filter(entry => entry !== request)].slice(0, 12);
    save('historique-assistant', chatHistory);
    assistantPrompt = '';
    const query = normalized(request);
    if (/\b(entretien|interview)\b/.test(query)) {
      assistantMode = 'strategy';
      strategyGoal = 'interview';
    } else if (/\b(cv|lettre|candidature)\b/.test(query)) {
      assistantMode = 'apply';
    } else if (/\b(strategie|plan|organiser|reconversion|priorites)\b/.test(query)) {
      assistantMode = 'strategy';
      strategyGoal = '';
    } else {
      const role = request.replace(/[.!?]+$/, '').match(/(?:poste|emploi|offres?)\s+(?:de\s+|d['’])(.+?)(?:\s+[àa]\s+(.+))?$/i);
      const directRole = !role && query.split(/\s+/).length <= 4 && recommend({ role: request }).length ? request : '';
      const roleName = role?.[1].trim() || directRole;
      if (roleName || /\b(cherche|trouver|emploi|offre|poste|travail|cdi|cdd)\b/.test(query)) {
        assistantMode = 'search';
        if (roleName) {
          discovery = { role: roleName };
          if (role?.[2]?.trim()) discovery.city = role[2].trim();
          save('profil-recherche', discovery);
        }
      } else {
        assistantPrompt = 'Je peux vous aider à trouver des offres, organiser votre recherche ou préparer une candidature. Quel objectif vous convient ?';
      }
    }
    if (assistantMode === 'search' && discovery.role) {
      render();
      root.querySelector('#recommandations h2').focus();
    } else showConversation();
  }
  function onClick(event) {
    const link = event.target.closest('a');
    if (link?.classList.contains('skip')) {
      event.preventDefault();
      root.querySelector('main').focus();
      return;
    }
    if (link?.getAttribute('href')?.startsWith('#offre/')) {
      if (route === 'offres') previousScroll = { hash: location.hash, y: window.scrollY };
      detailBack = route === 'offres' ? location.hash : route === 'accueil' && assistantMode === 'search' ? '#accueil' : '#offres';
    }
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.previewJump) {
      const panel = button.closest('.opportunity-preview');
      offerSection = button.dataset.previewJump;
      panel.querySelectorAll('[data-preview-jump]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === button)));
      panel.querySelectorAll('.offer-section').forEach(section => {
        section.hidden = section.id !== 'offer-section-' + offerSection;
      });
      return;
    }
    if (button.hasAttribute('data-collapse')) {
      collapsed = !collapsed;
      save('navigation-reduite', collapsed);
      render();
      root.querySelector('[data-collapse]').focus();
      return;
    }
    if (button.dataset.saveSearch) {
      const query = button.dataset.saveSearch;
      if (savedFilters.some(item => item.query === query)) {
        notify('Ces filtres sont déjà enregistrés.');
      } else {
        const params = new URLSearchParams(query);
        const label = ['q','city','contract','mode','field'].map(key => params.get(key)).filter(Boolean).join(' · ') || 'Tri par salaire';
        savedFilters = [...savedFilters, { query, label }];
        save('filtres-enregistres', savedFilters);
        render();
        root.querySelector('[data-save-search]').focus({ preventScroll: true });
        notify('Filtres enregistrés.');
      }
    }
    if (button.dataset.removeSearch !== undefined) {
      savedFilters = savedFilters.filter((_, index) => index !== Number(button.dataset.removeSearch));
      save('filtres-enregistres', savedFilters);
      render();
      root.querySelector('.saved-filter-panel summary').focus({ preventScroll: true });
      notify('Filtre supprimé.');
    }
    if (button.dataset.pick) {
      const params = new URLSearchParams(location.hash.split('?')[1]);
      if (offerChatId !== null) offerChatId = Number(button.dataset.pick);
      offerSection = 'mission';
      params.set('pick', button.dataset.pick);
      if (typeof window.matchMedia === 'function' && window.matchMedia(narrowOffers).matches) {
        previousScroll = { hash: '#offres?' + params.toString(), y: window.scrollY };
        params.set('fiche', '1');
        navToResults(params);
        return;
      }
      history.replaceState(history.state, '', '#offres?' + params.toString());
      render();
      const heading = root.querySelector('.opportunity-preview h2');
      root.querySelector('.opportunity-preview').classList.add('preview-enter');
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: 'nearest' });
    }
    if (button.dataset.offerChat) {
      const id = Number(button.dataset.offerChat);
      offerChatId = offerChatId === id ? null : id;
      render();
      root.querySelector('[data-offer-chat]').focus();
    }
    if (button.dataset.offerPrompt) {
      const [intent, question] = offerPrompts.find(([key]) => key === button.dataset.offerPrompt);
      answerOfferQuestion(question, intent);
    }
    if (button.dataset.assistantMode || button.hasAttribute('data-assistant-home')) {
      assistantMode = button.dataset.assistantMode || '';
      strategyGoal = '';
      assistantRequest = '';
      assistantPrompt = '';
      showConversation();
    }
    if (button.dataset.strategyGoal) {
      strategyGoal = button.dataset.strategyGoal;
      showConversation();
    }
    if (button.dataset.discoveryAnswer) updateDiscovery(button.dataset.discoveryAnswer);
    if (button.hasAttribute('data-discovery-back') || button.hasAttribute('data-discovery-reset')) {
      if (button.hasAttribute('data-discovery-reset')) discovery = {};
      else delete discovery[Object.keys(discovery).at(-1)];
      profileOpen = false;
      save('profil-recherche', discovery);
      render();
      root.querySelector('#discovery-question').focus();
    }
    if (button.hasAttribute('data-profile-edit') || button.hasAttribute('data-profile-close')) {
      profileOpen = button.hasAttribute('data-profile-edit');
      render();
      (root.querySelector(profileOpen ? '.profile-editor h3' : '[data-profile-edit]') || root.querySelector('#page-title')).focus();
    }
    if (button.dataset.alertTest) {
      const alert = alerts.find(item => item.id === button.dataset.alertTest);
      const matches = recommend(alert.answers).filter(result => result.exact);
      const example = matches[0]?.job.title;
      notify(matches.length ? `Simulation · ${wordCount(matches.length, 'offre correspondante', 'offres correspondantes')}. Exemple : ${example}.` :
        'Simulation · Aucune offre du catalogue ne correspond à cette alerte.');
    }
    if (button.dataset.alertRemove) {
      alerts = alerts.filter(item => item.id !== button.dataset.alertRemove);
      save('alertes-emploi', alerts);
      render();
      root.querySelector('.alerts-heading').focus();
      notify('Alerte supprimée.');
    }
    if (button.dataset.favorite) {
      const id = Number(button.dataset.favorite);
      const selected = !favorites.has(id);
      if (selected) favorites.add(id);
      else favorites.delete(id);
      save('favoris', [...favorites]);
      if (route === 'favoris' || (route === 'offres' && new URLSearchParams(location.hash.split('?')[1]).get('view') === 'saved')) {
        render();
        (root.querySelector('.save-job') || root.querySelector('#page-title')).focus({ preventScroll: true });
      } else {
        button.setAttribute('aria-pressed', String(selected));
        const badge = root.querySelector('[href="#offres?view=saved"] span');
        if (badge) badge.textContent = favorites.size;
      }
      notify(selected ? 'Offre ajoutée aux favoris.' : 'Offre retirée des favoris.');
    }
    if (button.dataset.apply) {
      const id = Number(button.dataset.apply);
      const selected = !applications.has(id);
      if (selected) applications.add(id);
      else applications.delete(id);
      save('candidatures', [...applications]);
      if (route === 'offres' && ['tracked','submitted'].includes(new URLSearchParams(location.hash.split('?')[1]).get('view'))) {
        render();
        root.querySelector('#page-title').focus({ preventScroll: true });
      } else {
        button.textContent = selected ? 'Retirer du suivi' : 'Ajouter au suivi candidat';
        const badge = root.querySelector('[href="#offres?view=tracked"] span');
        if (badge) badge.textContent = applications.size;
      }
      notify(selected ? 'Offre ajoutée au suivi.' : 'Offre retirée du suivi.');
    }
    if (button.dataset.plan) {
      plan = button.dataset.plan;
      save('abonnement', plan);
      render();
      root.querySelector('#page-title').focus({ preventScroll: true });
      notify('Formule ' + plan + ' sélectionnée dans la démo.');
    }
    if (button.hasAttribute('data-copy')) {
      const output = root.querySelector('[data-draft-output]');
      Promise.resolve().then(() => navigator.clipboard.writeText(output.value)).then(() => notify('Brouillon copié.')).catch(() => {
        output.focus();
        output.select();
        notify('Texte sélectionné. Copiez-le avec le raccourci de votre appareil.');
      });
    }
  }
  function onSubmit(event) {
    const form = event.target;
    const kind = form.dataset.form;
    if (!kind) return;
    event.preventDefault();
    const data = new FormData(form);
    if (kind === 'generate') {
      void generateAnswer(data.get('question').trim(), jobs.find(job => job.id === Number(form.dataset.jobId)));
      return;
    }
    if (kind === 'offer-question') answerOfferQuestion(data.get('answer'));
    if (kind === 'assistant-start') startConversation(data.get('answer').trim());
    if (kind === 'discovery') updateDiscovery(data.get('answer'));
    if (kind === 'cv') {
      cv = Object.fromEntries([...data].map(([key,value]) => [key, value.trim()]));
      save('cv-candidat', cv);
      notify('CV enregistré dans ce navigateur.');
    }
    if (kind === 'interview') {
      interviewAnswer = data.get('answer').trim();
      if (!interviewAnswer) return;
      save('entretien-reponse', interviewAnswer);
      render();
      root.querySelector('[name="answer"]').focus();
      notify('Réponse enregistrée.');
    }
    if (kind === 'profile') {
      const answers = Object.fromEntries([...data].map(([key,value]) => [key, value.trim()]));
      if (!answers.role || !answers.city) {
        notify('Indiquez un métier et une ville, ou saisissez « Sans préférence » et « Partout ».');
        return;
      }
      discovery = answers;
      save('profil-recherche', discovery);
      profileOpen = false;
      render();
      (root.querySelector('#recommandations h2') || root.querySelector('#page-title')).focus();
      notify('Profil enregistré.');
    }
    if (kind === 'application') {
      const id = Number(form.dataset.jobId);
      const date = data.get('date');
      const done = data.getAll('task').filter(key => key !== 'followup');
      if (date) done.push('followup');
      updateRecord(id, { stage: data.get('stage'), date, done });
      applications.add(id);
      save('candidatures', [...applications]);
      render();
      root.querySelector('#page-title').focus({ preventScroll: true });
      notify('Plan enregistré dans votre suivi.');
    }
    if (kind === 'alert') {
      const frequency = data.get('frequency');
      const existing = alerts.find(item => profileFields.every(([key]) => normalized(item.answers[key]) === normalized(discovery[key])));
      alerts = existing ? alerts.map(item => item.id === existing.id ? { ...item, frequency } : item) :
        [...alerts, { id: String(Date.now()), answers: { ...discovery }, frequency }];
      save('alertes-emploi', alerts);
      render();
      root.querySelector('.alerts-heading').focus();
      notify(existing ? 'Fréquence de l’alerte mise à jour.' : 'Alerte enregistrée dans la démo.');
    }
    if (kind === 'search' || kind === 'filters') {
      const params = new URLSearchParams(location.hash.split('?')[1]);
      params.delete('pick');
      for (const [key,value] of data) {
        if (value.trim()) params.set(key,value.trim());
        else params.delete(key);
      }
      navToResults(params);
    }
    if (kind === 'draft') {
      const role = data.get('role').trim(), skills = data.get('skills').trim(), type = data.get('type');
      if (!role || !skills) { notify('Complétez le poste et les compétences.'); return; }
      const result = type === 'CV' ?
        `${role.toUpperCase()}\n\nPROFIL\nPoste recherché : ${role}\n\nCOMPÉTENCES ET EXPÉRIENCE\n${skills}\n\nPARCOURS\n[Indiquez vos expériences, vos dates et vos réalisations.]\n\nFORMATION\n[Ajoutez votre formation et vos certifications.]` :
        `Objet : Candidature au poste de ${role}\n\nMadame, Monsieur,\n\nJe vous propose ma candidature au poste de ${role}. Voici les compétences et expériences que je souhaite mettre à profit : ${skills}.\n\n[Ajoutez une réalisation concrète et expliquez pourquoi ce poste vous intéresse.]\n\nJe serais disponible pour échanger avec vous sur ma candidature.\n\nCordialement,\n[Votre nom]`;
      draft = { type, role, skills, result };
      render();
      root.querySelector('[data-draft-output]').focus();
      notify('Brouillon de démonstration généré.');
    }
    if (kind === 'admin') {
      adminFilter = data.get('filter');
      render();
      root.querySelector('.admin-form input').focus();
    }
  }
  function onChange(event) {
    if (event.target.matches('[data-stage]')) {
      const id = Number(event.target.dataset.stage);
      updateRecord(id, { stage: event.target.value });
      render();
      root.querySelector(`[data-stage="${id}"]`).focus();
      notify('Statut de la candidature mis à jour.');
      return;
    }
    if (event.target.matches('[data-form="application"] input[name="date"]')) {
      event.target.form.querySelector('[value="followup"]').checked = Boolean(event.target.value);
    }
    if (!event.target.matches('[data-sort]')) return;
    const params = new URLSearchParams(location.hash.split('?')[1]);
    if (event.target.value) params.set('sort', event.target.value);
    else params.delete('sort');
    navToResults(params);
  }
  function onInput(event) {
    if (event.target.matches('[data-draft-output]')) draft.result = event.target.value;
    if (event.target.form?.dataset.form === 'draft') draft[event.target.name] = event.target.value;
    if (event.target.form?.dataset.form === 'cv') {
      const placeholder = { role: 'Poste visé', skills: 'Vos compétences apparaîtront ici.', result: 'Ajoutez vos expériences et votre formation.' }[event.target.name];
      const preview = root.querySelector(`[data-cv-preview="${event.target.name}"]`);
      if (preview) preview.textContent = event.target.value.trim() || placeholder;
    }
  }

  root.addEventListener('click', onClick);
  root.addEventListener('submit', onSubmit);
  root.addEventListener('change', onChange);
  root.addEventListener('input', onInput);
  window.addEventListener('hashchange', onRoute);
  render();
  return () => {
    clearTimeout(timeout);
    root.removeEventListener('click', onClick);
    root.removeEventListener('submit', onSubmit);
    root.removeEventListener('change', onChange);
    root.removeEventListener('input', onInput);
    window.removeEventListener('hashchange', onRoute);
  };
}

const staticRoot = typeof document !== 'undefined' && document.getElementById('jobradar');
if (staticRoot) mount(staticRoot);


