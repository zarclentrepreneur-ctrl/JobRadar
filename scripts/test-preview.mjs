import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const html = await readFile(process.argv[2], 'utf8');
const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
const events = new Map(), state = new Map(), nodes = new Map();
const root = {
  innerHTML: '',
  querySelector(key) {
    if (!nodes.has(key)) nodes.set(key, { focus() {}, scrollIntoView() {}, classList: { add() {}, remove() {}, toggle() {} } });
    return nodes.get(key);
  },
  addEventListener(key, fn) { events.set(key, fn); }
};
const location = { hash: '', get raw() { return this.hash; } };
const context = vm.createContext({
  document: { getElementById: () => root }, location, URLSearchParams, history: { replaceState: (_state, _title, hash) => { location.hash = hash; } }, matchMedia: () => ({ matches: true }),
  window: { addEventListener: (key, fn) => events.set(key, fn), scrollTo() {} },
  localStorage: { getItem: key => state.get(key) ?? null, setItem: (key, value) => state.set(key, value) },
  FormData: class extends Map { constructor(form) { super(Object.entries(form.values)); } getAll(key) { return this.get(key) ?? []; } },
  setTimeout: () => 1, clearTimeout() {}
});
vm.runInContext(script, context);
const show = hash => { location.hash = hash; events.get('hashchange')(); };
const submit = (form, values, jobId) => events.get('submit')({ target: { dataset: { form, jobId }, values }, preventDefault() {} });
const click = dataset => events.get('click')({ target: { closest: selector => selector === 'button' ? { dataset, hasAttribute: () => false, setAttribute() {} } : null } });
assert.match(root.innerHTML, /Tableau de bord/);
submit('search', { q: '', city: 'Abidjan' });
assert.equal(location.hash, '#offres?city=Abidjan');
show(location.hash);
assert.match(root.innerHTML, /2 offres/);
submit('filters', { contract: 'CDI', field: '', mode: '' });
show(location.hash);
assert.match(root.innerHTML, /1 offre/);
assert.equal((root.innerHTML.match(/data-job=/g) || []).length, 1);
show('#offre/1');
assert.match(root.innerHTML, /Le poste/);
click({ favorite: '1' });
click({ apply: '1' });
show('#favoris');
assert.match(root.innerHTML, /data-job="1"/);
show('#espace');
assert.match(root.innerHTML, /data-job="1"/);
show('#assistant?poste=Product%20Designer');
assert.match(root.innerHTML, /value="Product Designer"/);
submit('draft', { type: 'Lettre', role: 'Product Designer', skills: 'Figma & ateliers' });
assert.match(root.innerHTML, /Candidature au poste de Product Designer/);
assert.match(root.innerHTML, /Figma &amp; ateliers/);
submit('draft', { type: 'CV', role: 'Product Designer', skills: 'Figma' });
assert.match(root.innerHTML, /COMPÉTENCES ET EXPÉRIENCE/);
show('#abonnement');
click({ plan: 'Plus' });
assert.match(root.innerHTML, /Formule active/);
assert.equal(state.get('jobradar:abonnement'), '"Plus"');
show('#admin');
submit('admin', { filter: 'Bouaké' });
assert.equal((root.innerHTML.match(/<tr>/g) || []).length, 3);
show('#offres?q=inexistant');
assert.match(root.innerHTML, /Aucune offre trouvée/);
show('#offre/999');
assert.match(root.innerHTML, /Offre introuvable/);
console.log('Accueil, recherche, filtres, détail, favoris, suivi, CV, lettre, abonnement et filtre admin vérifiés.');

const chat = value => click({ discoveryAnswer: value });
show('#accueil');
click({ assistantMode: 'search' });
assert.match(root.innerHTML, /Quel métier ou secteur recherchez-vous/);
submit('discovery', { answer: 'Développeur React' });
assert.match(root.innerHTML, /Dans quelle ville/);
chat('Bouaké'); chat('Télétravail'); chat('CDI');
assert.match(root.innerHTML, /Vos offres recommandées/);
assert.match(root.innerHTML, /Pourquoi cette offre/);
assert.equal((root.innerHTML.match(/data-job=/g) || []).length, 1);
assert.match(root.innerHTML, /data-job="2"/);
const action = flag => events.get('click')({ target: { closest: selector => selector === 'button' ? { dataset: {}, hasAttribute: attr => attr === flag } : null } });
action('data-discovery-back');
assert.match(root.innerHTML, /Quel type de contrat/);
chat('CDD');
assert.match(root.innerHTML, /Offres proches/);
assert.match(root.innerHTML, /Critères différents/);
action('data-discovery-reset');
submit('discovery', { answer: 'Astronaute' });
chat('Partout'); chat('Tous les modes'); chat('Tous les contrats');
assert.match(root.innerHTML, /Aucune offre correspondante/);
console.log('Assistant emploi vérifié : correspondance exacte, écart, retour et absence de résultat.');

