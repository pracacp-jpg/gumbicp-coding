(function () {
  var topbar = document.getElementById('topbar');
  var menuBtn = document.getElementById('menuBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var year = document.getElementById('year');

  var translations = {
    en: {
      'meta.title': 'Gumbicp coding — Custom software, drawn to your spec',
      'meta.desc': 'One-person studio building web apps, internal tools, and automations for people and small businesses. You describe the job; I draw the plan and build it.',
      'og.title': 'Gumbicp coding — Custom software, drawn to your spec',
      'og.desc': 'One-person studio building web apps, internal tools, and automations for people and small businesses.',
      'skip': 'Skip to content',
      'rail': 'Gumbicp coding — custom app studio',
      'brand.home': 'Gumbicp/coding, home',
      'brand.back': 'Gumbicp/coding, back to top',
      'nav.label': 'Primary',
      'nav.build': 'What I build',
      'nav.about': 'About',
      'nav.examples': 'Examples',
      'nav.email': 'Email me',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'lang.label': 'Language',

      'hero.title': 'Custom software,<br>drawn to <span class="mark">your spec</span>.',
      'hero.lede': 'I’m Gumbicp coding — a one-person studio building web apps, internal tools, and small automations. You describe the job; I plan it, build it, and hand over something that works.',
      'hero.cta1': 'Start a project',
      'hero.cta2': 'See app examples',
      'hero.note': 'One-person studio. Usual reply within 1–2 working days.',

      'bp.title': 'A custom app, planned like a technical drawing',
      'bp.desc': 'A wireframe dashboard surrounded by dimension lines, with notes marking it as built from a brief and fitted to a workflow.',
      'bp.dimtop': 'one app, fitted to your workflow',
      'bp.dimleft': 'built from your brief',
      'bp.url': 'your-app / overview',
      'bp.numbers': 'your numbers',
      'bp.report': 'monday report',
      'bp.done': 'handed over, working',
      'bp.rev': 'rev. a / custom build',
      'bp.fig': 'fig. 0. planned like a drawing, built like software.',

      'build.folio': 'sheet 02',
      'build.h2': 'What I build',
      'build.sub': 'Three kinds of work, one approach: start from how you actually operate, then build the smallest thing that does the job well.',
      'build.r1': 'Web applications',
      'build.r1p': 'Customer-facing apps, client portals, and booking flows. Designed for the people who use them, not just the people who ordered them.',
      'build.r1e1': 'client portal',
      'build.r1e2': 'booking system',
      'build.r1e3': 'member area',
      'build.r2': 'Internal tools',
      'build.r2p': 'Admin panels, reporting screens, and data entry that match your process. Replace the spreadsheet everyone is afraid to touch.',
      'build.r2e1': 'operations dashboard',
      'build.r2e2': 'inventory tracker',
      'build.r2e3': 'approvals',
      'build.r3': 'Automation & utilities',
      'build.r3p': 'Scripts and small apps that remove repetitive work — imports, exports, reminders, and the handoffs in between.',
      'build.r3e1': 'report generator',
      'build.r3e2': 'data sync',
      'build.r3e3': 'email workflows',
      'build.note': 'Not sure where your idea fits? Describe the problem. That’s enough to start.',

      'about.folio': 'sheet 03',
      'about.h2': 'About me',
      'about.sub': 'A one-person studio, on purpose.',
      'about.p1': 'Gumbicp coding is me. I work directly with the person who has the problem — no account managers, no handoffs between departments. Most projects start with a conversation about how something works today and end with a small, working app.',
      'about.p2': 'I care about clear scope, explaining trade-offs in plain language, and software that keeps working after launch. If an idea is a bad one, I’ll say so before you pay for it. I work remotely, in Polish and English.',
      'about.steps': 'How a project runs',
      'about.s1': 'You describe the job by email.',
      'about.s2': 'I reply with a plan, scope, and estimate.',
      'about.s3': 'I build it, you test it, we adjust before handover.',

      'work.folio': 'sheet 04',
      'work.h2': 'Examples of what I build',
      'work.sub': 'Representative builds, not templates. Your project starts from your requirements; these show the range.',

      'work.cnc.fig': 'fig. 1. simulator view',
      'work.cnc.title': 'CNC program simulator',
      'work.cnc.desc': 'Load a G-code file and see the toolpaths, stock, and axis moves in 3D before anything runs on a real machine.',
      'work.cnc.for': 'Machine shops & makers',
      'work.cnc.scope': 'Desktop app',
      'work.cnc.inc': 'G-code import, 3D preview, cycle controls',

      'work.tracker.fig': 'fig. 2. board view',
      'work.tracker.title': 'Task & project tracker',
      'work.tracker.desc': 'A shared board for small teams: plan work, move cards, and see what’s due without another meeting.',
      'work.tracker.for': 'Small teams',
      'work.tracker.scope': 'Web app',
      'work.tracker.inc': 'Boards, due dates, reminders',

      'work.portal.fig': 'fig. 3. portal view',
      'work.portal.title': 'Client portal',
      'work.portal.desc': 'A private space where customers log in to check status, download files, and message you.',
      'work.portal.for': 'Studios & agencies',
      'work.portal.scope': 'Web app',
      'work.portal.inc': 'Secure login, file sharing',

      'work.booking.fig': 'fig. 4. booking view',
      'work.booking.title': 'Booking & scheduling',
      'work.booking.desc': 'Clients pick a free slot, get a confirmation, and you see the day at a glance.',
      'work.booking.for': 'Service businesses',
      'work.booking.scope': 'Web app + admin view',
      'work.booking.inc': 'Availability, confirmations',

      'work.dashboard.fig': 'fig. 5. metrics view',
      'work.dashboard.title': 'Operations dashboard',
      'work.dashboard.desc': 'Turns exported spreadsheets into live numbers, filters, and a report you can send on Monday.',
      'work.dashboard.for': 'Operations teams',
      'work.dashboard.scope': 'Internal tool',
      'work.dashboard.inc': 'KPIs, filters, CSV export',

      'spec.for': 'for',
      'spec.scope': 'scope',
      'spec.includes': 'includes',

      'contact.folio': 'sheet 05',
      'contact.h2': 'Tell me what you’re building.',
      'contact.lede': 'Describe the job in plain words. I’ll reply with questions, a rough approach, and what it would take to build.',
      'contact.cta': 'Email myslaw@gmx.com',
      'contact.note': 'No forms, no discovery calls to book. Just email.',
      'contact.brief': 'What to include',
      'contact.b1': 'what it should do',
      'contact.b2': 'who will use it',
      'contact.b3': 'when you need it',
      'contact.b4': 'any tools it must connect to',
      'contact.briefNote': 'If you only have a rough idea, send that too.',

      'footer.tagline': 'Custom software, drawn to spec.',
      'footer.contact': 'contact',
      'footer.based': 'based in',
      'footer.sheet': 'sheet 05',
      'footer.basedValue': 'Poland, working remotely'
    },

    pl: {
      'meta.title': 'Gumbicp coding — Aplikacje na miarę, narysowane pod Twój proces',
      'meta.desc': 'Jednoosobowe studio aplikacji webowych, narzędzi wewnętrznych i automatyzacji. Opisujesz zadanie; ja planuję, buduję i przekazuję działające rozwiązanie.',
      'og.title': 'Gumbicp coding — Aplikacje na miarę, narysowane pod Twój proces',
      'og.desc': 'Jednoosobowe studio aplikacji webowych, narzędzi wewnętrznych i automatyzacji.',
      'skip': 'Przejdź do treści',
      'rail': 'Gumbicp coding — studio aplikacji na miarę',
      'brand.home': 'Gumbicp/coding, strona główna',
      'brand.back': 'Gumbicp/coding, do góry',
      'nav.label': 'Główna',
      'nav.build': 'Co buduję',
      'nav.about': 'O mnie',
      'nav.examples': 'Przykłady',
      'nav.email': 'Napisz',
      'menu.open': 'Otwórz menu',
      'menu.close': 'Zamknij menu',
      'lang.label': 'Język',

      'hero.title': 'Aplikacje na miarę,<br>narysowane pod <span class="mark">Twój proces</span>.',
      'hero.lede': 'Jestem Gumbicp coding — jednoosobowym studiem, które tworzy aplikacje webowe, narzędzia wewnętrzne i małe automatyzacje. Opisujesz zadanie, a ja planuję, buduję i przekazuję działające rozwiązanie.',
      'hero.cta1': 'Zacznij projekt',
      'hero.cta2': 'Zobacz przykłady',
      'hero.note': 'Jednoosobowe studio. Zwykle odpowiadam w 1–2 dni robocze.',

      'bp.title': 'Aplikacja na miarę, zaplanowana jak rysunek techniczny',
      'bp.desc': 'Szkic aplikacji otoczony liniami wymiarowymi i notatkami: zbudowana z briefu i dopasowana do procesu.',
      'bp.dimtop': 'jedna aplikacja pod Twój proces',
      'bp.dimleft': 'zbudowana z Twojego briefu',
      'bp.url': 'twoja-apka / przegląd',
      'bp.numbers': 'Twoje liczby',
      'bp.report': 'raport na poniedziałek',
      'bp.done': 'przekazana, działająca',
      'bp.rev': 'rev. a / projekt na miarę',
      'bp.fig': 'rys. 0. zaplanowane jak rysunek, zbudowane jak software.',

      'build.folio': 'arkusz 02',
      'build.h2': 'Co buduję',
      'build.sub': 'Trzy rodzaje pracy, jedno podejście: wychodzę od tego, jak naprawdę działasz, i buduję najmniejszą rzecz, która dobrze załatwia sprawę.',
      'build.r1': 'Aplikacje webowe',
      'build.r1p': 'Aplikacje dla klientów, portale i rezerwacje. Projektowane dla ludzi, którzy ich używają — nie tylko dla tych, którzy je zamówili.',
      'build.r1e1': 'portal klienta',
      'build.r1e2': 'system rezerwacji',
      'build.r1e3': 'strefa klienta',
      'build.r2': 'Narzędzia wewnętrzne',
      'build.r2p': 'Panele administracyjne, ekrany raportów i wprowadzanie danych dopasowane do Twojego procesu. Zastąp arkusz, którego wszyscy boją się dotknąć.',
      'build.r2e1': 'dashboard operacyjny',
      'build.r2e2': 'ewidencja magazynu',
      'build.r2e3': 'akceptacje',
      'build.r3': 'Automatyzacje i narzędzia',
      'build.r3p': 'Skrypty i małe aplikacje, które usuwają powtarzalną pracę — importy, eksporty, przypomnienia i ręczne przekazania pomiędzy nimi.',
      'build.r3e1': 'generator raportów',
      'build.r3e2': 'synchronizacja danych',
      'build.r3e3': 'przepływy e-mail',
      'build.note': 'Nie wiesz, gdzie pasuje Twój pomysł? Opisz problem. To wystarczy na start.',

      'about.folio': 'arkusz 03',
      'about.h2': 'O mnie',
      'about.sub': 'Jednoosobowe studio — świadomie.',
      'about.p1': 'Gumbicp coding to ja. Pracuję bezpośrednio z osobą, która ma problem — bez menedżerów i przekazywania projektu między działami. Większość projektów zaczyna się od rozmowy o tym, jak coś działa dziś, a kończy małą, działającą aplikacją.',
      'about.p2': 'Zależy mi na jasnym zakresie, wyjaśnianiu kompromisów prostym językiem i na tym, żeby software działał także po wdrożeniu. Jeśli pomysł jest zły, powiem to, zanim za niego zapłacisz. Pracuję zdalnie — po polsku i po angielsku.',
      'about.steps': 'Jak wygląda projekt',
      'about.s1': 'Opisujesz zadanie w mailu.',
      'about.s2': 'Odpowiadam planem, zakresem i wyceną.',
      'about.s3': 'Buduję, testujesz, poprawiamy przed przekazaniem.',

      'work.folio': 'arkusz 04',
      'work.h2': 'Przykłady tego, co buduję',
      'work.sub': 'Reprezentatywne realizacje, nie szablony. Twój projekt zaczyna się od Twoich wymagań; te przykłady pokazują zakres.',

      'work.cnc.fig': 'rys. 1. widok symulatora',
      'work.cnc.title': 'Symulator programów CNC',
      'work.cnc.desc': 'Wczytaj plik G-code i zobacz ścieżki narzędzia, materiał i ruchy osi w 3D, zanim cokolwiek ruszy na prawdziwej maszynie.',
      'work.cnc.for': 'Warsztaty CNC i makerzy',
      'work.cnc.scope': 'Aplikacja desktopowa',
      'work.cnc.inc': 'Import G-code, podgląd 3D, sterowanie cyklem',

      'work.tracker.fig': 'rys. 2. widok tablicy',
      'work.tracker.title': 'Tracker zadań i projektów',
      'work.tracker.desc': 'Wspólna tablica dla małych zespołów: planowanie pracy, przenoszenie kart i widok terminów bez kolejnego spotkania.',
      'work.tracker.for': 'Małe zespoły',
      'work.tracker.scope': 'Aplikacja webowa',
      'work.tracker.inc': 'Tablice, terminy, przypomnienia',

      'work.portal.fig': 'rys. 3. widok portalu',
      'work.portal.title': 'Portal klienta',
      'work.portal.desc': 'Prywatna przestrzeń, w której klient sprawdza status, pobiera pliki i pisze do Ciebie.',
      'work.portal.for': 'Studia i agencje',
      'work.portal.scope': 'Aplikacja webowa',
      'work.portal.inc': 'Bezpieczne logowanie, udostępnianie plików',

      'work.booking.fig': 'rys. 4. widok rezerwacji',
      'work.booking.title': 'Rezerwacje i terminy',
      'work.booking.desc': 'Klient wybiera wolny termin, dostaje potwierdzenie, a Ty widzisz cały dzień na jednym ekranie.',
      'work.booking.for': 'Firmy usługowe',
      'work.booking.scope': 'Aplikacja webowa + panel',
      'work.booking.inc': 'Dostępność, potwierdzenia',

      'work.dashboard.fig': 'rys. 5. widok metryk',
      'work.dashboard.title': 'Dashboard operacyjny',
      'work.dashboard.desc': 'Zamienia eksporty z arkuszy w aktualne liczby, filtry i raport, który wyślesz w poniedziałek.',
      'work.dashboard.for': 'Zespoły operacyjne',
      'work.dashboard.scope': 'Narzędzie wewnętrzne',
      'work.dashboard.inc': 'KPI, filtry, eksport CSV',

      'spec.for': 'dla',
      'spec.scope': 'zakres',
      'spec.includes': 'zawiera',

      'contact.folio': 'arkusz 05',
      'contact.h2': 'Opowiedz mi, co budujesz.',
      'contact.lede': 'Opisz zadanie prostymi słowami. Odpowiem pytaniami, wstępnym podejściem i tym, czego trzeba, żeby to zbudować.',
      'contact.cta': 'Napisz: myslaw@gmx.com',
      'contact.note': 'Bez formularzy i kalendarzy. Po prostu e-mail.',
      'contact.brief': 'Co warto napisać',
      'contact.b1': 'co ma robić',
      'contact.b2': 'kto będzie tego używać',
      'contact.b3': 'na kiedy tego potrzebujesz',
      'contact.b4': 'z jakimi narzędziami ma się łączyć',
      'contact.briefNote': 'Jeśli masz tylko ogólny pomysł — napisz go. To wystarczy.',

      'footer.tagline': 'Oprogramowanie na miarę, narysowane pod specyfikację.',
      'footer.contact': 'kontakt',
      'footer.based': 'lokalizacja',
      'footer.sheet': 'arkusz 05',
      'footer.basedValue': 'Polska, praca zdalna'
    }
  };

  var i18nNodes = document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-aria]');
  var langButtons = document.querySelectorAll('[data-set-lang]');
  var currentLang = 'en';
  var menuOpen = false;

  function t(key) {
    var dict = translations[currentLang] || translations.en;
    return dict[key] != null ? dict[key] : translations.en[key];
  }

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : 'en';
    var dict = translations[currentLang];
    document.documentElement.lang = currentLang;

    i18nNodes.forEach(function (el) {
      var key;
      if ((key = el.getAttribute('data-i18n')) && dict[key] != null) {
        el.textContent = dict[key];
      }
      if ((key = el.getAttribute('data-i18n-html')) && dict[key] != null) {
        el.innerHTML = dict[key];
      }
      if ((key = el.getAttribute('data-i18n-aria')) && dict[key] != null) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.title = dict['meta.title'] || translations.en['meta.title'];
    var metaDesc = document.getElementById('metaDesc');
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);
    var ogTitle = document.getElementById('ogTitle');
    if (ogTitle) ogTitle.setAttribute('content', dict['og.title']);
    var ogDesc = document.getElementById('ogDesc');
    if (ogDesc) ogDesc.setAttribute('content', dict['og.desc']);

    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-lang') === currentLang));
    });

    if (menuBtn) {
      menuBtn.setAttribute('aria-label', t(menuOpen ? 'menu.close' : 'menu.open'));
    }

    try { localStorage.setItem('gumbicp-lang', currentLang); } catch (err) {}
  }

  // Language choice, saved between visits.
  var savedLang = null;
  try { savedLang = localStorage.getItem('gumbicp-lang'); } catch (err) {}
  var browserLang = (navigator.language || 'en').toLowerCase();
  applyLanguage(savedLang || (browserLang.indexOf('pl') === 0 ? 'pl' : 'en'));

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-set-lang'));
    });
  });

  if (year) year.textContent = new Date().getFullYear();

  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuOpen = open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    mobileMenu.hidden = !open;
    mobileMenu.classList.toggle('is-open', open);
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) setMenu(false);
    });
  }
})();