const translations = {
  'no': {
    'carouselLabel': 'Prosjektkarusell',
    'carouselInstructions': 'Prosjekter. Bruk venstre og høyre piltast for å bla.',
    'carouselPrevious': 'Forrige prosjekter',
    'carouselNext': 'Neste prosjekter',
    'carouselNavigation': 'Velg prosjektvisning',
    'carouselShowRange': 'Vis prosjekt {first}–{last} av {total}',
    'carouselShowSingle': 'Vis prosjekt {first} av {total}',
    'carouselStatusRange': 'Prosjekt {first}–{last} av {total}',
    'carouselStatusSingle': 'Prosjekt {first} av {total}',
    'storageIllustrationAlt': 'Illustrasjon av Azure Storage Lab, ikke et skjermbilde.',
    'bicepIllustrationAlt': 'Illustrasjon av Azure Bicep, ikke et skjermbilde.',
    'jobIllustrationAlt': 'Illustrasjon av Job Tracker, ikke et skjermbilde.',
    'cleanIllustrationAlt': 'Illustrasjon av CleanPlan, ikke et skjermbilde.',
    'home': 'Hjem',
    'projects': 'Prosjekter',
    'about': 'Om meg',
    'skills': 'Kompetanse',
    'contact': 'Kontakt',
    'intro':
      'Nyutdannet dataingeniør med interesse for Microsoft Azure, IT-drift, sikkerhet og automatisering.',
    'view': 'Se prosjekter',
    'emailme': 'Kontakt meg',
    'projectintro': 'Praktiske prosjekter innen sky, utvikling og automatisering.',
    'abouttitle': 'Kort om meg',
    'abouttext':
      'Jeg har bachelor i dataingeniørfag fra Høgskulen på Vestlandet. Jeg ønsker å utvikle en langsiktig karriere innen IT-drift og skyteknologi.',
    'fact1': 'Microsoft Azure Fundamentals (AZ-900) fullført. Arbeider mot AZ-104.',
    'fact2': 'Praktisk erfaring gjennom egne Azure- og utviklingsprosjekter.',
    'fact3': '11 års arbeidserfaring fra helsevesenet.',
    'portrait': 'Plass til personlig portrett',
    'skilltitle':
      'Fagområder jeg utvikler meg innen',
    'skillOperations': 'Systemutvikling & DevOps',
    'skillInfrastructure': 'Databaser & SQL',
    'skillAzure': 'Microsoft Azure',
    'skillSecurity': 'IT-sikkerhet',
    'skillintro': 'Teknologier og verktøy jeg bruker og utvikler meg videre i.',
    'certs': 'Sertifiseringer',
    'done': 'Fullført',
    'progress': 'Under arbeid',
    'contacttitle': 'Ta gjerne kontakt',
    'contactintro': 'Jeg er åpen for relevante jobbmuligheter, samtaler og samarbeid.',
    'email': 'E-post',
    'back': 'Tilbake til prosjekter',
    'tech': 'Teknologier og temaer',
    'screens': 'Skjermbilder',
    'placeholder': 'Prosjektskjermbilder legges til når de er tilgjengelige.',
    'details': 'Utforsk prosjektet',
    'skip': 'Hopp til innhold',
    'menu': 'Åpne navigasjon',
    'azure-storage':
      'Praktisk Azure-prosjekt med Storage Account, privat Blob Container, Microsoft Entra ID, RBAC, overvåking, sikkerhet og kostnadskontroll.',
    'azure-bicep':
      'Praktisk prosjekt for å lære automatisert opprettelse og administrasjon av Azure-ressurser ved hjelp av Bicep og Azure CLI.',
    'job-tracker': 'Fullstack webapplikasjon for å administrere jobbsøknader.',
    'cleanplan':
      'Webapplikasjon for administrasjon av eiendommer, brukere, oppgaver og tilgangsstyring.',
    'IT-drift': 'IT-drift',
    'Nettverk': 'Nettverk',
    'Sikkerhet': 'Sikkerhet',
    'openwebsite': 'Åpne nettside',
    'projectabout': 'Om prosjektet',
    'projectwork': 'Dette har jeg arbeidet med',
    'projectskills': 'Praktisk kompetanse',
    'projecttools': 'Teknologier og verktøy',
    'projectresources': 'Kode og dokumentasjon',
    'projectresourcesintro': 'Se kildekode og prosjektdokumentasjon på GitHub.',
    'projectlab': 'Praktisk laboratorieprosjekt',
    'projectlearning': 'Praktisk lab · videre læring',
    'projectdeveloping': 'Publisert · under videre utvikling',
    'projectgithubdocs': 'Se dokumentasjon på GitHub',
    'projectgithubbicep': 'Se kode og dokumentasjon på GitHub',
    'projectgithubcode': 'Se kode på GitHub',
    'azure-storage-about':
      'I dette prosjektet opprettet og administrerte jeg en Azure Storage Account med en privat Blob Container. Formålet var å få praktisk erfaring med sikker fillagring, identitetsbasert tilgang, overvåking og kostnadskontroll i Azure.',
    'azure-storage-work-0':
      'Opprettet en Storage Account og en privat Blob Container, og lastet opp en testfil.',
    'azure-storage-work-1':
      'Administrerte tilgang med Microsoft Entra ID og RBAC på containernivå, og blokkerte anonym Blob-tilgang.',
    'azure-storage-work-2':
      'Begrenset nettverkstilgang til valgte nettverk og IP-adresser, og arbeidet med soft delete for beskyttelse mot utilsiktet sletting.',
    'azure-storage-work-3':
      'Brukte Azure Monitor til å følge transaksjoner, konfigurerte varsler og kontrollerte kostnader i Azure Cost Management.',
    'azure-storage-skills':
      'Prosjektet demonstrerer praktisk administrasjon av Azure-lagring, rollebasert tilgang, nettverksbegrensninger, databeskyttelse og driftsovervåking. Det viser også hvordan sikkerhetsinnstillinger og varsler kan kontrolleres i en avgrenset lab.',
    'azure-storage-note':
      'Gjennomført som laboratorieøvelse, ikke som en produksjonsløsning.',
    'azure-bicep-about':
      'Jeg bruker Azure Bicep og Azure CLI til å definere, opprette og administrere Azure-ressurser med Infrastructure as Code. I denne laben har jeg opprettet og oppdatert en Storage Account gjennom kode, med validering og forhåndsvisning av endringer før utrulling.',
    'azure-bicep-work-0':
      'Definerte en Storage Account i en Bicep-mal med parametere, sikkerhetsinnstillinger og ressursmerking.',
    'azure-bicep-work-1':
      'Kompilerte Bicep til en ARM-mal og validerte konfigurasjonen med Azure CLI.',
    'azure-bicep-work-2':
      'Brukte What-If før utrulling, og opprettet og oppdaterte lagringskontoen via Azure CLI.',
    'azure-bicep-work-3':
      'Kontrollerte gjentatt utrulling med What-If og dokumenterte resultatet av sikkerhetskonfigurasjon og ressursmerking.',
    'azure-bicep-skills':
      'Prosjektet demonstrerer deklarativ ressursadministrasjon, automatisert utrulling og kontroll av infrastrukturendringer. Praktiske læringsmål er å forstå parametere, validering, What-If og idempotens, slik at samme konfigurasjon kan gjenskapes på en kontrollert måte.',
    'azure-bicep-note':
      'Den dokumenterte Storage-laben er gjennomført. Jeg fortsetter å utvikle kompetansen min innen Bicep, Azure CLI og Infrastructure as Code.',
    'job-tracker-about':
      'Job Tracker er en fullstack-applikasjon som gir struktur og oversikt i jobbsøkerprosessen. Brukere kan registrere seg, logge inn og administrere egne jobbsøknader fra en samlet søknadsoversikt.',
    'job-tracker-work-0':
      'Implementert registrering og innlogging med Spring Security og JWT-basert autentisering.',
    'job-tracker-work-1':
      'Utviklet en søknadsoversikt for å opprette, vise og administrere jobbsøknader.',
    'job-tracker-work-2': 'Lagt til statusoppdatering og filtrering etter søknadsstatus.',
    'job-tracker-work-3':
      'Koblet et HTML-, CSS- og JavaScript-grensesnitt til en Spring Boot-backend og PostgreSQL-database.',
    'job-tracker-skills':
      'Prosjektet demonstrerer fullstack-utvikling, autentisering, databasehåndtering og samspillet mellom frontend og backend. Det viser praktisk arbeid med en publisert webapplikasjon og en strukturert flyt for å håndtere brukerens data.',
    'job-tracker-note': 'En MVP er publisert. Applikasjonen er under videre utvikling.',
    'cleanplan-about':
      'CleanPlan er en webapplikasjon for administrasjon av eiendommer, oppgaver, brukere og tilgangsstyring. Formålet er å samle eiendomsadministrasjon og oppfølging av oppgaver i ett grensesnitt, med ulike visninger for ulike brukerroller.',
    'cleanplan-work-0':
      'Utviklet grensesnitt for administrasjon av flere eiendommer og tilhørende brukere.',
    'cleanplan-work-1':
      'Arbeidet med rollebasert tilgangsstyring og egne visninger for administratorer og beboere.',
    'cleanplan-work-2':
      'Laget funksjonalitet for organisering og oppfølging av oppgaver knyttet til eiendommer.',
    'cleanplan-work-3':
      'Brukt Supabase og PostgreSQL sammen med HTML, CSS og JavaScript for lagring og presentasjon av data.',
    'cleanplan-skills':
      'Prosjektet demonstrerer arbeid med datadrevne webgrensesnitt, brukerroller og sammenhengen mellom eiendommer, oppgaver og brukere. Det gir praktisk erfaring med å strukturere administrasjonsflyter og arbeide med tilgang til data.',
    'cleanplan-note':
      'Applikasjonen er under videre utvikling. Beskrivelsen gjelder funksjonaliteten jeg har arbeidet med, og innebærer ikke at alle funksjoner er ferdigstilt.',
    'portraitalt': 'Portrett av Anday Semere i mørk dressjakke og hvit skjorte.',
    'heroSubtitle': 'Dataingeniør | Systemutvikling | Azure og Dataplattform',
    'heroDescription':
      'Motivert for å utvikle sikre og skalerbare skyløsninger, dataplattformer og automatisert drift.',
    'homeStorage':
      'Privat Blob-lagring med Entra ID, RBAC, overvåking og kostnadskontroll.',
    'homeBicep': 'Azure-ressurser definert og administrert med Bicep og Azure CLI.',
    'homeCleanPlan': 'Administrasjon av eiendommer, oppgaver, brukere og tilganger.',
    'homeAbout':
      'Jeg har en bachelor i dataingeniørfag fra Høgskulen på Vestlandet og en sterk interesse for Microsoft Azure, dataplattformer, systemutvikling og informasjonssikkerhet.',
    'homeCertification': 'AZ-900 fullført · arbeider mot AZ-104.',
    'homeExperience': 'Praktisk erfaring fra egne Azure- og utviklingsprosjekter.',
    'homeHealthcare': '11 år i helsevesenet.',
  },
  'en': {
    'carouselLabel': 'Project carousel',
    'carouselInstructions': 'Projects. Use the left and right arrow keys to browse.',
    'carouselPrevious': 'Previous projects',
    'carouselNext': 'Next projects',
    'carouselNavigation': 'Choose project view',
    'carouselShowRange': 'Show projects {first}–{last} of {total}',
    'carouselShowSingle': 'Show project {first} of {total}',
    'carouselStatusRange': 'Projects {first}–{last} of {total}',
    'carouselStatusSingle': 'Project {first} of {total}',
    'storageIllustrationAlt': 'Illustration of Azure Storage Lab, not a screenshot.',
    'bicepIllustrationAlt': 'Illustration of Azure Bicep, not a screenshot.',
    'jobIllustrationAlt': 'Illustration of Job Tracker, not a screenshot.',
    'cleanIllustrationAlt': 'Illustration of CleanPlan, not a screenshot.',
    'home': 'Home',
    'projects': 'Projects',
    'about': 'About me',
    'skills': 'Skills',
    'contact': 'Contact',
    'intro':
      'Recent computer engineering graduate interested in Microsoft Azure, IT operations, security and automation.',
    'view': 'View projects',
    'emailme': 'Contact me',
    'projectintro': 'Practical projects in cloud, development and automation.',
    'abouttitle': 'A little about me',
    'abouttext':
      'I completed my bachelor’s degree in computer engineering at Western Norway University of Applied Sciences. I aim to build a long-term career in IT operations and cloud technology.',
    'fact1': 'Microsoft Azure Fundamentals (AZ-900) completed. Working towards AZ-104.',
    'fact2': 'Hands-on experience through personal Azure and development projects.',
    'fact3': '11 years of experience in healthcare.',
    'portrait': 'Space for a personal portrait',
    'skilltitle':
      "Areas I'm Developing My Skills In",
    'skillOperations': 'Software Development & DevOps',
    'skillInfrastructure': 'Databases & SQL',
    'skillAzure': 'Microsoft Azure',
    'skillSecurity': 'IT Security',
    'skillintro': 'Technologies and tools I use and continue to learn.',
    'certs': 'Certifications',
    'done': 'Completed',
    'progress': 'In progress',
    'contacttitle': 'Let’s get in touch',
    'contactintro':
      'I am open to relevant job opportunities, conversations and collaboration.',
    'email': 'Email',
    'back': 'Back to projects',
    'tech': 'Technologies and topics',
    'screens': 'Screenshots',
    'placeholder': 'Project screenshots will be added when available.',
    'details': 'Explore project',
    'skip': 'Skip to content',
    'menu': 'Open navigation',
    'azure-storage':
      'A practical Azure project covering Storage Account, private Blob Container, Microsoft Entra ID, RBAC, monitoring, security and cost control.',
    'azure-bicep':
      'A hands-on learning project for automated provisioning and management of Azure resources using Bicep and Azure CLI.',
    'job-tracker': 'A full-stack web application for managing job applications.',
    'cleanplan':
      'A web application for managing properties, users, tasks and access control.',
    'IT-drift': 'IT operations',
    'Nettverk': 'Networking',
    'Sikkerhet': 'Security',
    'openwebsite': 'Open website',
    'projectabout': 'About the project',
    'projectwork': 'What I worked on',
    'projectskills': 'Practical skills',
    'projecttools': 'Technologies and tools',
    'projectresources': 'Code and documentation',
    'projectresourcesintro':
      'Explore the source code and project documentation on GitHub.',
    'projectlab': 'Hands-on lab project',
    'projectlearning': 'Hands-on lab · ongoing learning',
    'projectdeveloping': 'Live · ongoing development',
    'projectgithubdocs': 'View documentation on GitHub',
    'projectgithubbicep': 'View code and documentation on GitHub',
    'projectgithubcode': 'View code on GitHub',
    'azure-storage-about':
      'In this project, I created and managed an Azure Storage Account with a private Blob Container. The goal was to gain hands-on experience with secure file storage, identity-based access, monitoring and cost control in Azure.',
    'azure-storage-work-0':
      'Created a Storage Account and a private Blob Container, and uploaded a test file.',
    'azure-storage-work-1':
      'Managed access using Microsoft Entra ID and container-level RBAC, and blocked anonymous Blob access.',
    'azure-storage-work-2':
      'Restricted network access to selected networks and IP addresses, and worked with soft delete to protect against accidental deletion.',
    'azure-storage-work-3':
      'Used Azure Monitor to track transactions, configured alerts and reviewed costs in Azure Cost Management.',
    'azure-storage-skills':
      'The project demonstrates hands-on Azure storage administration, role-based access, network restrictions, data protection and operational monitoring. It also shows how security settings and alerts can be checked in a focused lab.',
    'azure-storage-note':
      'Completed as a lab exercise, rather than a production deployment.',
    'azure-bicep-about':
      'I use Azure Bicep and Azure CLI to define, provision and manage Azure resources with Infrastructure as Code. In this lab, I created and updated a Storage Account through code, validating the template and previewing changes before deployment.',
    'azure-bicep-work-0':
      'Defined a Storage Account in a Bicep template with parameters, security settings and resource tags.',
    'azure-bicep-work-1':
      'Compiled Bicep into an ARM template and validated the configuration using Azure CLI.',
    'azure-bicep-work-2':
      'Used What-If before deployment, then created and updated the Storage Account using Azure CLI.',
    'azure-bicep-work-3':
      'Checked repeated deployment using What-If and documented the security configuration and resource tags.',
    'azure-bicep-skills':
      'The project demonstrates declarative resource management, automated deployment and infrastructure change control. Practical learning goals include understanding parameters, validation, What-If and idempotency so the same configuration can be reproduced in a controlled way.',
    'azure-bicep-note':
      'The documented Storage lab has been completed. I am continuing to develop my skills in Bicep, Azure CLI and Infrastructure as Code.',
    'job-tracker-about':
      'Job Tracker is a full-stack application that brings structure and visibility to the job search process. Users can register, sign in and manage their job applications from a single overview.',
    'job-tracker-work-0':
      'Implemented registration and sign-in using Spring Security and JWT-based authentication.',
    'job-tracker-work-1':
      'Built an application overview for creating, viewing and managing job applications.',
    'job-tracker-work-2': 'Added status updates and filtering by application status.',
    'job-tracker-work-3':
      'Connected an HTML, CSS and JavaScript interface to a Spring Boot backend and PostgreSQL database.',
    'job-tracker-skills':
      'The project demonstrates full-stack development, authentication, database management and communication between frontend and backend. It shows practical work on a deployed web application and a structured flow for managing user data.',
    'job-tracker-note': 'An MVP is live. Development of the application is ongoing.',
    'cleanplan-about':
      'CleanPlan is a web application for managing properties, tasks, users and access control. Its purpose is to bring property administration and task follow-up into one interface, with different views for different user roles.',
    'cleanplan-work-0':
      'Developed interfaces for managing multiple properties and their users.',
    'cleanplan-work-1':
      'Worked with role-based access control and separate views for administrators and residents.',
    'cleanplan-work-2':
      'Built functionality for organizing and following up on property-related tasks.',
    'cleanplan-work-3':
      'Used Supabase and PostgreSQL with HTML, CSS and JavaScript to store and present data.',
    'cleanplan-skills':
      'The project demonstrates work on data-driven web interfaces, user roles and the relationships between properties, tasks and users. It provides practical experience in structuring administration workflows and working with data access.',
    'cleanplan-note':
      'The application is under ongoing development. This description covers functionality I have worked on and does not imply that every feature is complete.',
    'portraitalt':
      'Portrait of Anday Semere wearing a dark suit jacket and a white shirt.',
    'heroSubtitle': 'Computer Engineer | Software Development | Azure & Data Platforms',
    'heroDescription':
      'Motivated to develop secure and scalable cloud solutions, data platforms and automated operations.',
    'homeStorage':
      'Private Blob storage with Entra ID, RBAC, monitoring and cost control.',
    'homeBicep': 'Azure resources defined and managed using Bicep and Azure CLI.',
    'homeCleanPlan': 'Management of properties, tasks, users and access.',
    'homeAbout':
      "I hold a bachelor's degree in Computer Engineering from Western Norway University of Applied Sciences and have a strong interest in Microsoft Azure, data platforms, software development, and information security.",
    'homeCertification': 'AZ-900 completed · working towards AZ-104.',
    'homeExperience': 'Hands-on experience from personal Azure and development projects.',
    'homeHealthcare': '11 years in healthcare.',
  },
};
function setLanguage(language) {
  const lang = language === 'en' ? 'en' : 'no';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  document
    .querySelectorAll('[data-i18n-alt]')
    .forEach((el) => el.setAttribute('alt', translations[lang][el.dataset.i18nAlt]));
  document
    .querySelectorAll('[data-i18n-aria]')
    .forEach((el) =>
      el.setAttribute('aria-label', translations[lang][el.dataset.i18nAria]),
    );
  document
    .querySelectorAll('[data-lang]')
    .forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  document
    .querySelector('nav')
    .setAttribute('aria-label', lang === 'en' ? 'Main navigation' : 'Hovedmeny');
  try {
    localStorage.setItem('anday-language', lang);
  } catch {}
}
let savedLanguage = 'no';
try {
  savedLanguage = localStorage.getItem('anday-language') || 'no';
} catch {}
setLanguage(savedLanguage);
document
  .querySelectorAll('[data-lang]')
  .forEach((button) =>
    button.addEventListener('click', () => setLanguage(button.dataset.lang)),
  );
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  document.querySelector('nav').classList.toggle('open', open);
  updateHeaderOffset();
});
document.querySelectorAll('nav a').forEach((link) =>
  link.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', 'false');
    document.querySelector('nav').classList.remove('open');
    updateHeaderOffset();
  }),
);
// Keep anchor targets below the sticky header, including a resized mobile menu.
function updateHeaderOffset() {
  const height = document.querySelector('header').getBoundingClientRect().height;
  document.documentElement.style.setProperty('--header-height', `${height}px`);
}
const headerResizeObserver = new ResizeObserver(updateHeaderOffset);
headerResizeObserver.observe(document.querySelector('header'));
updateHeaderOffset();

