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
      purposeLabel: 'Purpose',
      useLabel: 'In class',
      lessonLabel: 'First lesson',
      bandPurpose: 'First notes on twelve band instruments, from trumpet to snare drum, with fingerings, notes and first sounds.',
      bandUse: 'Works for a whole band class, one section at a time, a small-group station or individual practice.',
      bandLesson: 'Students choose an instrument, see a first fingering, hear the target note and make one calm attempt.',
      stringsPurpose: 'First notes on violin, viola and cello, with fingerings, ear training and first songs in one offline app.',
      stringsUse: 'Suits a strings class, a practice station or individual work at home.',
      stringsLesson: 'Students choose their instrument, find the hold and make one careful first sound.',
      recorderPurpose: 'First notes on soprano, alto, tenor and bass recorder, with fingerings, listening and first songs.',
      recorderUse: 'Works in a general music class, a recorder station or at home on a student device.',
      recorderLesson: 'Students choose their recorder, find the hold and make one gentle first sound.',
      ukulelePurpose: 'A gentle first path on the ukulele: instrument parts, open strings, chords, songs and the changes between them.',
      ukuleleUse: 'Best in a first ukulele class or a small-group station, projected for the class or on student devices.',
      ukuleleLesson: 'Students identify the parts of the ukulele, hear the open strings and play their first chord.',
      pautaPurpose: 'A private, offline score editor for beginning students and teachers, with notation, theory drills and ear training in one workspace. Scores can be exported to the Preludio apps.',
      pautaUse: 'Use it to prepare a short score for a lesson, demonstrate notation, or let students practise reading and writing music without a cloud account.',
      pautaLesson: 'Students open a blank score, enter a few notes, hear them played back and save the result on the device.',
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
      footer: '© 2026 Eduardo de Farias Machado. All rights reserved.',
      supportNote: 'Free to use. Tips are voluntary and grant no extra rights.',
      supportLink: 'Support Preludio (optional)'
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
      purposeLabel: 'Objectif',
      useLabel: 'En classe',
      lessonLabel: 'Première leçon',
      bandPurpose: 'Premières notes sur douze instruments d’harmonie, de la trompette à la caisse claire, avec doigtés, notes et premiers sons.',
      bandUse: 'Convient à une classe entière, à une section à la fois, à un poste de travail ou à la pratique individuelle.',
      bandLesson: 'Les élèves choisissent un instrument, voient un premier doigté, entendent la note cible et font une tentative calme.',
      stringsPurpose: 'Premières notes au violon, à l’alto et au violoncelle, avec doigtés, entraînement de l’oreille et premières chansons dans une application hors ligne.',
      stringsUse: 'Convient à une classe de cordes, à un poste de pratique ou à un travail individuel à la maison.',
      stringsLesson: 'Les élèves choisissent leur instrument, trouvent la posture et produisent un premier son soigné.',
      recorderPurpose: 'Premières notes à la flûte à bec soprano, alto, ténor et basse, avec doigtés, écoute et premières chansons.',
      recorderUse: 'Convient à une classe de musique générale, à un poste flûte à bec ou à la maison sur l’appareil d’un élève.',
      recorderLesson: 'Les élèves choisissent leur flûte, trouvent la posture et produisent un premier son doux.',
      ukulelePurpose: 'Un premier parcours doux au ukulélé : les parties de l’instrument, les cordes à vide, les accords, les chansons et les changements entre eux.',
      ukuleleUse: 'Idéal pour une première classe d’ukulélé ou un poste en petits groupes, projeté ou sur les appareils des élèves.',
      ukuleleLesson: 'Les élèves identifient les parties de l’ukulélé, écoutent les cordes à vide et jouent leur premier accord.',
      pautaPurpose: 'Un éditeur de partitions privé et hors ligne pour élèves débutants et enseignants, avec notation, exercices de théorie et entraînement auditif dans un même espace. Les partitions peuvent être exportées vers les applications Preludio.',
      pautaUse: 'Utilisez-le pour préparer une courte partition, démontrer la notation ou laisser les élèves pratiquer la lecture et l’écriture musicale sans compte cloud.',
      pautaLesson: 'Les élèves ouvrent une partition vierge, saisissent quelques notes, les écoutent et enregistrent le résultat sur l’appareil.',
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
      footer: '© 2026 Eduardo de Farias Machado. Tous droits réservés.',
      supportNote: 'Utilisation gratuite. Les dons sont volontaires et n\'accordent aucun droit supplémentaire.',
      supportLink: 'Soutenir Preludio (facultatif)'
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
      purposeLabel: 'Objetivo',
      useLabel: 'Na aula',
      lessonLabel: 'Primeira aula',
      bandPurpose: 'Primeiras notas em doze instrumentos de banda, do trompete à caixa, com digitações, notas e primeiros sons.',
      bandUse: 'Funciona para a banda inteira, uma seção por vez, uma estação de trabalho ou prática individual.',
      bandLesson: 'Os alunos escolhem um instrumento, veem uma primeira digitação, ouvem a nota-alvo e fazem uma tentativa tranquila.',
      stringsPurpose: 'Primeiras notas no violino, na viola e no violoncelo, com digitações, treino auditivo e primeiras músicas em um aplicativo offline.',
      stringsUse: 'Serve para uma aula de cordas, uma estação de prática ou trabalho individual em casa.',
      stringsLesson: 'Os alunos escolhem o instrumento, encontram a postura e fazem um primeiro som cuidadoso.',
      recorderPurpose: 'Primeiras notas na flauta doce soprano, contralto, tenor e baixo, com digitações, escuta e primeiras músicas.',
      recorderUse: 'Funciona numa aula de música geral, numa estação de flauta doce ou em casa no dispositivo do aluno.',
      recorderLesson: 'Os alunos escolhem a flauta, encontram a postura e fazem um primeiro som suave.',
      ukulelePurpose: 'Um caminho inicial suave no ukulele: partes do instrumento, cordas soltas, acordes, músicas e as trocas entre eles.',
      ukuleleUse: 'Ideal para uma primeira aula de ukulele ou uma estação em pequenos grupos, projetado ou nos dispositivos dos alunos.',
      ukuleleLesson: 'Os alunos identificam as partes do ukulele, ouvem as cordas soltas e tocam seu primeiro acorde.',
      pautaPurpose: 'Um editor de partituras privado e offline para alunos iniciantes e professores, com notação, exercícios de teoria e treino auditivo no mesmo espaço. As partituras podem ser exportadas para os aplicativos Preludio.',
      pautaUse: 'Use-o para preparar uma partitura curta, demonstrar notação ou deixar os alunos praticar leitura e escrita musical sem conta na nuvem.',
      pautaLesson: 'Os alunos abrem uma partitura em branco, entram com algumas notas, ouvem a reprodução e salvam o resultado no dispositivo.',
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
      footer: '© 2026 Eduardo de Farias Machado. Todos os direitos reservados.',
      supportNote: 'Uso gratuito. Doações são voluntárias e não concedem direitos adicionais.',
      supportLink: 'Apoie o Preludio (opcional)'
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
