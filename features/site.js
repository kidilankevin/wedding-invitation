// Language toggle, live stream link, countdown and wedding-day / thank-you modes.
(function () {
  // ---------- settings you can change ----------
  var LIVE_STREAM_URL = '';   // paste the YouTube / Facebook live link here when you have it
  var SHOW_LANGUAGE_TOGGLE = false;   // set to true to show the English / Malayalam switch

  var BETROTHAL = new Date('2027-01-02T12:30:00+05:30').getTime();
  var WEDDING = new Date('2027-01-04T11:00:00+05:30').getTime();
  var WEDDING_DAY_START = new Date('2027-01-04T00:00:00+05:30').getTime();
  var WEDDING_DAY_END = new Date('2027-01-05T00:00:00+05:30').getTime();

  // ---------- Malayalam text (English stays as written in the page) ----------
  var ML = {
    introNames: 'എബി &amp; ദിയ',
    introSub: 'വിവാഹിതരാകുന്നു',
    introSubAfter: 'വിവാഹിതരായി',
    introDate: '2027 ജനുവരി 2 &amp; 4',
    introHint: 'തിരശ്ശീല തുറക്കാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യൂ',
    introSkip: 'നേരെ പോകാം &#187;',

    blessings: 'സർവ്വശക്തനായ ദൈവത്തിന്റെയും ഞങ്ങളുടെ കുടുംബങ്ങളുടെയും അനുഗ്രഹത്തോടെ',
    invite: 'ഞങ്ങളുടെ',
    ourWedding: 'വിവാഹത്തിലേക്ക്',
    tagline: 'നിങ്ങളെ സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു',
    thankYou: 'നന്ദി',
    thanksTagline: 'ഞങ്ങളുടെ സന്തോഷ ദിനങ്ങളിൽ സ്നേഹത്തോടെ പങ്കുചേർന്നതിന്',
    groomName: 'എബി ജോൺ',
    brideName: 'ദിയ ജോർജ്',
    countdownLabel: 'ആ സുദിനത്തിലേക്ക് ഇനി',
    countdownLabelWedding: 'വിവാഹത്തിലേക്ക് ഇനി',
    days: 'ദിവസം',
    hours: 'മണിക്കൂർ',
    minutes: 'മിനിറ്റ്',
    seconds: 'സെക്കൻഡ്',

    todayTitle: 'ഇന്നാണ് ആ സുദിനം! 💍',
    todayText: 'എബിയും ദിയയും ഇന്ന് രാവിലെ 11:00-ന് പുളിങ്കുന്ന് സെന്റ് മേരീസ് ഫൊറോന പള്ളിയിൽ വിവാഹിതരാകുന്നു.',
    directionsChurch: '📍 പള്ളിയിലേക്കുള്ള വഴി',
    watchLive: '▶ തത്സമയം കാണുക',
    marriedTitle: 'വിവാഹിതരായി 💍',
    marriedText: '2027 ജനുവരി 4-ന് എബിയും ദിയയും വിവാഹിതരായി. നിങ്ങളുടെ പ്രാർത്ഥനകൾക്കും ആശംസകൾക്കും സാന്നിധ്യത്തിനും ഹൃദയം നിറഞ്ഞ നന്ദി. ആ ദിനത്തിന്റെ ഓർമ്മകൾ താഴെയുള്ള ആൽബത്തിൽ കാണാം!',
    viewAlbum: '📁 വിവാഹ ആൽബം കാണുക',
    sharePhotos: '📸 നിങ്ങളുടെ ഫോട്ടോകൾ പങ്കുവെക്കുക',

    familiesTitle: 'ഞങ്ങളുടെ കുടുംബങ്ങൾ',
    familiesSub: 'സ്നേഹത്തോടും പ്രാർത്ഥനയോടും കൂടി നിങ്ങളെ സ്വാഗതം ചെയ്യുന്നു',
    brideParents: 'വധുവിന്റെ മാതാപിതാക്കൾ',
    brideParentNames: 'ജോർജ് ജോസഫ് &amp; മായ ജോർജ്',
    brideHouse: 'പുന്നോലിൽ കുടുംബം',
    withLove: 'സ്നേഹപൂർവ്വം,',
    brideFamilyLove: 'ജോർജ്, മായ &amp; കെവിൻ',
    groomParents: 'വരന്റെ മാതാപിതാക്കൾ',
    groomParentNames: 'ജോൺ എബ്രഹാം &amp; ത്രേസ്യാമ്മ ജോൺ',
    groomHouse: 'മണ്ണാംകരത്തറ കുടുംബം',
    groomFamilyLove: 'ജോൺ, ത്രേസ്യാമ്മ &amp; ജോബിന',

    detailsTitle: 'ചടങ്ങുകൾ',
    detailsSub: 'ഈ പുണ്യ മുഹൂർത്തങ്ങളിൽ ഞങ്ങളോടൊപ്പം പങ്കുചേരുക',
    betrothalTitle: 'മനസ്സമ്മതം',
    dateLabel: '📅 തീയതി:',
    timeLabel: '🕧 സമയം:',
    timeLabelW: '🕚 സമയം:',
    venueLabel: '📍 സ്ഥലം:',
    betrothalDate: '2027 ജനുവരി 2, ശനിയാഴ്ച',
    betrothalTime: 'ഉച്ചയ്ക്ക് 12:30',
    betrothalVenue: 'ഫാത്തിമ മാതാ പള്ളി,<br>തെന്നത്തൂർ',
    receptionFollow: '🍽️ തുടർന്ന് വിരുന്ന്',
    betrothalReception: 'ഉച്ചയ്ക്ക് 1:00 – 3:00 | നമ്പ്യാപറമ്പിൽ കൺവെൻഷൻ സെന്റർ',
    directionsReception: '📍 വിരുന്ന് സ്ഥലത്തേക്കുള്ള വഴി',
    directionsBetrothal: '📍 പള്ളിയിലേക്കുള്ള വഴി',
    addToCalendar: '🗓️ കലണ്ടറിൽ ചേർക്കുക',
    weddingTitle: 'വിവാഹം',
    weddingDate: '2027 ജനുവരി 4, തിങ്കളാഴ്ച',
    weddingTime: 'രാവിലെ 11:00',
    weddingVenue: 'സെന്റ് മേരീസ് സീറോ മലബാർ ഫൊറോന പള്ളി<br>(പുളിങ്കുന്ന്)',
    weddingReception: '🍽️ വിവാഹ വിരുന്ന്',
    weddingReceptionTime: 'ഉച്ചയ്ക്ക് 1:00 | പാരിഷ് ഹാൾ',
    directionsWedding: '📍 പള്ളിയിലേക്കുള്ള വഴി',

    liveTitle: 'തത്സമയം കാണാം',
    liveSub: 'നേരിട്ട് എത്താൻ കഴിയില്ലേ? ലോകത്തെവിടെ നിന്നും വിവാഹ ചടങ്ങ് ഓൺലൈനായി കാണാം.',
    liveWhen: '2027 ജനുവരി 4, തിങ്കളാഴ്ച · രാവിലെ 11:00 (IST)',
    watchStream: '▶ തത്സമയ സംപ്രേഷണം കാണുക',
    liveSoon: 'തത്സമയ സംപ്രേഷണത്തിന്റെ ലിങ്ക് വിവാഹ ദിവസത്തോടടുത്ത് ഇവിടെ ലഭ്യമാക്കും.',

    momentsTitle: 'ഞങ്ങളുടെ നിമിഷങ്ങൾ',
    momentsSub: 'ഞങ്ങളുടെ യാത്രയിലെ ചില മനോഹര നിമിഷങ്ങൾ',
    memoriesTitle: 'ഓർമ്മകൾ പങ്കുവെക്കാം',
    memoriesText: 'മനസ്സമ്മതത്തിലോ വിവാഹത്തിലോ നിങ്ങൾ പകർത്തിയ മനോഹര നിമിഷങ്ങൾ താഴെ അപ്‌ലോഡ് ചെയ്യൂ, ഞങ്ങൾ അവ എന്നെന്നും സൂക്ഷിക്കും. ഔദ്യോഗിക വിവാഹ ആൽബവും ഇവിടെ കാണാം!',
    uploadPhotos: '📸 നിങ്ങളുടെ ഫോട്ടോകൾ അപ്‌ലോഡ് ചെയ്യുക',
    officialAlbum: '📁 ഔദ്യോഗിക വിവാഹ ആൽബം',
    footerQuote: '"നിങ്ങളുടെ സാന്നിധ്യവും സ്നേഹവും അനുഗ്രഹങ്ങളും ഞങ്ങളുടെ ഈ ദിനങ്ങളെ കൂടുതൽ അവിസ്മരണീയമാക്കും."',
    footerThanks: '"നിങ്ങളുടെ സാന്നിധ്യവും സ്നേഹവും അനുഗ്രഹങ്ങളും ഞങ്ങളുടെ ഈ ദിനങ്ങളെ അവിസ്മരണീയമാക്കി."',
    footerFamilies: 'സ്നേഹപൂർവ്വം — പുന്നോലിൽ &amp; മണ്ണാംകരത്തറ കുടുംബങ്ങൾ'
  };

  var EN_EXTRA = { countdownLabelWedding: 'Counting Down to the Wedding', introSubAfter: 'are now married' };

  // ---------- which stage of the celebrations are we in? ----------
  function currentMode() {
    var forced = (location.search.match(/[?&]preview=(before|between|today|after)/) || [])[1];
    if (forced) return forced;
    var now = Date.now();
    if (now < BETROTHAL) return 'before';
    if (now < WEDDING_DAY_START) return 'between';
    if (now < WEDDING_DAY_END) return 'today';
    return 'after';
  }

  var mode = currentMode();
  document.documentElement.setAttribute('data-mode', mode);

  var label = document.getElementById('countdownLabel');
  if (mode === 'between' && label) label.setAttribute('data-i18n', 'countdownLabelWedding');
  var introSub = document.getElementById('introSubtitle');
  if (mode === 'after' && introSub) introSub.setAttribute('data-i18n', 'introSubAfter');

  // ---------- live stream link ----------
  var liveLinks = document.querySelectorAll('.live-link');
  var liveSoon = document.getElementById('liveSoon');
  for (var i = 0; i < liveLinks.length; i++) {
    if (LIVE_STREAM_URL) {
      if (liveLinks[i].id === 'liveBtn' || mode === 'today') {
        liveLinks[i].href = LIVE_STREAM_URL;
        liveLinks[i].target = '_blank';
      }
    } else if (liveLinks[i].id === 'liveBtn') {
      liveLinks[i].classList.add('is-disabled');
      liveLinks[i].setAttribute('aria-disabled', 'true');
    }
  }
  if (liveSoon && LIVE_STREAM_URL) liveSoon.style.display = 'none';

  // ---------- language ----------
  var nodes = document.querySelectorAll('[data-i18n]');
  var english = [];
  for (var n = 0; n < nodes.length; n++) english.push(nodes[n].innerHTML);

  function setLang(lang) {
    for (var k = 0; k < nodes.length; k++) {
      var key = nodes[k].getAttribute('data-i18n');
      if (lang === 'ml' && ML[key]) nodes[k].innerHTML = ML[key];
      else if (EN_EXTRA[key]) nodes[k].innerHTML = EN_EXTRA[key];
      else nodes[k].innerHTML = english[k];
    }
    document.documentElement.lang = lang;
    var btns = document.querySelectorAll('#langToggle button');
    for (var b = 0; b < btns.length; b++) {
      btns[b].classList.toggle('active', btns[b].getAttribute('data-lang') === lang);
    }
    try { localStorage.setItem('invite-lang', lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('invite-lang'); } catch (e) {}
  var forcedLang = (location.search.match(/[?&]lang=(en|ml)/) || [])[1];
  if (!SHOW_LANGUAGE_TOGGLE) {
    document.documentElement.classList.add('no-lang-toggle');
    setLang(forcedLang || 'en');
  } else {
    setLang(forcedLang || saved || ((navigator.language || '').indexOf('ml') === 0 ? 'ml' : 'en'));
  }

  document.getElementById('langToggle').addEventListener('click', function (e) {
    var lang = e.target.getAttribute && e.target.getAttribute('data-lang');
    if (lang) setLang(lang);
  });

  // ---------- countdown ----------
  var target = mode === 'between' ? WEDDING : BETROTHAL;
  function pad(v) { return (v < 10 ? '0' : '') + v; }
  function tick() {
    var diff = target - Date.now();
    if (diff < 0) diff = 0;
    document.getElementById('days').textContent = pad(Math.floor(diff / 86400000));
    document.getElementById('hours').textContent = pad(Math.floor(diff % 86400000 / 3600000));
    document.getElementById('minutes').textContent = pad(Math.floor(diff % 3600000 / 60000));
    document.getElementById('seconds').textContent = pad(Math.floor(diff % 60000 / 1000));
  }
  if (mode === 'before' || mode === 'between') {
    tick();
    setInterval(tick, 1000);
  }
})();
