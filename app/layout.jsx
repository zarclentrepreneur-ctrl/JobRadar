import '../public/demo/style.css';

export const metadata = {
  title: 'JobRadar V2 · Espace candidat',
  description: 'Démonstration interactive de recherche d’emploi en Côte d’Ivoire.'
};

export default function Layout({ children }) {
  return <html lang="fr"><body>{children}</body></html>;
}
