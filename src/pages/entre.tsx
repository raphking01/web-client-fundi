/* ============================================================
   FUNDI — Application React complète (fichier unique)
   ============================================================ */

import React, { useState, useEffect } from 'react';

/* ============================================================
   1. DONNÉES
   ============================================================ */

const NAV_LINKS = [
  { path: 'trouver-un-artisan', label: 'Trouver un artisan' },
  { path: 'nos-metiers', label: 'Nos métiers' },
  { path: 'comment-ca-marche', label: 'Comment ça marche' },
  { path: 'tarifs-et-devis', label: 'Tarifs & Devis' },
  { path: 'rejoindre-le-reseau', label: 'Espace Artisan' },
];

const METIERS = [
  { id: 'plomberie', icon: 'plumbing', iconBg: 'bg-primary-fixed', iconColor: 'text-primary',
    delai: 'Sous 2h à 24h', title: 'Plomberie & Chauffage',
    description: "Dépannage de fuite d'eau, remplacement de chauffe-eau, débouchage et installation sanitaire complète.",
    prixLabel: 'À partir de', prix: '85 €', prixUnite: 'TTC' },
  { id: 'electricite', icon: 'electric_bolt', iconBg: 'bg-secondary-fixed', iconColor: 'text-on-secondary-fixed',
    delai: 'Sous 4h à 48h', title: 'Électricité & Normes',
    description: 'Mise en conformité NFC 15-100, remplacement de tableau électrique, domotique et pose de prises IRVE.',
    prixLabel: 'À partir de', prix: '95 €', prixUnite: 'TTC' },
  { id: 'menuiserie', icon: 'carpenter', iconBg: 'bg-tertiary-fixed', iconColor: 'text-on-tertiary-fixed',
    delai: 'Projet sous 5j', title: 'Menuiserie & Agencement',
    description: 'Fabrication de dressings sur-mesure, pose de parquets massifs, fenêtres isolantes et aménagement cuisine.',
    prixLabel: 'Sur devis ou', prix: '45 €', prixUnite: '/ m²' },
  { id: 'peinture', icon: 'format_paint', iconBg: 'bg-primary-fixed-dim', iconColor: 'text-on-primary-fixed',
    delai: 'Début sous 48h', title: 'Peinture & Finitions',
    description: 'Enduisage fin, ratissage des murs, peintures biosourcées dépolluantes, pose de papiers peints panoramiques.',
    prixLabel: 'À partir de', prix: '28 €', prixUnite: '/ m²' },
  { id: 'maconnerie', icon: 'foundation', iconBg: 'bg-surface-variant', iconColor: 'text-on-surface-variant',
    delai: 'Étude & Chantier', title: 'Maçonnerie & Gros Œuvre',
    description: 'Ouverture de mur porteur avec IPN, coulage de dalles béton, création de terrasses et surélévations.',
    prixLabel: 'Étude technique', prix: '120 €', prixUnite: '/ h' },
  { id: 'serrurerie', icon: 'key', iconBg: 'bg-secondary-fixed-dim', iconColor: 'text-on-secondary-fixed',
    delai: 'Urgence < 30 min', delaiClass: 'bg-error-container text-on-error-container',
    title: 'Serrurerie & Sécurité',
    description: 'Ouverture de porte claquée sans dégât, pose de cylindres haute sécurité A2P***, blindage et volets roulants.',
    prixLabel: 'Forfait clair dès', prix: '89 €', prixUnite: 'TTC' },
];

const STEPS = [
  { num: 1, bg: 'bg-primary', text: 'text-on-primary', decor: 'bg-primary-fixed/20', icon: 'edit_note', iconColor: 'text-primary',
    title: 'Décrivez votre projet en 2 minutes',
    description: 'Renseignez votre besoin, vos photos ou plans. Notre estimateur intelligent cadre vos volumes et affine les contraintes techniques instantanément.',
    footer: 'Questionnaire guidé sans jargon' },
  { num: 2, bg: 'bg-secondary', text: 'text-on-secondary', decor: 'bg-secondary-fixed/20', icon: 'compare_arrows', iconColor: 'text-secondary',
    title: "Recevez jusqu'à 3 offres détaillées",
    description: 'Seuls des professionnels qualifiés, assurés et situés dans un rayon de 25 km vous répondent. Comparez les avis vérifiés, dates et matériaux.',
    footer: 'Devis normalisés poste par poste' },
  { num: 3, bg: 'bg-tertiary', text: 'text-on-tertiary', decor: 'bg-tertiary-fixed/20', icon: 'verified', iconColor: 'text-tertiary',
    title: 'Paiement bloqué & Finition garantie',
    description: "Votre acompte est sécurisé sur un compte tiers certifié. L'artisan n'est payé qu'une fois chaque jalon ou le procès-verbal de réception validé par vous.",
    footer: 'Fonds débloqués par accord mutuel' },
];

