import { type ReactNode } from 'react';

import { PageLayout, Typography } from '@/components/ui';

const TECH_CHOICES = [
  [
    'Vite 5',
    'HMR instantané, build ESBuild — CRA deprecated, Next.js overkill pour une SPA sans SSR.',
  ],
  [
    'React 18',
    'Hooks-first, composition over inheritance — CRA deprecated, Next.js overkill pour une SPA sans SSR.',
  ],
  [
    'TypeScript 5',
    "Typage strict, autocomplétion, détection d'erreurs à la compilation.",
  ],
  [
    'Tailwind CSS 4',
    'Design tokens via @theme en CSS natif (plus de tailwind.config.js), classes utilitaires, zéro CSS custom.',
  ],
  [
    'Base UI',
    "Composants headless accessibles (Drawer, Slider) — par l'équipe ex-Radix/MUI.",
  ],
  [
    'TanStack Virtual',
    'Virtualisation de la liste de 2 603 tournois — seules les ~20 lignes visibles sont dans le DOM.',
  ],
  [
    'Framer Motion',
    'Animations déclaratives (jetons, badges) avec gestion du layout.',
  ],
  [
    'Zod 4',
    'Validation runtime du JSON — garantit que les données sont conformes au schéma.',
  ],
  ['CVA', 'Variants typées pour les composants UI (Typography, Button).'],
] as const;

const IMPROVEMENTS = [
  [
    'Internationalisation (i18n)',
    'Les labels sont déjà centralisés dans constants/ — migration vers react-intl ou react-i18next immédiate.',
  ],
  [
    'Tests E2E',
    'Playwright pour couvrir les parcours critiques (inscription, filtre, navigation).',
  ],
  [
    'PWA',
    "Service worker + manifest pour une expérience offline-first et installation sur l'écran d'accueil.",
  ],
  [
    'Dark mode',
    "Les tokens sémantiques sont déjà en place — il suffit d'ajouter une variante dark dans les CSS variables.",
  ],
] as const;

const SectionCard = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="rounded-xl bg-background p-4 shadow-card">
    <Typography as="h2" variant="title" className="mb-3">
      {title}
    </Typography>
    {children}
  </section>
);

const Callout = ({ children }: { children: ReactNode }) => (
  <aside className="rounded-lg border border-border p-3">
    <Typography variant="caption" color="muted">
      {children}
    </Typography>
  </aside>
);

