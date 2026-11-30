(function () {
  var STRINGS = {
    en: {
      title: 'Preludio · Learn your instrument, one note at a time',
      metaDescription: 'Preludio apps for learning your instrument one note at a time: Preludio Band, Strings, Recorder, Ukulele, and Pauta. Free for now.',
      skip: 'Skip to apps',
      languageLabel: 'Language',
      themeLight: 'Light theme',
      themeDark: 'Dark theme',
      badge: 'Free for now · Feedback welcome',
      heroTitle: 'The Preludio family',
      heroLead: 'First notes, first sounds. Friendly apps for learning your instrument, one note at a time.',
      appsHeading: 'Our apps',
      open: 'Open app',
      bandDesc: 'First notes on your band instrument: fingerings, notes and your first sounds. Twelve instruments, from trumpet to snare drum.',
      stringsDesc: 'First notes on violin, viola and cello: fingerings, ear training and your first sounds.',
      recorderDesc: 'First notes on the recorder: soprano, alto, tenor and bass recorders, with fingerings and your first songs.',
      ukuleleDesc: 'First chords on the ukulele: chord shapes, fingerings and your first songs.',
      pautaDesc: 'A simple score editor for beginning students and teachers. Export your scores to the Preludio apps.',
      freeHeading: 'Free for now',
      freeText: 'Free for now, and feedback is welcome. We want to make these apps as good as they can be before we sell them.',
      contactHeading: 'Contact',
      contactText: 'Send feedback or questions.',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      formSend: 'Send message',
      formSending: 'Sending…',
      formSent: 'Thank you! Your message was sent.',
      formError: 'Something went wrong. Please try again.',
      footer: '© 2026 Eduardo de Farias Machado. All rights reserved.'
    },
    fr: {
      title: 'Preludio · Apprendre votre instrument, une note à la fois',
      metaDescription: 'Les applications Preludio pour apprendre votre instrument une note à la fois : Preludio Band, Strings, Recorder, Ukulele et Pauta. Gratuites pour l\'instant.',
      skip: 'Aller aux applications',
      languageLabel: 'Langue',
      themeLight: 'Thème clair',
      themeDark: 'Thème sombre',
      badge: 'Gratuit pour l\'instant · Vos commentaires sont bienvenus',
      heroTitle: 'La famille Preludio',
      heroLead: 'Premières notes, premiers sons. Des applications conviviales pour apprendre votre instrument, une note à la fois.',
      appsHeading: 'Nos applications',
      open: 'Ouvrir l\'application',
      bandDesc: 'Premières notes sur votre instrument d\'harmonie : doigtés, notes et premiers sons. Douze instruments, de la trompette à la caisse claire.',
      stringsDesc: 'Premières notes au violon, à l\'alto et au violoncelle : doigtés, entraînement de l\'oreille et premiers sons.',
      recorderDesc: 'Premières notes à la flûte à bec : flûtes soprano, alto, ténor et basse, avec les doigtés et vos premières chansons.',
      ukuleleDesc: 'Premiers accords au ukulélé : formes d\'accords, doigtés et vos premières chansons.',
      pautaDesc: 'Un éditeur de partitions simple pour les élèves débutants et leurs enseignants. Exportez vos partitions vers les applications Preludio.',
      freeHeading: 'Gratuit pour l\'instant',
      freeText: 'Gratuit pour l\'instant, et vos commentaires sont les bienvenus. Nous voulons rendre ces applications les meilleures possible avant de les vendre.',
      contactHeading: 'Contact',
      contactText: 'Envoyez vos commentaires ou vos questions.',
      formName: 'Nom',
      formEmail: 'Courriel',
      formMessage: 'Message',
      formSend: 'Envoyer le message',
      formSending: 'Envoi en cours…',
      formSent: 'Merci! Votre message a été envoyé.',
      formError: 'Une erreur est survenue. Veuillez réessayer.',
      footer: '© 2026 Eduardo de Farias Machado. Tous droits réservés.'
    },
    pt: {
      title: 'Preludio · Aprenda seu instrumento, uma nota de cada vez',
      metaDescription: 'Aplicativos Preludio para aprender seu instrumento uma nota de cada vez: Preludio Band, Strings, Recorder, Ukulele e Pauta. Gratuitos por enquanto.',
      skip: 'Ir para os aplicativos',
      languageLabel: 'Idioma',
      themeLight: 'Tema claro',
      themeDark: 'Tema escuro',
      badge: 'Gratuito por enquanto · Feedback é bem-vindo',
      heroTitle: 'A família Preludio',
      heroLead: 'Primeiras notas, primeiros sons. Aplicativos amigáveis para aprender seu instrumento, uma nota de cada vez.',
      appsHeading: 'Nossos aplicativos',
      open: 'Abrir aplicativo',
      bandDesc: 'Primeiras notas no seu instrumento de banda: digitações, notas e primeiros sons. Doze instrumentos, do trompete à caixa clara.',
      stringsDesc: 'Primeiras notas no violino, na viola e no violoncelo: digitações, treino auditivo e primeiros sons.',
      recorderDesc: 'Primeiras notas na flauta doce: flautas soprano, contralto, tenor e baixo, com digitações e suas primeiras músicas.',
      ukuleleDesc: 'Primeiros acordes no ukulele: formas de acordes, digitações e suas primeiras músicas.',
      pautaDesc: 'Um editor de partituras simples para alunos iniciantes e professores. Exporte suas partituras para os aplicativos Preludio.',
      freeHeading: 'Gratuito por enquanto',
      freeText: 'Gratuito por enquanto, e seu feedback é bem-vindo. Queremos tornar estes aplicativos o melhor possível antes de vendê-los.',
      contactHeading: 'Contato',
      contactText: 'Envie seus comentários ou dúvidas.',
      formName: 'Nome',
      formEmail: 'E-mail',
      formMessage: 'Mensagem',
      formSend: 'Enviar mensagem',
      formSending: 'Enviando…',
      formSent: 'Obrigado! Sua mensagem foi enviada.',
      formError: 'Algo deu errado. Tente novamente.',
      footer: '© 2026 Eduardo de Farias Machado. Todos os direitos reservados.'
    }
  };

  var LANG_TAGS = { en: 'en', fr: 'fr-CA', pt: 'pt-BR' };
  var root = document.documentElement;
  var select = document.getElementById('lang-select');
  var themeButton = document.getElementById('theme-toggle');

  function detectLang() {
    var saved = null;
    try { saved = localStorage.getItem('preludioSiteLang'); } catch (e) {}
    if (STRINGS[saved]) return saved;
    var nav = (navigator.language || 'en').toLowerCase();
    if (nav.indexOf('pt') === 0) return 'pt';
    if (nav.indexOf('fr') === 0) return 'fr';
    return 'en';
  }

  function applyLang(lang) {
    var s = STRINGS[lang];
    root.lang = LANG_TAGS[lang];
    document.title = s.title;
    document.querySelector('meta[name="description"]').setAttribute('content', s.metaDescription);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = s[el.getAttribute('data-i18n')];
    });
    select.value = lang;
    updateThemeButton(s);
    try { localStorage.setItem('preludioSiteLang', lang); } catch (e) {}
  }

  function updateThemeButton(s) {
    var dark = root.getAttribute('data-theme') === 'dark';
    themeButton.textContent = dark ? s.themeLight : s.themeDark;
    themeButton.setAttribute('aria-label', dark ? s.themeLight : s.themeDark);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#0E0D1C' : '#F5F1EB');
  }

  var currentLang = detectLang();
  applyLang(currentLang);

  select.addEventListener('change', function () {
    currentLang = select.value;
    applyLang(currentLang);
  });

  themeButton.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('preludioSiteTheme', next); } catch (e) {}
    updateThemeButton(STRINGS[currentLang]);
  });

  var form = document.getElementById('contact-form');
  var formStatus = document.getElementById('form-status');
  var submitButton = document.getElementById('contact-submit');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = STRINGS[currentLang];
    submitButton.disabled = true;
    submitButton.textContent = s.formSending;
    formStatus.textContent = '';
    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success) {
          form.reset();
          formStatus.textContent = s.formSent;
        } else {
          formStatus.textContent = s.formError;
        }
      })
      .catch(function () { formStatus.textContent = s.formError; })
      .then(function () {
        submitButton.disabled = false;
        submitButton.textContent = s.formSend;
      });
  });
})();