document.getElementById('year').textContent = new Date().getFullYear();

// Track the section immediately below the sticky header, in either scroll direction.
const navigationLinks = [...document.querySelectorAll('#navigation a')];

function setActiveNavigation(id) {
  navigationLinks.forEach((link) => {
    const active = new URL(link.href, window.location.href).hash === `#${id}`;
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

if (document.querySelector('main.detail')) {
  setActiveNavigation('projects');
} else {
  const navigationSections = navigationLinks
    .map((link) => document.getElementById(new URL(link.href).hash.slice(1)))
    .filter(Boolean);

  if (navigationSections.length) {
    let navigationFramePending = false;

    function updateActiveNavigation() {
      navigationFramePending = false;
      const activationLine =
        document.querySelector('header').getBoundingClientRect().bottom + 24;
      let currentSection = navigationSections[0];
      navigationSections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentSection = section;
        }
      });
      // The short contact section may never reach the activation line at page end.
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      ) {
        currentSection = navigationSections[navigationSections.length - 1];
      }
      setActiveNavigation(currentSection.id);
    }

    function scheduleNavigationUpdate() {
      if (!navigationFramePending) {
        navigationFramePending = true;
        window.requestAnimationFrame(updateActiveNavigation);
      }
    }

    window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
    window.addEventListener('resize', scheduleNavigationUpdate);
    window.addEventListener('hashchange', scheduleNavigationUpdate);
    window.addEventListener('load', scheduleNavigationUpdate);
    const navigationResizeObserver = new ResizeObserver(scheduleNavigationUpdate);
    navigationResizeObserver.observe(document.querySelector('header'));
    navigationSections.forEach((section) => navigationResizeObserver.observe(section));
    updateActiveNavigation();
  }
}