action('data-profile-edit');
assert.match(root.innerHTML, /Modifier le profil de recherche/);
submit('profile', { role: 'Design', city: 'Abidjan', mode: 'Hybride', contract: 'CDI' });
assert.match(root.innerHTML, /Vos offres recommandées/);
assert.match(root.innerHTML, /data-job="1"/);
assert.match(state.get('jobradar:profil-recherche'), /Abidjan/);
show('#candidature/1');
assert.match(root.innerHTML, /Adapter le CV/);
submit('application', { task: ['cv'], date: '2027-01-15', stage: 'Envoyée' }, '1');
assert.match(state.get('jobradar:plans-candidature'), /Envoyée/);
show('#espace');
assert.match(root.innerHTML, /Relance prévue le 15 janv\. 2027/);
events.get('change')({ target: { matches: selector => selector === '[data-stage]', dataset: { stage: '1' }, value: 'Entretien' } });
assert.match(root.innerHTML, /Préparer l’entretien/);
show('#alertes');
submit('alert', { frequency: 'Tous les jours' });
submit('alert', { frequency: 'Toutes les semaines' });
assert.equal(JSON.parse(state.get('jobradar:alertes-emploi')).length, 1);
const alert = JSON.parse(state.get('jobradar:alertes-emploi'))[0];
assert.equal(alert.frequency, 'Toutes les semaines');
click({ alertTest: alert.id });
assert.match(nodes.get('.toast').textContent, /Product Designer/);
click({ alertRemove: alert.id });
assert.match(root.innerHTML, /Aucune alerte enregistrée/);
console.log('Profil modifiable, plan, étapes du suivi, date et alertes simulées vérifiés.');

show('#accueil');
action('data-assistant-home');
assert.match(root.innerHTML, /Assistant IA/);
assert.match(root.innerHTML, /Construire ma stratégie/);
click({ assistantMode: 'strategy' });
click({ strategyGoal: 'pace' });
assert.match(root.innerHTML, /Votre plan en trois actions/);
assert.match(root.innerHTML, /trois offres pour Design à Abidjan/);
action('data-assistant-home');
submit('assistant-start', {answer:'Je veux préparer un entretien'});
assert.match(root.innerHTML, /quatre temps/);
action('data-assistant-home');
submit('assistant-start', {answer:'Je veux faire mon CV'});
assert.match(root.innerHTML, /Préparer mon CV/);
show('#assistant?type=CV');
assert.match(root.innerHTML, /<option selected>CV/);
show('#accueil');
click({assistantMode:'search'});
action('data-discovery-reset');
action('data-assistant-home');
submit('assistant-start',{answer:'Je cherche un poste de développeur React à Bouaké.'});
assert.match(root.innerHTML, /Quel mode de travail/);
assert.deepEqual(JSON.parse(state.get('jobradar:profil-recherche')), {role: 'développeur React', city: 'Bouaké'});
chat('Télétravail'); chat('CDI');
assert.match(root.innerHTML, /Vos offres recommandées/);
console.log('Conversation d’accueil, stratégie contextualisée, accès CV et recherche en texte libre vérifiés.');

action('data-assistant-home');
submit('assistant-start',{answer:'Je cherche un poste de technicien.'});
assert.match(root.innerHTML, /<section class="chat-message chat-results"/);
assert.match(root.innerHTML, /Technicien support informatique/);
assert.match(root.innerHTML, /Technicien de maintenance/);
assert.match(root.innerHTML, /Dans quelle ville/);
assert.match(root.innerHTML, /J’ai trouvé 2 offres/);
chat('Bouaké');
assert.equal((root.innerHTML.match(/data-job=/g) || []).length, 1);
assert.match(root.innerHTML, /Technicien support informatique/);
assert.doesNotMatch(root.innerHTML, /Technicien de maintenance/);
console.log('Deux offres de technicien proposées immédiatement dans le chat, affinées à une offre à Bouaké.');

