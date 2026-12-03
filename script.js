const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-menu');

menuToggle?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (menuToggle) menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* Traduction intégrée : le bouton bascule toute la page entre français et anglais. */
const translations = {
  "Qui je suis":"About me","Projets":"Projects","Expériences":"Experience","Compétences":"Skills","Engagements":"Community work","Diplômes":"Certifications","Contact":"Contact",
  "Portfolio · Parcours & compétences":"Portfolio · Background & skills","Gabriel Reichmann":"Gabriel Reichmann","Étudiant en 4ème année d'ingénieur en informatique":"4th year student in computer engineering student",
  "Un parcours construit autour du développement, des systèmes informatiques et de projets concrets, avec une curiosité particulière pour la cybersécurité et la technique.":"A background built around software development, IT systems and hands-on projects, with a particular interest in cybersecurity and technology.",
  "Découvrir mon parcours":"Explore my background","Me contacter":"Get in touch","Toujours en apprentissage":"Always learning",
  "01 / Présentation":"01 / About","Mon parcours, ma façon d'apprendre et ce qui me motive.":"My background, how I learn and what motivates me.","Construire, comprendre, améliorer.":"Build, understand, improve.",
  "Je suis Gabriel Reichmann, étudiant ingénieur en informatique à l'ESAIP. J'aime comprendre comment les systèmes fonctionnent, concevoir des solutions utiles et apprendre en passant par la pratique.":"I'm Gabriel Reichmann, a computer engineering student at ESAIP. I enjoy understanding how systems work, designing useful solutions and learning through hands-on practice.",
  "Mes expériences m'ont amené à travailler sur des sujets variés : développement d'un site web complet pour une école de musique, mobilité internationale à Hochschule Hof et projets techniques au sein d'Innov'Lab.":"My experience has covered a range of topics: building a complete website for a music school, studying abroad at Hochschule Hof and working on technical projects with Innov'Lab.",
  "Je cherche à relier les compétences techniques — développement, infrastructure et électronique — à des qualités de méthode, d'autonomie et de travail en équipe.":"I aim to combine technical skills in development, infrastructure and electronics with method, independence and teamwork.",
  "Formation":"Education","Cycle ingénieur informatique":"Computer engineering degree","Domaines":"Areas","IT & développement":"IT & development","Web · Systèmes · Cybersécurité":"Web · Systems · Cybersecurity","Ouverture":"International experience","International":"International","Semestre Erasmus à Hof, Allemagne":"Erasmus semester in Hof, Germany",
  "02 / Mise en pratique":"02 / Practical experience","Mes expériences":"My experience","& projets":"& projects","Trois expériences analysées à travers les missions, les compétences mobilisées et les apprentissages.":"Three experiences explored through responsibilities, skills and lessons learned.",
  "Stage":"Internship","Création d'un site web — École de musique privée":"Website development — Private music school","Concevoir et développer un site web complet pour répondre aux besoins d'une structure réelle.":"Design and build a complete website to meet the needs of a real organisation.",
  "Missions & réalisation":"Responsibilities & delivery","Compétences développées":"Skills developed","Développement web full-stack":"Full-stack web development","Analyse du besoin et conception":"Requirements analysis and design","Autonomie et résolution de problèmes":"Independence and problem-solving","Organisation et suivi d'un projet":"Project organisation and tracking","Communication avec un commanditaire":"Communication with a client","Analyse réflexive":"Reflection",
  "Mobilité internationale":"International mobility","Erasmus — Hochschule Hof":"Erasmus — Hochschule Hof","Étudier dans un environnement international et découvrir une autre approche de l'enseignement supérieur.":"Study in an international environment and discover a different approach to higher education.",
  "Expérience vécue":"Experience","Adaptation à un nouvel environnement":"Adapting to a new environment","Communication interculturelle":"Intercultural communication","Autonomie au quotidien":"Everyday independence","Ouverture d'esprit":"Open-mindedness","Capacité à apprendre dans un contexte différent":"Ability to learn in a different context",
  "03 / Prise de recul":"03 / Skills review","Compétences":"Skills","développées":"developed","Ce que ces expériences m'ont permis de mobiliser et de renforcer.":"What these experiences have allowed me to apply and strengthen.",
  "Développement & conception":"Development & design","Développement web":"Web development","Conception":"Design","Compétences techniques":"Technical skills","Maintenance":"Maintenance","Électronique":"Electronics","Impression 3D":"3D printing","Conduite de projet":"Project management","Organisation":"Organisation","Autonomie":"Independence","Résolution de problèmes":"Problem-solving","Compétences humaines":"Interpersonal skills","Équipe":"Teamwork","Adaptabilité":"Adaptability","Communication":"Communication","Compétences métiers":"Professional skills","Des savoir-faire transférables au monde professionnel":"Transferable professional skills",
  "04 / Engagements · 2025–2027":"04 / Community work · 2025–2027","Mes engagements":"My community work","bénévoles":"& volunteering","Des projets associatifs où je mets en pratique mes compétences en électronique, réparation informatique et conception 3D.":"Association projects where I apply my skills in electronics, computer repair and 3D design.",
  "Membre actif · Projets techniques et fabrication":"Active member · Technical projects and fabrication","Membre actif de l'association":"Active association member","Bornes d'arcade":"Arcade machine","Montage et câblage de l'électronique de la borne":"Assembly and wiring of the arcade machine electronics","Imprimantes 3D":"3D printers","Remontage, remplacement de composants et remise en fonctionnement":"Reassembly, component replacement and restoration","Conception 3D":"3D design","Modélisation et création de supports imprimés en 3D":"Modelling and creating 3D-printed supports",
  "Responsable du site ESAIP Repair":"ESAIP Repair website manager","Cartes graphiques":"Graphics cards","Diagnostic et réparation de cartes graphiques":"Graphics card diagnostics and repairs","PC portables":"Laptops","Remplacement de pâte thermique et maintenance":"Thermal paste replacement and maintenance","Responsabilité web":"Website management","Gestion et suivi du site ESAIP Repair":"Management and maintenance of the ESAIP Repair website","Ce que cela m'apporte":"What I gain from this experience",
  "En images":"In pictures","Quelques réalisations":"Selected projects","Ajoute tes photos dans le dossier":"Add your photos to the folder","en conservant les noms indiqués sous chaque emplacement.":"using the filenames shown below each image.",
  "Maintenance informatique":"Computer maintenance","Réparation de cartes graphiques et entretien de PC ·":"Graphics card repair and PC maintenance ·","Remise en état des imprimantes 3D":"3D printer restoration","Remontage et remplacement de pièces ·":"Reassembly and parts replacement ·","Responsabilité du site et activité de réparation ·":"Website management and repair work ·","Modélisation de supports destinés à l'impression 3D ·":"3D modelling of supports for printing ·",
  "05 / Certifications & formations":"05 / Certifications & training","Mes":"My","diplômes":"qualifications","& certifications":"& certifications","Des certifications techniques qui témoignent de mon investissement dans les réseaux, les systèmes et les outils numériques.":"Technical certifications reflecting my interest in networking, systems and digital tools.",
  "Parcours CCNA · 1 à 5":"CCNA pathway · 1 to 5","Certifications et modules du parcours Cisco, du niveau introductif (ITN) jusqu'à":"Cisco courses and certifications, from introductory level (ITN) through to","Réseaux":"Networking","Infrastructure":"Infrastructure","CyberOps Associate":"CyberOps Associate","Certification / formation MathWorks":"MathWorks certification / training","Formation et validation de compétences autour de l'environnement et des outils MathWorks.":"Training and skills development using the MathWorks environment and tools.",
  "Les justificatifs et détails des certifications peuvent être communiqués sur demande.":"Proof and further details of these certifications are available on request.","N'hésitez pas à me contacter":"Please feel free to contact me",
  "06 / Autres réalisations":"06 / Other projects","Quelques repères":"A few","techniques":"technical highlights","Des projets personnels et académiques qui complètent mon parcours.":"Personal and academic projects that complement my background.","Simulateur spatial":"Space simulator","Scripts FiveM":"FiveM scripts","Blog Erasmus":"Erasmus blog","NAS & services":"NAS & services","Voir sur GitHub":"View on GitHub","Voir le site":"Visit website",
  "07 / Échangeons":"07 / Get in touch","Un projet ou une":"A project or an","opportunité":"opportunity","Je suis disponible pour échanger autour de mon parcours, de mes projets et de futures opportunités dans l'informatique.":"I'm happy to discuss my background, projects and future opportunities in IT.",
  "Email":"Email","Mon profil professionnel":"My professional profile","Mes dépôts et projets":"My repositories and projects","Retour en haut ↑":"Back to top ↑",
  "Prise en compte du besoin de l'école, conception de la solution et réalisation du site sur l'ensemble de la stack. Le projet m'a amené à suivre une démarche complète, de la réflexion initiale jusqu'à la mise en œuvre.":"Understanding the school's needs, designing the solution and building the website across the full stack. The project involved an end-to-end process, from initial planning through implementation.",
  "Cette expérience m'a fait passer d'exercices techniques à une réalisation destinée à un utilisateur réel. J'ai appris à prendre en compte les attentes du client, à faire des choix cohérents et à considérer le site comme un ensemble — interface, logique applicative et fonctionnement global.":"This experience took me beyond technical exercises to building something for a real user. I learned to consider the client's expectations, make consistent decisions and approach the website as a whole: interface, application logic and overall operation.",
  "Réalisation d'un séjour Erasmus à la Hochschule Hof. Cette mobilité m'a permis d'évoluer dans un nouvel environnement académique, de m'adapter à d'autres méthodes de travail et de vivre une expérience interculturelle.":"I completed an Erasmus stay at Hochschule Hof. This mobility gave me the opportunity to study in a new academic environment, adapt to different working methods and gain an intercultural experience.",
  "Cette mobilité m'a appris à sortir de mes habitudes et à m'adapter à un cadre nouveau. Au-delà des connaissances académiques, elle a renforcé mon autonomie, ma capacité d'adaptation et mon aisance dans un contexte international.":"This mobility taught me to step outside my habits and adapt to a new environment. Beyond academic knowledge, it strengthened my independence, adaptability and confidence in an international setting.",
  "Au sein d'Innov'Lab, je participe à la remise en état d'équipements et à la réalisation de projets concrets. Je prends en charge des interventions pratiques, de l'assemblage à la mise au point, en mobilisant des compétences en électronique, en mécanique et en fabrication numérique.":"At Innov'Lab, I help restore equipment and deliver practical projects. I take part in hands-on work, from assembly to testing, using skills in electronics, mechanics and digital fabrication.",
  "Diagnostic, assemblage, câblage, maintenance, modélisation 3D, impression 3D et travail en équipe. Ces projets m'apprennent à partir d'un besoin concret, à trouver une solution technique et à la tester jusqu'à obtenir un résultat fonctionnel.":"Diagnostics, assembly, wiring, maintenance, 3D modelling, 3D printing and teamwork. These projects teach me to start from a practical need, find a technical solution and test it until it works.",
  "Je suis responsable du site ESAIP Repair et participe aux activités de réparation de matériel informatique. J'interviens sur différents équipements afin de prolonger leur durée de vie et de leur rendre leur fonctionnement.":"I manage the ESAIP Repair website and take part in computer repair activities. I work on different devices to extend their lifespan and restore them to working order.",
  "Cette responsabilité associe organisation, autonomie et compétences techniques. Elle me permet de développer une démarche méthodique : identifier une panne, rechercher son origine, intervenir avec soin puis vérifier le résultat.":"This responsibility combines organisation, independence and technical skills. It helps me develop a methodical approach: identify a fault, find its cause, carry out the repair carefully and check the result.",
  "Analyser un besoin, concevoir une solution et réaliser un site web sur l'ensemble de la stack.":"Analyse a need, design a solution and build a full-stack website.",
  "Diagnostiquer un équipement, comprendre son fonctionnement et intervenir sur des éléments matériels et électriques.":"Diagnose equipment, understand how it works and work on hardware and electrical components.",
  "Structurer son travail, avancer par étapes, rechercher des solutions et prendre en compte les besoins des utilisateurs.":"Structure work, progress step by step, find solutions and consider users' needs.",
  "Collaborer, communiquer, s'adapter à des interlocuteurs et environnements différents.":"Collaborate, communicate and adapt to different people and environments.",
  "Développer et faire évoluer une solution informatique":"Develop and improve an IT solution",
  "Comprendre un besoin et le traduire en réalisation concrète":"Understand a need and turn it into a practical outcome",
  "Diagnostiquer un dysfonctionnement technique":"Diagnose a technical issue",
  "Documenter, organiser et suivre son travail":"Document, organise and track work",
  "Travailler en équipe dans un contexte multiculturel":"Work in a team in a multicultural environment",
  "Montage et câblage de l'électronique de la borne":"Assembly and wiring of the arcade machine electronics",
  "Au fil de mes expériences, je développe une approche concrète et polyvalente de l'informatique.":"Through my experiences, I am developing a practical and versatile approach to IT.",
  "05 / Certifications & formations":"05 / Certifications & training",
  "Des certifications techniques qui témoignent de mon investissement dans les réseaux, les systèmes et les outils numériques.":"Technical certifications reflecting my interest in networking, systems and digital tools.",
  "Parcours CCNA · 1 à 5":"CCNA pathway · 1 to 5",
  "Certifications et modules du parcours Cisco, du niveau introductif (ITN) jusqu'à":"Cisco courses and certifications, from the introductory level (ITN) through to",
  "Réseaux":"Networking","Infrastructure":"Infrastructure","Cybersécurité":"Cybersecurity",
  "Certification / formation MathWorks":"MathWorks certification / training",
  "Formation et validation de compétences autour de l'environnement et des outils MathWorks.":"Training and skills development using the MathWorks environment and tools.",
  "Les justificatifs et détails des certifications peuvent être communiqués sur demande.":"Proof and further details of these certifications are available on request.",
  "N'hésitez pas à me contacter":"Please feel free to contact me",
  "06 / Autres réalisations":"06 / Other projects",
  "07 / Échangeons":"07 / Get in touch",
  "Discutons  ?":"Let's Talk ?"
};