const ARTISANS = [
  { id: 1, name: 'Alexandre Mercier', rating: '4.98', reviews: '184',
    company: 'Mercier Élec SARL • Lyon & Grand Lyon (69)',
    tags: ['Tableau électrique', 'Domotique KNX', 'Bornes IRVE'],
    guarantee: 'Garantie AXA Pro n°9841', availability: 'Disponible sous 48h',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBDJpcXXutEagDLDVSpij_cb6gLLryZgC5z3Q2zTyGRdKX3lGOXh2w0KWGdrtrM4jMlp7gBwFEnK6YzGhvxG_k62nT1h4wdpzkZUGgCaeZYQbW61le0yZ3fPaz8LbTTjx3uLOYoMNSwnGMn5o_dNVZuEaC8ugdbbdiiIizeYOGe1S3cQDeuKOjDE9Io79g8N3Yl9XNbHlYr1-TVF1ElyPWC8V0aUiWCbDwEgt4uVmjeG11P1fWmrXL',
    alt: 'Portrait électricien' },
  { id: 2, name: 'Camille & Robin Dubois', rating: '4.95', reviews: '210',
    company: 'Aquathermie Pro • Bordeaux Métropole (33)',
    tags: ['Pompes à chaleur', 'Rénovation SDB', 'Dépannage 24/7'],
    guarantee: 'Assurance SMABTP n°4512', availability: "Disponible aujourd'hui",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkpjBvrJj_IUSH9kuBy47bpCYJzeR2YMeK-kFxy3CE4iA0ES1-ASls924RdBMDUn-aMjyuDDwCIFhu9r5RKOJp9GRiHmHuHeEKW9mqIXkS6MI7GbOrIocpfRiqjcr-PTArPrQZhLeYy30J7w5avMrfty4h8ExEYnsmN7s6j6ahSzTLXm1teGTVWm8RkwRDe12Gm9GHuT4ikFhEbDgMl5X-a-AhF1cHGAwqIVcNk-LDtD7vjr1F8VC4',
    alt: 'Portrait plombière' },
  { id: 3, name: 'Atelier Laurent & Fils', rating: '4.99', reviews: '96',
    company: 'Ébénisterie Laurent • Paris 11e & IDF (75)',
    tags: ['Agencement luxe', 'Bibliothèque sur-mesure', 'Bois massif'],
    guarantee: 'Garantie MAAF Décennale', availability: 'Disponible sous 72h',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZk8m4MmJXBqi7XygXXo2__YbL921g-e7ZrSO1PFPvwVmucfHpbnZlveQYNGAxdOgtWdXME33uskRSVHQ4y5FTf-dRS1lnZC1VpnTVeWV7bYf10q4-HdrC-cTc5e61i2i7B52SyLfuAT8QgZatXFKIQBRPlumesrr8E4lvVdf8zR5WArUU6QV15JDJ_6c9WSzC77qeWpUirWYgfVUDz8bk_x44v3e8ko84Xf1WD4bxXyq8U_aSfna-',
    alt: 'Portrait ébéniste' },
];

const COMMITMENTS = [
  { icon: 'badge', iconBg: 'bg-primary-container text-on-primary', title: 'Audit Légal à 360°',
    text: 'Extrait K-bis actif, attestations URSSAF régulières, casier judiciaire vierge et assurances vérifiées chaque trimestre.' },
  { icon: 'payments', iconBg: 'bg-tertiary-container text-on-tertiary', title: 'Acompte Séquestré',
    text: "Votre argent reste cantonné sur un compte bancaire bloqué. Les fonds ne sont versés à l'artisan qu'à la validation des étapes." },
  { icon: 'price_check', iconBg: 'bg-secondary text-on-secondary', title: 'Zéro Surcoût Caché',
    text: "Chaque ligne du devis est transparente et verrouillée. Tout avenant imprévu doit faire l'objet d'un accord explicite signé." },
  { icon: 'support_agent', iconBg: 'bg-primary-fixed text-on-primary-fixed', title: 'Médiateur Dédié 6j/7',
    text: "En cas de retard ou de désaccord sur les finitions, notre équipe d'experts du bâtiment intervient sous 24 heures pour arbitrer." },
];