show('#offres');
assert.match(root.innerHTML, /Compatibilité avec vos préférences/);
click({pick:'2'});
assert.match(location.hash, /pick=2/);
assert.match(root.innerHTML, /<h2 tabindex="-1">Développeur Front-end React<\/h2>/);
click({favorite:'2'});
show('#offres?view=saved');
assert.match(root.innerHTML, /data-job="2"/);
click({favorite:'2'});
assert.doesNotMatch(root.innerHTML, /data-job="2"/);
show('#offres?view=tracked');
assert.match(root.innerHTML, /data-job="1"/);
show('#offres?view=recommended');
assert.match(root.innerHTML, /Définissez votre profil/);
show('#accueil?mode=search');
assert.match(root.innerHTML, /Quel mode de travail/);
chat('Sur site'); chat('CDD');
show('#offres?view=recommended');
assert.match(root.innerHTML, /4 \/ 4 critères renseignés correspondent/);
assert.match(root.innerHTML, /<h2 tabindex="-1">Technicien support informatique<\/h2>/);
console.log('Fil des offres, aperçu, favoris, suivi, profil et évaluation de la correspondance vérifiés.');
show('#offres?q=Technicien&city=Bouaké');
click({saveSearch:'q=Technicien&city=Bouaké'});
assert.match(root.innerHTML, /Technicien · Bouaké/);
click({saveSearch:'q=Technicien&city=Bouaké'});
assert.equal(JSON.parse(state.get('jobradar:filtres-enregistres')).length, 1);
click({removeSearch:'0'});
assert.equal(JSON.parse(state.get('jobradar:filtres-enregistres')).length, 0);
show('#offres?view=submitted');
assert.match(root.innerHTML, /data-job="1"/);
assert.match(root.innerHTML, /Préparer ma candidature/);
console.log('Filtres enregistrés et vue des candidatures envoyées vérifiés.');
show('#offres');
click({pick:'7'});
assert.match(root.innerHTML, /Je regarde l’offre <strong>Technicien support informatique/);
submit('offer-question', {answer:'Quel salaire ?'});
assert.match(root.innerHTML, /Salaire indicatif : 280\s000 – 350\s000/);
click({offerPrompt:'compare'});
assert.match(root.innerHTML, /Développeur Front-end React/);
assert.match(root.innerHTML, /Voir l’autre offre/);
click({offerPrompt:'apply'});
assert.match(root.innerHTML, /Diagnostiquer les incidents informatiques/);
click({pick:'1'});
assert.match(root.innerHTML, /Je regarde l’offre <strong>Product Designer/);
assert.doesNotMatch(root.innerHTML, /Quel salaire \?/);
click({pick:'7'});
assert.match(root.innerHTML, /Quel salaire \?/);
console.log('Assistant lié à l’offre, conditions, comparaison, candidature et historique isolé vérifiés.');

show('#cv');
submit('cv', { role: 'Technicien support', skills: 'Réseau', result: 'Assistance informatique' });
show('#offre/7');
assert.match(root.innerHTML, /50%/);
assert.match(root.innerHTML, /Matching simulé/);
assert.match(root.innerHTML, /Correspondances<\/strong> · Réseau/);
assert.match(root.innerHTML, /Compétences à documenter<\/strong> · Support informatique/);
show('#profil');
submit('profile', { role: 'Tech', city: 'Bouaké', mode: 'Sur site', contract: 'CDD' });
assert.match(root.innerHTML, /100 % renseigné/);
show('#entretiens');
submit('interview', { answer: 'J’ai résolu un incident réseau.' });
assert.match(root.innerHTML, /résultat mesurable/);
show('#accueil');
assert.match(root.innerHTML, /Historique de la recherche guidée/);
assert.match(state.get('jobradar:conversations-offres'), /Quel salaire/);
console.log('V2 : CV persistant, matching avec écarts, progression, entretien et historique des échanges par offre vérifiés.');

show('#offres?pick=7');
submit('generate', { question: 'Quelles sont les missions ?' }, '7');
await new Promise(resolve => setImmediate(resolve));
assert.match(root.innerHTML, /Le modèle local est indisponible/);
assert.equal(state.get('jobradar:questions-ia-locale'), undefined);
let received;
context.LanguageModel = {
  async availability() { return 'available'; },
  async create() {
    return {
      async prompt(input) { received = JSON.parse(input); return 'Réponse de test <locale>'; },
      destroy() {}
    };
  }
};
submit('generate', { question: 'Quelles sont les missions ?' }, '7');
await new Promise(resolve => setImmediate(resolve));
assert.equal(received.offreOuverte.city, 'Bouaké');
assert.equal(received.question, 'Quelles sont les missions ?');
assert.match(root.innerHTML, /Réponse de test &lt;locale&gt;/);
assert.match(state.get('jobradar:questions-ia-locale'), /Réponse de test/);
console.log('Chat génératif : état indisponible et branche de génération testée avec un modèle factice.');