const languageButton = document.querySelector('.language-toggle');
let currentLanguage = 'fr';
const originalTextNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  const original = node.nodeValue;
  const trimmed = original.trim();
  if (trimmed) originalTextNodes.push({node, original, trimmed});
}
function setLanguage(language) {
  currentLanguage = language;
  originalTextNodes.forEach(({node, original, trimmed}) => {
    const leading = original.match(/^\s*/)?.[0] || '';
    const trailing = original.match(/\s*$/)?.[0] || '';
    const translated = translations[trimmed];
    node.nodeValue = language === 'en' && translated ? leading + translated + trailing : original;
  });
  document.documentElement.lang = language;
  if (languageButton) {
    languageButton.textContent = language === 'fr' ? 'EN' : 'FR';
    languageButton.setAttribute('aria-label', language === 'fr' ? 'Switch to English' : 'Passer en français');
  }
}
languageButton?.addEventListener('click', () => setLanguage(currentLanguage === 'fr' ? 'en' : 'fr'));

/* Les images absentes sont remplacées par un emplacement visuel discret. */
document.querySelectorAll('.gallery-item img').forEach(img => {
  const markMissing = () => img.closest('.gallery-item')?.classList.add('image-missing');
  img.addEventListener('error', markMissing);
  if (img.complete && img.naturalWidth === 0) markMissing();
});