const TEMOIGNAGES = [
  { id: 1,
    beforeImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-vm1VJzUh3Sz99IjKGr3N866y5Cr-lWJqSJncSh287p2MIkDs1X64WCJjvWGigk0T-IaWB122z8O02mPKNNFIVcvsbM8KCPg1-2xKLnhacbddR2tI1iD8F8LdFVghhAdBx6kn5qc5ue3BKvIhtanMr2LqWUoKsyXEzx-HIpInVfBfI6wrpDiak_Z1YuMgHL-afY7TG32sWOUE9F8Ft92pSpT4aau_L4dhL-rbjQLCUyjaW0AmxJcX',
    afterImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC7ulY1YiaKfLuql2ClWKaQVma6kDQv5saZ7-EvQ2YAZiIxsiNWVlthWP1rZXrinN4FFsR4sXlCJBoA5kltvz5SIXAFTN6cm-8GXxpIYPtGwf8oDJH3ONXZNF-vMfJZe7ziLK2i8jgmpps7ARdJCovtY898THlW4T6lJYbZKaOgWXQRfWYTFXj4tv8sl6GYHmvBVYb4XOxT5ngKFTBzUsFSOqlWA1rGvFGkpYc0QgaEYzZiTx318arz',
    afterLabel: 'Après (+8j)',
    quote: "Nous redoutions les imprévus après une mauvaise expérience passée. Grâce au séquestre Fundi et à l'artisan Marc V., le chantier de notre salle de bain a été livré au centime près et avec 2 jours d'avance.",
    initials: 'SL', initialsBg: 'bg-secondary-fixed', initialsColor: 'text-on-secondary-fixed',
    name: 'Sophie & Laurent G.', context: 'Rénovation complète • Nantes (44)' },
  { id: 2,
    beforeImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0-Tx8A6WfFe3Hm6fjDhzVxp_ITUTM1XWPF-2I84sbeXVXK49Wf8vTuZO8rsS7OA86RBQsfbCTpg8KSG_-PDljPyPHvHcQ_ImFft5TtCCMTWEE8ZSxQq-6ddKQdlqdktXqGmnjvVw4RJKeHxghDuqkkm668uoBRTSi4cgN1h5nIv-YGgLelFPdJAejjg5__2z9DnlZVxT4mdLcbYtI_j_228C1nwJlmKD6cKX7m-IIf5OMbx40xbKz',
    afterImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMZpqOxhUMp-OmLNo8-5CyjDyjAOdtBXTAWIn59KdDBgmg2kYAUOTPAB9YUtofBlAjI4X2251fsMP7JqfZj-rX9OVI8uMjAl8pKKrOyD_kV5RXSNnLfwMWi-kCAE8oXfCHW1WTasW9SVwowocLcGH77cghrPcprW2T0f43puBCz9V9DYUN8LGk1qG7cZLr6p6ON31w8aKpvngQXCyGWdfrZZlNmSrAPbRDmrAPbCO5yEY14_Jt5kYC',
    afterLabel: 'Après (+12j)',
    quote: "Trois devis reçus en moins de 4 heures un dimanche soir pour une panne de disjoncteur général. L'électricien envoyé était ponctuel, poli et a changé la pièce défectueuse sans surfacturer.",
    initials: 'KD', initialsBg: 'bg-primary-fixed', initialsColor: 'text-on-primary-fixed',
    name: 'Karim D.', context: "Dépannage d'urgence • Paris 17e (75)" },
];

const FAQS = [
  { id: 1, open: true, question: 'Le service de mise en relation est-il gratuit pour les particuliers ?',
    answer: "Oui, à 100%. Obtenir des devis, comparer les artisans et échanger sur vos projets via Fundi est entièrement gratuit pour les particuliers. Aucun frais caché ne s'ajoute à votre facture finale." },
  { id: 2, question: 'Comment sont rigoureusement vérifiés les artisans ?',
    answer: "Notre équipe juridique contrôle manuellement chaque profil avant sa première mission : immatriculation légale au Répertoire des Métiers ou Kbis, validation des attestations d'assurances décennale et responsabilité civile (RC Pro) à jour, et diplômes techniques obligatoires (CAP, BEP, labels RGE Qualibat)." },
  { id: 3, question: 'Comment fonctionne le paiement sécurisé avec compte séquestre ?',
    answer: "Lorsque vous acceptez un devis, l'acompte est versé sur un compte de cantonnement bancaire régulé en France. L'artisan sait que les fonds sont garantis et peut acheter les matériaux en toute sérénité. L'argent n'est versé sur son compte bancaire que lorsque vous validez la fin du chantier ou les étapes contractuelles." },
  { id: 4, question: 'Que se passe-t-il en cas de retard ou de malfaçon sur le chantier ?',
    answer: "Le paiement final reste bloqué. Notre service de médiation basé en France prend le relais sous 24h ouvrées. Un expert indépendant peut être mandaté si nécessaire, et nos assurances partenaires couvrent les reprises éventuelles jusqu'à parfaite conformité du devis." },
];

const FOOTER_GARANTIES = [
  { icon: 'verified', bg: 'bg-tertiary-fixed text-on-tertiary-fixed', title: 'Artisans Certifiés',
    text: 'Identités, diplômes et qualifications vérifiés manuellement.' },
  { icon: 'security', bg: 'bg-secondary-fixed text-on-secondary-fixed', title: 'Garantie Décennale',
    text: 'Tous les chantiers couverts par les assurances légales en vigueur.' },
  { icon: 'lock', bg: 'bg-primary-fixed text-on-primary-fixed', title: 'Paiement Sécurisé',
    text: 'Acomptes séquestrés et débloqués à la validation des étapes.' },
];