// Native overflow and scroll snapping keep the project list usable without a library.
const projectCarousel = document.querySelector('.project-carousel');
if (projectCarousel) {
  const track = projectCarousel.querySelector('.project-track');
  const slides = [...track.querySelectorAll('.project-slide')];
  const controls = projectCarousel.querySelector('.carousel-controls');
  const dots = projectCarousel.querySelector('.carousel-dots');
  const previous = projectCarousel.querySelector('.carousel-previous');
  const next = projectCarousel.querySelector('.carousel-next');
  const status = projectCarousel.querySelector('.carousel-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let stops = [];
  let activeStop = 0;
  let scrollFrame = false;
  let pointerStart = null;
  let dragging = false;
  let suppressDragClick = false;

  function carouselWords() {
    return translations[document.documentElement.lang === 'en' ? 'en' : 'no'];
  }

  function visibleRange(index) {
    const width = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / (width + gap)));
    const first = Math.min(index + 1, slides.length);
    return { first, last: Math.min(first + visible - 1, slides.length), total: slides.length };
  }

  function rangeText(template, range) {
    return template.replace(/\{(first|last|total)\}/g, (_, key) => range[key]);
  }

  function closestStop() {
    return stops.reduce((best, value, index) =>
      Math.abs(value - track.scrollLeft) < Math.abs(stops[best] - track.scrollLeft)
        ? index
        : best, 0);
  }

  function updateCarouselLabels() {
    const words = carouselWords();
    [...dots.children].forEach((button, index) => {
      const range = visibleRange(index);
      const template = range.first === range.last
        ? words.carouselShowSingle
        : words.carouselShowRange;
      button.setAttribute('aria-label', rangeText(template, range));
      if (index === activeStop) {
        button.setAttribute('aria-current', 'true');
      } else {
        button.removeAttribute('aria-current');
      }
    });
    previous.disabled = activeStop === 0;
    next.disabled = activeStop === stops.length - 1;
    const range = visibleRange(activeStop);
    const message = rangeText(range.first === range.last
      ? words.carouselStatusSingle
      : words.carouselStatusRange, range);
    if (status.textContent !== message) status.textContent = message;
  }

  function updateCarouselPosition() {
    scrollFrame = false;
    if (!stops.length) return;
    activeStop = closestStop();
    updateCarouselLabels();
  }

  function goToStop(index) {
    const target = Math.max(0, Math.min(index, stops.length - 1));
    track.scrollTo({
      left: stops[target],
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
  }

  function refreshCarousel() {
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const firstOffset = slides[0].offsetLeft;
    const positions = slides.map((slide) => Math.min(slide.offsetLeft - firstOffset, max));
    const newStops = positions.filter((value, index) =>
      index === 0 || Math.abs(value - positions[index - 1]) > 1);
    if (newStops.length !== stops.length) {
      // Reuse existing buttons so keyboard focus survives responsive changes.
      while (dots.children.length > newStops.length) dots.lastElementChild.remove();
      while (dots.children.length < newStops.length) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'carousel-dot';
        button.setAttribute('aria-controls', track.id);
        dots.append(button);
      }
    }
    stops = newStops;
    updateCarouselPosition();
  }

  previous.addEventListener('click', () => goToStop(activeStop - 1));
  next.addEventListener('click', () => goToStop(activeStop + 1));
  dots.addEventListener('click', (event) => {
    const button = event.target.closest('.carousel-dot');
    if (button) goToStop([...dots.children].indexOf(button));
  });
  track.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const targets = {
      ArrowLeft: activeStop - 1,
      ArrowRight: activeStop + 1,
      Home: 0,
      End: stops.length - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    goToStop(targets[event.key]);
  });
  track.addEventListener('scroll', () => {
    if (!scrollFrame) {
      scrollFrame = true;
      window.requestAnimationFrame(updateCarouselPosition);
    }
  }, { passive: true });

  // Touch uses the browser's native horizontal scrolling; mouse drag is optional.
  track.addEventListener('dragstart', (event) => event.preventDefault());
  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressDragClick = false;
    pointerStart = { id: event.pointerId, x: event.clientX, left: track.scrollLeft };
  });
  track.addEventListener('pointermove', (event) => {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const distance = event.clientX - pointerStart.x;
    if (!dragging && Math.abs(distance) < 6) return;
    if (!dragging) {
      dragging = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    track.scrollLeft = pointerStart.left - distance;
  });
  function finishDrag(event) {
    if (!pointerStart || event.pointerId !== pointerStart.id) return;
    const didDrag = dragging;
    pointerStart = null;
    dragging = false;
    track.classList.remove('is-dragging');
    if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    if (didDrag) {
      suppressDragClick = event.type !== 'pointercancel';
      goToStop(closestStop());
    }
  }
  track.addEventListener('pointerup', finishDrag);
  track.addEventListener('pointercancel', finishDrag);
  track.addEventListener('pointerleave', (event) => {
    if (!dragging) pointerStart = null;
  });
  track.addEventListener('click', (event) => {
    if (suppressDragClick) {
      event.preventDefault();
      event.stopPropagation();
      suppressDragClick = false;
    }
  }, true);

  new ResizeObserver(refreshCarousel).observe(track);
  new MutationObserver(refreshCarousel).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang'],
  });
  refreshCarousel();
  controls.hidden = false;
}