const ReadmePage = () => (
  <PageLayout>
    <article aria-labelledby="readme-title" className="space-y-4 pb-4">
      <h1 id="readme-title" className="sr-only">
        Readme
      </h1>

      {/* Fonctionnement du projet */}
      <SectionCard title="Fonctionnement du projet">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            Application mobile-first de consultation de tournois de poker. Deux
            onglets principaux :
          </Typography>

          <ul className="list-inside list-disc space-y-1 text-sm text-muted">
            <li>
              <strong className="text-foreground">Home</strong> — liste complète
              des tournois avec informations (date, jeu, joueurs, buy-in,
              dotation)
            </li>
            <li>
              <strong className="text-foreground">Inscription</strong> — clic
              sur un tournoi pour s'inscrire, avec animation de jetons et badge
              "IN"
            </li>
            <li>
              <strong className="text-foreground">Filtre</strong> — recherche de
              triplets de tournois compatibles selon un budget, via un drawer
              avec sliders
            </li>
          </ul>

          <figure className="rounded-lg bg-background-alt p-3">
            <figcaption>
              <Typography variant="caption-semibold" className="mb-1">
                Lancement rapide
              </Typography>
            </figcaption>
            <code className="block text-xs text-muted">
              pnpm install && pnpm dev
            </code>
          </figure>
        </div>
      </SectionCard>

      {/* Choix technologiques */}
      <SectionCard title="Choix technologiques">
        <div className="space-y-3">
          <ul className="list-inside list-disc space-y-2">
            {TECH_CHOICES.map(([name, why]) => (
              <li key={name} className="text-sm">
                <Typography as="span" variant="emphasis">
                  {name}
                </Typography>
                <Typography as="span" variant="body" color="muted">
                  {' — '}
                  {why}
                </Typography>
              </li>
            ))}
          </ul>

          <Callout>
            Zod et CVA sont volontairement "overkill" pour un PoC de cette
            taille — l'objectif est de montrer comment on structure un vrai
            projet avec validation runtime et variants typées.
          </Callout>
        </div>
      </SectionCard>

      {/* Architecture */}
      <SectionCard title="Architecture">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            Organisation feature-based avec colocation des fichiers par domaine
            métier :
          </Typography>

          <figure>
            <figcaption className="sr-only">
              Structure des dossiers du projet
            </figcaption>
            <pre className="overflow-x-auto rounded-lg bg-background-alt p-3 text-xs leading-relaxed text-muted">
              {[
                'src/',
                '├── app/           # Shell (layout, routing)',
                '├── features/',
                '│   ├── tournaments/  # Liste, filtres, inscription',
                '│   └── readme/       # Onglet readme',
                '├── components/ui/ # Primitives partagées',
                '├── constants/     # Labels, routes, config',
                '├── data/          # JSON + schémas Zod',
                '└── lib/           # Utilitaires (cn)',
              ].join('\n')}
            </pre>
          </figure>

          <ul className="list-inside list-disc space-y-1 text-sm text-muted">
            <li>
              <strong className="text-foreground">Barrel exports</strong> —
              uniquement aux racines de features, pas de ré-export profond
            </li>
            <li>
              <strong className="text-foreground">Typography (CVA)</strong> —
              prop <code className="text-xs">as</code> polymorphique + variants
              sémantiques
            </li>
            <li>
              <strong className="text-foreground">Design tokens</strong> —
              couleurs sémantiques via CSS variables Tailwind (brand-accent,
              muted, border)
            </li>
            <li>
              <strong className="text-foreground">cn()</strong> — clsx + twMerge
              pour la composition conditionnelle de classes
            </li>
          </ul>

          <Callout>
            Pour un PoC, un dossier plat suffirait. Cette structure
            feature-based est un choix délibéré pour montrer une architecture
            qui scale sur un vrai projet.
          </Callout>
        </div>
      </SectionCard>

      {/* Performance */}
      <SectionCard title="Performance">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            Avec 2 603 tournois, le rendering naïf crée autant de nœuds DOM et
            ~20 000 hooks React. Deux optimisations complémentaires règlent le
            problème.
          </Typography>

          <div className="space-y-2">
            <Typography variant="emphasis">
              Virtual scroll (TanStack Virtual)
            </Typography>
            <Typography variant="body" color="muted">
              Seules les ~20 lignes visibles + 5 d'overscan sont rendues dans
              le DOM. Le conteneur scroll existant{' '}
              <code className="text-xs">{'<main>'}</code> sert de viewport — pas
              de restructuration du layout.
            </Typography>
            <figure className="overflow-x-auto rounded-lg bg-background-alt p-3">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-foreground">
                    <th className="pb-1.5 font-semibold">Métrique</th>
                    <th className="pb-1.5 font-semibold">Avant</th>
                    <th className="pb-1.5 font-semibold">Après</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  <tr>
                    <td className="py-0.5">Nœuds DOM</td>
                    <td className="py-0.5">2 603</td>
                    <td className="py-0.5">~20</td>
                  </tr>
                  <tr>
                    <td className="py-0.5">Hooks React</td>
                    <td className="py-0.5">~20 000</td>
                    <td className="py-0.5">~160</td>
                  </tr>
                  <tr>
                    <td className="py-0.5">Mount initial</td>
                    <td className="py-0.5">~1 200 ms</td>
                    <td className="py-0.5">~50 ms</td>
                  </tr>
                </tbody>
              </table>
            </figure>
          </div>

          <div className="space-y-2">
            <Typography variant="emphasis">
              Bundle splitting (Vite manualChunks)
            </Typography>
            <Typography variant="body" color="muted">
              Le bundle monolithique de 1 Mo est découpé en chunks indépendants.
              Les vendors (React, Framer Motion, Zod) sont cachés longue durée
              par le navigateur — seul le code applicatif est rechargé à chaque
              déploiement.
            </Typography>
            <figure className="overflow-x-auto rounded-lg bg-background-alt p-3">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-foreground">
                    <th className="pb-1.5 font-semibold">Chunk</th>
                    <th className="pb-1.5 text-right font-semibold">Taille</th>
                    <th className="pb-1.5 text-right font-semibold">Gzip</th>
                  </tr>
                </thead>
                <tbody className="text-muted">
                  <tr>
                    <td className="py-0.5">vendor (React, Router)</td>
                    <td className="py-0.5 text-right">178 Ko</td>
                    <td className="py-0.5 text-right">58 Ko</td>
                  </tr>
                  <tr>
                    <td className="py-0.5">framer-motion</td>
                    <td className="py-0.5 text-right">125 Ko</td>
                    <td className="py-0.5 text-right">41 Ko</td>
                  </tr>
                  <tr>
                    <td className="py-0.5">validation (Zod)</td>
                    <td className="py-0.5 text-right">65 Ko</td>
                    <td className="py-0.5 text-right">18 Ko</td>
                  </tr>
                  <tr>
                    <td className="py-0.5">app (code + données)</td>
                    <td className="py-0.5 text-right">648 Ko</td>
                    <td className="py-0.5 text-right">136 Ko</td>
                  </tr>
                </tbody>
              </table>
            </figure>
          </div>

          <Callout>
            Le chunk app contient ~467 Ko de données JSON (2 603 tournois). En
            production, ces données viendraient d'une API — le bundle applicatif
            réel serait de ~180 Ko.
          </Callout>
        </div>
      </SectionCard>

      {/* Algorithme des triplets */}
      <SectionCard title="Algorithme des triplets">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            Recherche de combinaisons de 3 tournois dont le buy-in total est
            dans un budget donné, sans chevauchement horaire (1h minimum entre
            chaque tournoi).
          </Typography>

          <div className="space-y-2">
            <Typography variant="emphasis">Optimisations</Typography>
            <ol className="list-inside list-decimal space-y-1.5 text-sm text-muted">
              <li>
                <strong className="text-foreground">
                  Matrice de compatibilité temporelle
                </strong>{' '}
                — précalculée en O(n²) dans un Uint8Array (accès O(1),
                cache-friendly)
              </li>
              <li>
                <strong className="text-foreground">Tri par buy-in</strong> —
                permet le pruning : dès que la somme minimale dépasse le budget
                max, on coupe la branche (break)
              </li>
              <li>
                <strong className="text-foreground">
                  Pruning multi-niveaux
                </strong>{' '}
                — à chaque boucle (i, j, k), on vérifie si le reste peut encore
                satisfaire le budget avant de continuer. La compatibilité
                temporelle est vérifiée avant le budget pour court-circuiter les
                paires incompatibles sans calculer la somme.
              </li>
              <li>
                <strong className="text-foreground">Limite de résultats</strong>{' '}
                — arrêt anticipé à 200 résultats pour éviter les calculs
                inutiles
              </li>
            </ol>
          </div>

          <div className="rounded-lg bg-background-alt p-3">
            <Typography variant="caption" color="muted">
              Complexité : O(n²) précalcul + O(n³) recherche dans le pire cas,
              mais en pratique bien inférieure grâce au pruning. Sur les 350
              premiers tournois, la recherche est quasi-instantanée.
            </Typography>
          </div>
        </div>
      </SectionCard>

      {/* Tests */}
      <SectionCard title="Tests">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            68 tests couvrent les comportements critiques — algorithme,
            formatters, hooks, composants et intégration.
          </Typography>

          <ul className="list-inside list-disc space-y-1.5 text-sm text-muted">
            <li>
              <strong className="text-foreground">Behavior-driven</strong> — on
              teste ce que voit l'utilisateur, pas l'implémentation interne
            </li>
            <li>
              <strong className="text-foreground">getByRole en priorité</strong>{' '}
              — si un élément n'est pas trouvable par son rôle, le markup n'est
              pas assez accessible
            </li>
            <li>
              <strong className="text-foreground">Factory functions</strong> —
              données de test via des helpers réutilisables, pas de fixtures en
              dur
            </li>
            <li>
              <strong className="text-foreground">Lean over exhaustive</strong>{' '}
              — 3 tests pertinents valent mieux que 15 tests de bibliothèque
            </li>
          </ul>

          <Callout>
            On ne teste jamais que Zod rejette une valeur ou que React rend du
            JSX — ce sont des responsabilités des libs, pas du projet.
          </Callout>
        </div>
      </SectionCard>

      {/* Qualité & CI */}
      <SectionCard title="Qualité & CI">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            Pipeline CI stricte pour garantir la qualité à chaque push.
          </Typography>

          <ul className="list-inside list-disc space-y-1.5 text-sm text-muted">
            <li>
              <strong className="text-foreground">GitHub Actions</strong> — 4
              jobs parallèles (tsc, lint, test, build) sur chaque PR
            </li>
            <li>
              <strong className="text-foreground">Pre-PR checklist</strong> —{' '}
              <code className="text-xs">
                pnpm lint:fix && pnpm format && pnpm type-check && pnpm test:run
                && pnpm build
              </code>
            </li>
            <li>
              <strong className="text-foreground">Conventional commits</strong>{' '}
              — historique git propre, chaque PR correspond à une feature
              atomique
            </li>
          </ul>
        </div>
      </SectionCard>

      {/* Accessibilité */}
      <SectionCard title="Accessibilité">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            L'accessibilité est souvent négligée dans les tests techniques — ici
            c'est un choix délibéré, pas un afterthought.
          </Typography>

          <ul className="list-inside list-disc space-y-1.5 text-sm text-muted">
            <li>
              <strong className="text-foreground">HTML sémantique</strong> —{' '}
              <code className="text-xs">{'<nav>'}</code>,{' '}
              <code className="text-xs">{'<main>'}</code>,{' '}
              <code className="text-xs">{'<button>'}</code>,{' '}
              <code className="text-xs">{'<figure>'}</code> — pas de{' '}
              <code className="text-xs">{'<div onClick>'}</code>
            </li>
            <li>
              <strong className="text-foreground">Base UI</strong> — composants
              headless accessibles (Dialog avec focus trap, Slider avec ARIA)
            </li>
            <li>
              <strong className="text-foreground">Skip link</strong> — lien
              d'évitement vers le contenu principal
            </li>
            <li>
              <strong className="text-foreground">Focus visible</strong> —
              outline 2px sur tous les éléments interactifs
            </li>
            <li>
              <strong className="text-foreground">ARIA labels</strong> — labels
              explicites sur les boutons, statuts annoncés via{' '}
              <code className="text-xs">aria-live</code>
            </li>
            <li>
              <strong className="text-foreground">Touch targets</strong> —
              minimum 44x44px sur les zones cliquables (iOS HIG)
            </li>
          </ul>

          <Callout>
            Les tests utilisent getByRole en priorité — si un élément n'est pas
            trouvable par son rôle, c'est un signal que le markup n'est pas
            assez sémantique.
          </Callout>
        </div>
      </SectionCard>

      {/* Pistes d'amélioration */}
      <SectionCard title="Pistes d'amélioration">
        <div className="space-y-3">
          <Typography variant="body" color="muted">
            Voici ce qu'on ajouterait en production avec plus de temps :
          </Typography>

          <ul className="list-inside list-disc space-y-2">
            {IMPROVEMENTS.map(([title, detail]) => (
              <li key={title} className="text-sm">
                <Typography as="span" variant="emphasis">
                  {title}
                </Typography>
                <Typography as="span" variant="body" color="muted">
                  {' — '}
                  {detail}
                </Typography>
              </li>
            ))}
          </ul>
        </div>
      </SectionCard>
    </article>
  </PageLayout>
);

export { ReadmePage };