const FOOTER_COLONNES = [
  { titre: "Corps d'état", liens: [
    { label: 'Plomberie sanitaire', path: 'plomberie' },
    { label: 'Électricité générale', path: 'electricite' },
    { label: 'Menuiserie bois & PVC', path: 'menuiserie' },
    { label: 'Peinture & Revêtements', path: 'peinture' },
    { label: 'Maçonnerie & Gros œuvre', path: 'maconnerie' },
  ]},
  { titre: 'Villes populaires', liens: [
    { label: 'Artisans à Paris', path: 'artisans-paris' },
    { label: 'Artisans à Lyon', path: 'artisans-lyon' },
    { label: 'Artisans à Marseille', path: 'artisans-marseille' },
    { label: 'Artisans à Bordeaux', path: 'artisans-bordeaux' },
    { label: 'Artisans à Nantes', path: 'artisans-nantes' },
  ]},
  { titre: 'À propos & Aide', liens: [
    { label: 'Guide de fonctionnement', path: 'comment-ca-marche' },
    { label: 'Grille tarifaire moyenne', path: 'tarifs-et-devis' },
    { label: 'Devenir partenaire pro', path: 'rejoindre-le-reseau' },
    { label: "Centre d'assistance", path: 'centre-d-aide' },
    { label: 'Mentions légales & CGU', path: 'mentions-legales' },
  ]},
];

/* ============================================================
   2. SOUS-COMPOSANTS
   ============================================================ */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  /* Ferme automatiquement le tiroir mobile quand on repasse en desktop */
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">

      {/* ---------- Barre principale : hauteur fixe 80px ---------- */}
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center gap-3 px-margin md:px-margin-md lg:px-margin-lg">

        {/* 1. LOGO — shrink-0 : ne se comprime jamais */}
        <a href="#" className="flex shrink-0 items-center gap-space-sm group">
          <img
            alt="Logo Fundi"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2mjptcOnbgM51MRoTezMcAdxGaugJNoLZ3JjQw2kEkDTCiiMlQTH6PLrVpfs0jENgy0MTldPwdjXIcq3XMTzdq7CUogwH4hWSV6U1i-fxs3f2XIgEkFhpYJ8xmsDA3I8Y_q-Y-FHSVUq7Z8gIj9mCNo_qpIzXhEEDxihYjR1RUZVQ6p5YHd6G9wkJMV1cIc3sHrRonwC6N0XMcuCBYpR-k0DKIOnPOgyZAjFyW6IPIHKGBSXSCKcr"
          />
          <span className="font-headline-sm text-headline-sm text-primary tracking-tight">Fundi</span>
        </a>

        {/* 2. NAV DESKTOP — flex-1 + min-w-0 : absorbe l'espace, ne pousse rien */}
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.path}
              href={l.path}
              className="shrink-0 whitespace-nowrap rounded-lg px-2.5 py-2 font-label-lg text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* 3. ACTIONS — shrink-0 : toujours alignées à droite */}
        <div className="ml-auto flex shrink-0 items-center gap-2">

          <a
            href="/login"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-lg bg-primary px-3 py-2.5 font-label-lg text-label-lg text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-95 sm:px-4"
          >
            <span className="hidden sm:inline">s inscrire / se connecter </span>
            <span className="sm:hidden">Devis</span>
          </a>

          <a
            href="/profile"
            title="Mon compte"
            className="hidden items-center justify-center rounded-full p-1 transition-colors hover:bg-surface-container sm:flex"
          >
            <img
              alt="Profile"
              className="h-8 w-8 rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy-cyjYJLmjnKvUaawJIfByKEXUWTZZhTGwYkoF3YExVso3BsKJy4T9BScdc3BZiNVhoUH53h_RxX1eGER4l3fGhlg2Ec9PGbkDlN2NcSIKwD4bDxLXJo07mY_1PBV3Axi7S8Q__4JlNpx1I2q_ROptOHb1exXlZyFRxwd-hmnvc7QPfrPJmQ6zAzAx-1M2PwaodwZPKpvOkSK2PoKj4B28sgl0q_8QIxbcRbefH6dAneBVrhbWmYE"
            />
          </a>

          {/* TOGGLE — visible uniquement sous xl */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="fundi-mobile-menu"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-on-surface transition-colors hover:bg-surface-container-high xl:hidden"
          >
            <span className="material-symbols-outlined text-2xl">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* ---------- Panneau mobile / tablette ---------- */}
      {menuOpen && (
        <div
          id="fundi-mobile-menu"
          className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-surface-container-high bg-surface/95 backdrop-blur-xl xl:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-0.5 px-margin py-space-sm md:px-margin-md lg:px-margin-lg">
            {NAV_LINKS.map((l) => (
              <a
                key={l.path}
                href={l.path}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 font-label-lg text-label-lg text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
              >
                {l.label}
              </a>
            ))}

            <div className="my-2 h-px bg-surface-container-high" />

            <a href="#" onClick={closeMenu}
              className="rounded-lg px-3 py-3 font-label-lg text-label-lg text-secondary transition-colors hover:bg-surface-container-high hover:text-primary">
              Devenir partenaire
            </a>
            <a href="#" onClick={closeMenu}
              className="rounded-lg px-3 py-3 font-label-lg text-label-lg text-secondary transition-colors hover:bg-surface-container-high hover:text-primary">
              Espace artisan
            </a>

            <a href="#" onClick={closeMenu}
              className="mb-2 mt-2 rounded-lg bg-primary px-4 py-3 text-center font-label-lg text-label-lg text-on-primary shadow-sm transition-all hover:bg-primary-container active:scale-95">
               s inscrire / Se connecter
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}


// function SearchForm() {
//   const [metier, setMetier] = useState('plomberie');
//   const [ville, setVille] = useState('Bordeaux (33000)');
//   const [besoin, setBesoin] = useState('programme');

//   return (
//     <div className="mt-space-lg bg-surface-container-lowest rounded-xl shadow-xl p-space-lg relative z-20">
//       <form onSubmit={(e) => e.preventDefault()}
//         className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md items-end">
//         <div className="space-y-1.5">
//           <label className="font-label-md text-label-md text-on-surface flex items-center gap-1.5">
//             <span className="material-symbols-outlined text-base text-primary">construction</span>
//             Corps de métier
//           </label>
//           <div className="relative">
//             <select value={metier} onChange={(e) => setMetier(e.target.value)}
//               className="w-full h-12 px-3.5 bg-surface-container-low text-on-surface rounded-lg appearance-none font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest transition-all cursor-pointer">
//               <option value="plomberie">Plomberie & Chauffage</option>
//               <option value="electricite">Électricité & Domotique</option>
//               <option value="menuiserie">Menuiserie & Parquet</option>
//               <option value="peinture">Peinture & Revêtements</option>
//               <option value="maconnerie">Maçonnerie & Gros œuvre</option>
//               <option value="serrurerie">Serrurerie & Dépannage</option>
//               <option value="renovation">Rénovation Globale</option>
//             </select>
//             <span className="material-symbols-outlined absolute right-3 top-3.5 text-on-surface-variant pointer-events-none text-xl">expand_more</span>
//           </div>
//         </div>

//         <div className="space-y-1.5">
//           <label className="font-label-md text-label-md text-on-surface flex items-center gap-1.5">
//             <span className="material-symbols-outlined text-base text-primary">location_on</span>
//             Ville ou Code postal
//           </label>
//           <div className="relative">
//             <input type="text" value={ville} onChange={(e) => setVille(e.target.value)}
//               placeholder="ex: Paris 75011, Lyon, 33000..."
//               className="w-full h-12 px-3.5 bg-surface-container-low text-on-surface placeholder:text-outline rounded-lg font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest transition-all" />
//             <span className="material-symbols-outlined absolute right-3 top-3.5 text-on-surface-variant text-xl">my_location</span>
//           </div>
//         </div>

//         <div className="space-y-1.5">
//           <label className="font-label-md text-label-md text-on-surface flex items-center gap-1.5">
//             <span className="material-symbols-outlined text-base text-primary">calendar_clock</span>
//             Type de besoin
//           </label>
//           <div className="relative">
//             <select value={besoin} onChange={(e) => setBesoin(e.target.value)}
//               className="w-full h-12 px-3.5 bg-surface-container-low text-on-surface rounded-lg appearance-none font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest transition-all cursor-pointer">
//               <option value="urgence">Dépannage d'urgence (&lt; 2h)</option>
//               <option value="programme">Projet programmé (1 - 3 sem)</option>
//               <option value="devis">Rénovation complète</option>
//               <option value="conseil">Étude & Diagnostic technique</option>
//             </select>
//             <span className="material-symbols-outlined absolute right-3 top-3.5 text-on-surface-variant pointer-events-none text-xl">expand_more</span>
//           </div>
//         </div>

//         <div>
//           <button type="submit"
//             className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg rounded-lg shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-95">
//             <span className="material-symbols-outlined text-xl">search</span>
//             <span>Trouver un artisan disponible</span>
//           </button>
//         </div>
//       </form>

//       <div className="mt-space-md pt-space-sm flex flex-wrap items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
//         <div className="flex items-center gap-space-md flex-wrap">
//           <span className="flex items-center gap-1"><span className="material-symbols-outlined text-tertiary text-sm">check_circle</span> 100% Gratuit sans engagement</span>
//           <span className="flex items-center gap-1"><span className="material-symbols-outlined text-tertiary text-sm">lock</span> Paiement sous compte séquestre</span>
//           <span className="flex items-center gap-1"><span className="material-symbols-outlined text-tertiary text-sm">bolt</span> Réponse garantie en moins de 3h</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-on-surface font-label-md text-label-md">Assureurs partenaires :</span>
//           {['AXA', 'MAAF', 'SMABTP'].map((a) => (
//             <span key={a} className="px-2 py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm">{a}</span>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-surface pb-space-xl">
      <div className="absolute -top-32 right-0 w-[640px] h-[640px] rounded-full bg-primary-fixed/35 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-48 w-[500px] h-[500px] rounded-full bg-secondary-container/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg pt-space-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-7 space-y-space-md">
            <div className="inline-flex items-center gap-space-xs px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md shadow-sm">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span>Réseau National d'Artisans Agréés & Contrôlés</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight leading-tight">
              Trouvez l'artisan qualifié pour vos travaux en toute sérénité.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Des professionnels audités, des devis transparents détaillés au juste prix, et un accompagnement garanti avec séquestre bancaire du premier contact à la réception du chantier.
            </p>
            <div className="flex flex-wrap items-center gap-space-sm pt-space-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md">
                <span className="material-symbols-outlined text-primary text-base">verified_user</span>
                <span>15 000+ pros vérifiés</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md">
                <span className="material-symbols-outlined text-tertiary text-base">shield</span>
                <span>Garantie Décennale active</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md">
                <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                <span>Note moyenne 4.9/5</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-xl bg-surface-container">
              <img className="w-full h-full object-cover" alt="Artisan menuisier"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBD32lkgjEDK6DN_G86BkCshx9UVVOn_35OdAVlZuoysMvF-EZVvAabbAHfNRvelCzqvXvMx3sgbnj7NAafLUKgdPLb25yfIE2iM8VQ3krhlmmvhotH0faMS3n2Fly_V-eBLC5mVSNon_1N7VbtriXx68Vq7MDuHQRDUNE26-BDqnR0bK6q5-gkIz6-zXA4TXe-FSb38eZfD8T5BbI0aBuRv0MirWijN2Ew-Apudau7ZmyB31QXhrhX" />
              <div className="absolute bottom-4 left-4 right-4 bg-surface/95 backdrop-blur-md p-space-md rounded-lg shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">handyman</span>
                  </div>
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">Chantier vérifié n°8491</p>
                    <p className="font-body-md text-body-md text-on-surface-variant">Rénovation cuisine à Lyon 6e</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">Conforme 100%</span>
              </div>
            </div>
          </div>
        </div>
        {/* <SearchForm /> */}
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div>
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary">Prestations à la une</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Nos métiers les plus sollicités</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">Tarifs indicatifs moyens constatés et délais d'intervention garantis.</p>
          </div>
          <a href="#" className="inline-flex items-center gap-1 font-label-lg text-label-lg text-primary hover:text-primary-container font-semibold transition-colors">
            <span>Explorer tous nos 28 métiers</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {METIERS.map((m) => (
            <div key={m.id} className="group bg-surface-container-lowest p-space-lg rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-space-md">
                  <div className={`w-14 h-14 rounded-xl ${m.iconBg} ${m.iconColor} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-3xl">{m.icon}</span>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full ${m.delaiClass || 'bg-surface-container-high text-on-surface-variant'} font-label-sm text-label-sm`}>
                    {m.delai}
                  </span>
                </div>
                <h3 className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors">{m.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-2">{m.description}</p>
              </div>
              <div className="mt-space-lg pt-space-sm flex items-center justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-secondary">{m.prixLabel}</span>
                  <p className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {m.prix} <span className="text-body-md font-normal text-on-surface-variant">{m.prixUnite}</span>
                  </p>
                </div>
                <button className="px-3.5 py-2 rounded-lg bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary font-label-md text-label-md transition-colors">
                  Obtenir un tarif
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="font-label-md text-label-md uppercase tracking-wider text-primary">Processus Simplifié & Protégé</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Vos travaux en 3 étapes sans friction</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            Fini les devis flous, les acomptes perdus et les artisans injoignables. Fundi encadre chaque étape avec rigueur.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg relative">
          {STEPS.map((s) => (
            <div key={s.num} className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-24 h-24 ${s.decor} rounded-bl-full pointer-events-none`} />
              <div>
                <div className={`w-12 h-12 rounded-full ${s.bg} ${s.text} font-headline-sm text-headline-sm flex items-center justify-center mb-space-md shadow-md`}>{s.num}</div>
                <h3 className="font-title-md text-title-md text-on-surface mb-2">{s.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{s.description}</p>
              </div>
              <div className="mt-space-lg p-3 rounded-lg bg-surface-container-low flex items-center gap-2">
                <span className={`material-symbols-outlined ${s.iconColor} text-lg`}>{s.icon}</span>
                <span className="font-label-sm text-label-sm text-on-surface">{s.footer}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Artisans() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div>
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary">Transparence Totale</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Exemples d'artisans labellisés Fundi</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">Consultez leurs diplômes, assurances et récents avis de clients du quartier.</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high flex items-center justify-center transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button className="w-10 h-10 rounded-full bg-primary text-on-primary hover:bg-primary-container flex items-center justify-center transition-colors">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {ARTISANS.map((a) => (
            <div key={a.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 w-full bg-surface-container">
                <img className="w-full h-full object-cover" alt={a.alt} src={a.image} />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  Vérifié Fundi
                </span>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-surface/90 text-on-surface font-label-sm text-label-sm backdrop-blur">
                  {a.availability}
                </span>
              </div>
              <div className="p-space-lg space-y-space-md">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-title-md text-title-md text-on-surface">{a.name}</h3>
                    <span className="flex items-center gap-1 font-label-md text-label-md text-on-surface">
                      <span className="material-symbols-outlined text-primary text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      {a.rating} <span className="text-on-surface-variant font-normal">({a.reviews})</span>
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-sm text-secondary">location_on</span>
                    {a.company}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {a.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-surface-container font-label-sm text-label-sm text-on-surface-variant">{t}</span>
                  ))}
                </div>
                <div className="pt-space-xs flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-secondary">{a.guarantee}</span>
                  <button className="px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all">
                    Demander un devis direct
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustCommitments() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="bg-inverse-surface text-inverse-on-surface rounded-xl p-space-lg md:p-space-xl overflow-hidden relative">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="max-w-3xl mb-space-xl">
            <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-md text-label-md">Charte de Confiance Fundi</span>
            <h2 className="font-headline-lg text-headline-lg text-inverse-on-surface mt-3">
              Pourquoi 98% de nos clients recommandent Fundi à leurs proches
            </h2>
            <p className="font-body-lg text-body-lg text-surface-variant/80 mt-2">
              Nous avons éliminé les risques inhérents aux chantiers grâce à des garde-fous juridiques, financiers et opérationnels stricts.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
            {COMMITMENTS.map((c) => (
              <div key={c.title} className="bg-surface-container-highest/10 backdrop-blur p-space-md rounded-lg space-y-space-sm">
                <div className={`w-12 h-12 rounded-lg ${c.iconBg} flex items-center justify-center`}>
                  <span className="material-symbols-outlined text-2xl">{c.icon}</span>
                </div>
                <h3 className="font-title-md text-title-md text-inverse-on-surface">{c.title}</h3>
                <p className="font-body-md text-body-md text-surface-variant/75">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="font-label-md text-label-md uppercase tracking-wider text-primary">Preuves par l'Image</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Réalisations récentes & avis réels</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">Plus de 48 000 chantiers clôturés avec succès partout en France.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
          {TEMOIGNAGES.map((t) => (
            <div key={t.id} className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
              <div className="grid grid-cols-2 gap-space-sm">
                <div className="relative rounded-lg overflow-hidden h-52">
                  <img className="w-full h-full object-cover filter grayscale contrast-125" alt="Avant" src={t.beforeImg} />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-surface/90 text-on-surface font-label-sm text-label-sm backdrop-blur">Avant</span>
                </div>
                <div className="relative rounded-lg overflow-hidden h-52">
                  <img className="w-full h-full object-cover" alt="Après" src={t.afterImg} />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shadow-sm font-semibold">{t.afterLabel}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 text-primary">
                {[1,2,3,4,5].map((i) => (
                  <span key={i} className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                ))}
                <span className="text-on-surface font-label-md text-label-md ml-1 font-bold">5.0 / 5</span>
              </div>
              <blockquote className="font-body-lg text-body-lg text-on-surface italic">"{t.quote}"</blockquote>
              <div className="flex items-center justify-between pt-space-xs">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${t.initialsBg} flex items-center justify-center font-bold ${t.initialsColor}`}>{t.initials}</div>
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface font-bold">{t.name}</p>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">{t.context}</p>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm text-tertiary font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">verified</span> Chantier certifié
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArtisanCTA() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="bg-surface-container rounded-xl overflow-hidden shadow-lg border-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-space-lg md:p-space-xl space-y-space-md">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md">
                <span className="material-symbols-outlined text-base">handyman</span>
                <span>Espace Pros du BTP</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Vous êtes un artisan qualifié ? Développez votre activité sans prospection stérile.
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Concentrez-vous sur votre savoir-faire : Fundi vous connecte à des chantiers solvables dans votre secteur, sans commission prédatrice et avec une facturation automatisée.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-xs">
                <div className="p-3 bg-surface-container-lowest rounded-lg shadow-sm">
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">0 €</span>
                  <p className="font-label-md text-label-md text-on-surface font-semibold mt-1">Frais d'adhésion</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Aucun abonnement contraignant</p>
                </div>
                <div className="p-3 bg-surface-container-lowest rounded-lg shadow-sm">
                  <span className="font-headline-sm text-headline-sm text-tertiary font-bold">100%</span>
                  <p className="font-label-md text-label-md text-on-surface font-semibold mt-1">Paiements garantis</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Acomptes bloqués dès acceptation</p>
                </div>
                <div className="p-3 bg-surface-container-lowest rounded-lg shadow-sm">
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">25 km</span>
                  <p className="font-label-md text-label-md text-on-surface font-semibold mt-1">Rayon sur-mesure</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Ne perdez plus de temps sur la route</p>
                </div>
              </div>
              <div className="pt-space-sm flex flex-col sm:flex-row items-center gap-space-sm">
                <a href="#" className="w-full sm:w-auto px-6 py-3.5 bg-on-background text-inverse-on-surface hover:bg-secondary rounded-lg font-label-lg text-label-lg font-semibold transition-all text-center">
                  Rejoindre le réseau d'artisans partenaires
                </a>
                <span className="font-body-md text-body-md text-on-surface-variant">Validation du dossier sous 48h</span>
              </div>
            </div>
            <div className="lg:col-span-5 h-full min-h-[360px] relative bg-surface-container-high">
              <img className="w-full h-full object-cover" alt="Artisan avec tablette"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk0G_0NwcPsrsNXrbw0-hqNgBgrHYslMxsIS_AN3JIysrkBwEkriKhOctWX6NletKSfkOF6s0vKd8ROfmPtqNbvQl5KJOUJdKVyNFzXTcUxu2Wt0F70ri-AJ0FQt8CjnULh39YoiM5XBVY0pTDFfnwwquYp5JJHgHbQoO85ucrKijVY_rNaaRXLp8gy08fXOB2R8amtZbURzgQ441rCCn4sUnlgmsIigcZB_fE04LyQj6xlg584m3t" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-5xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="text-center max-w-xl mx-auto mb-space-xl">
          <span className="font-label-md text-label-md uppercase tracking-wider text-primary">Questions Fréquentes</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Tout ce que vous devez savoir</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">La transparence est notre maître-mot. Pas de petites lignes cachées.</p>
        </div>
        <div className="space-y-space-sm">
          {FAQS.map((f) => (
            <details key={f.id} open={f.open}
              className="group bg-surface-container-lowest rounded-xl shadow-sm p-space-md [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h3 className="font-title-md text-title-md text-on-surface">{f.question}</h3>
                <span className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm pt-space-xs leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg">
        <div className="relative bg-primary text-on-primary rounded-2xl p-space-lg md:p-space-xl overflow-hidden shadow-2xl">
          <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-primary-container blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-on-primary-fixed/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-space-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-md text-label-md">
              <span className="material-symbols-outlined text-base">bolt</span>
              Interventions disponibles dès aujourd'hui
            </span>
            <h2 className="font-display-lg text-display-lg text-on-primary">
              Prêt à démarrer vos travaux en toute tranquillité ?
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary max-w-xl mx-auto">
              Déposez votre demande gratuitement en 2 minutes et recevez dès aujourd'hui les propositions d'artisans contrôlés près de chez vous.
            </p>
            <div className="pt-space-sm flex flex-col sm:flex-row items-center justify-center gap-space-sm">
              <a href="#" className="w-full sm:w-auto px-8 py-4 bg-surface text-on-surface hover:bg-surface-container-high rounded-lg font-label-lg text-label-lg font-bold shadow-lg transition-all transform active:scale-95 text-center">
                Obtenir 3 devis gratuits
              </a>
              <a href="#" className="w-full sm:w-auto px-6 py-4 bg-transparent hover:bg-primary-container text-on-primary rounded-lg font-label-lg text-label-lg font-semibold transition-all text-center">
                Contacter un conseiller travaux
              </a>
            </div>
            <div className="pt-space-md flex flex-wrap items-center justify-center gap-space-lg text-on-primary font-label-sm text-label-sm">
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">lock</span> Données chiffrées & RGPD</span>
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">alarm</span> Devis moyen en 2h40</span>
              <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">sentiment_satisfied</span> 98.4% de clients satisfaits</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-surface-container-low mt-space-xl">
      <div className="bg-surface-container py-space-lg">
        <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {FOOTER_GARANTIES.map((g) => (
            <div key={g.title} className="flex items-center gap-space-md">
              <div className={`w-12 h-12 rounded-full ${g.bg} flex items-center justify-center shrink-0`}>
                <span className="material-symbols-outlined">{g.icon}</span>
              </div>
              <div>
                <h4 className="font-title-md text-title-md text-on-surface">{g.title}</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-margin md:px-margin-md lg:px-margin-lg py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-xl">
          <div className="lg:col-span-2 space-y-space-md">
            <div className="flex items-center gap-space-sm">
              <span className="font-headline-sm text-headline-sm text-primary">Fundi</span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
              La plateforme de référence reliant les particuliers et professionnels aux artisans certifiés du bâtiment. Rénovation, dépannage et travaux durables en toute sérénité.
            </p>
            <div className="flex flex-col gap-space-xs text-on-surface-variant font-body-md text-body-md">
              <span className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-base">mail</span> contact@fundi.fr
              </span>
              <span className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-base">call</span> 01 89 45 67 00 (Lun - Ven, 8h-19h)
              </span>
            </div>
          </div>

          {FOOTER_COLONNES.map((col) => (
            <div key={col.titre}>
              <h5 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wider mb-space-md">{col.titre}</h5>
              <ul className="space-y-space-sm font-body-md text-body-md">
                {col.liens.map((l) => (
                  <li key={l.path}>
                    <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-space-xl mt-space-xl flex flex-col sm:flex-row items-center justify-between gap-space-md font-body-md text-body-md text-on-surface-variant">
          <p>© 2025 Fundi Marketplace SAS. Tous droits réservés.</p>
          <div className="flex items-center gap-space-lg">
            <a href="#" className="hover:text-primary transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            <a href="#" className="hover:text-primary transition-colors">Sécurité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   3. APPLICATION PRINCIPALE
   ============================================================ */

export default function App() {
  return (
    <div className="bg-background font-body-md text-on-surface antialiased">
      <Header />
      <main className="w-full pt-20 bg-background">
        <div className="flex flex-col w-full">
          <Hero />
          <Categories />
          <HowItWorks />
          <Artisans />
          <TrustCommitments />
          <Testimonials />
          <ArtisanCTA />
          <FAQ />
          <FinalCTA />
        </div>
      </main>
      <Footer />
    </div>
  );
}