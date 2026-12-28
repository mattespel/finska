export const vocabulary = [
  // Använd svenskt slug-ID "att-vara"
  // Använd infinitiv på svenska i grundformen ("att...")
  // Lägg till ett ord om betydelsen blir tvetydig på svenska (t.ex. "att sänka" -> "att sänka priset")
  // Lägg till eventuella vanliga synonymer på finska
  // Varje ord ska ha 3 multiple choice (varav appen väljer 2), som ska vara liknande ordet antingen i semantik eller stavning
  // impersonal: true på verb som "att regna" så böjs det till "det regnar" istället för "han regnar"
  // Grundverb
  { id: 'att-vara',
    category: 'Verb', difficulty: 0.05, swedish: {
      main: 'att vara',
      forms: { present1sg: 'är', past3sg: 'var', perfectParticiple: 'varit' }
    },
    finnish: { main: 'olla', synonyms: [] },
    forms: { present1sg: 'olen', past3sg: 'oli', perfectParticiple: 'ollut' },
    multipleChoice: ['ottaa', 'olettaa', 'elää'] },
  { id: 'att-aga',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att äga',
      forms: { present1sg: 'äger', past3sg: 'ägde', perfectParticiple: 'ägt' }
    },
    finnish: { main: 'omistaa', synonyms: [] },
    forms: {
      present1sg: ['omistan'],
      past3sg: ['omisti'],
      perfectParticiple: ['omistanut']
    },
    multipleChoice: ['onnistua', 'ostaa', 'omaksua'] },
  { id: 'att-gora',
    category: 'Verb', difficulty: 0.15, swedish: {
      main: 'att göra',
      forms: { present1sg: 'gör', past3sg: 'gjorde', perfectParticiple: 'gjort' }
    },
    finnish: { main: 'tehdä', synonyms: [] },
    forms: {
      present1sg: 'teen',
      past3sg: 'teki',
      perfectParticiple: 'tehnyt'
    },
    multipleChoice: ['nähdä', 'tietää', 'käydä'] },
  { id: 'att-fa',
    category: 'Verb', difficulty: 0.15, swedish: {
      main: 'att få',
      forms: { present1sg: 'får', past3sg: 'fick', perfectParticiple: 'fått' }
    },
    finnish: { main: 'saada', synonyms: [] },
    forms: {
      present1sg: 'saan',
      past3sg: 'sai',
      perfectParticiple: 'saanut'
    },
    multipleChoice: ['saattaa', 'saapua', 'antaa'] },
  { id: 'att-bli-klar',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att bli klar',
      forms: { present1sg: 'blir klar', past3sg: 'blev klar', perfectParticiple: 'blivit klar' }
    },
    finnish: { main: 'valmistua', synonyms: ['tulla valmiiksi'] },
    forms: {
      present1sg: ['valmistun', 'tulen valmiiksi'],
      past3sg: ['valmistui', 'tuli valmiiksi'],
      perfectParticiple: ['valmistunut', 'tullut valmiiksi']
    },
    multipleChoice: ['aloittaa', 'unohtaa', 'myöhästyä'] },
  { id: 'att-ma',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att må',
      forms: { present1sg: 'mår', past3sg: 'mådde', perfectParticiple: 'mått' }
    },
    finnish: { main: 'voida', synonyms: [] },
    forms: {
      present1sg: 'voin',
      past3sg: 'voi',
      perfectParticiple: 'voinut'
    },
    multipleChoice: ['voittaa', 'voidella', 'vaatia'] },
  { id: 'att-vilja',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att vilja',
      forms: { present1sg: 'vill', past3sg: 'ville', perfectParticiple: 'velat' }
    },
    finnish: { main: 'haluta', synonyms: ['tahtoa'] },
    forms: {
      present1sg: ['haluan', 'tahdon'],
      past3sg: ['halusi', 'tahtoi'],
      perfectParticiple: ['halunnut', 'tahtonut']
    },
    multipleChoice: ['halata', 'hakata', 'toivoa'] },
  // Rörelse
  { id: 'att-promenera',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att promenera',
      forms: { present1sg: 'promenerar', past3sg: 'promenerade', perfectParticiple: 'promenerat' }
    },
    finnish: { main: 'kävellä', synonyms: [] },
    forms: {
      present1sg: ['kävelen'],
      past3sg: ['käveli'],
      perfectParticiple: ['kävellyt']
    },
    multipleChoice: ['juosta', 'kääntää', 'kävästä'] },
  { id: 'att-komma',
    category: 'Verb', difficulty: 0.1, swedish: {
      main: 'att komma',
      forms: { present1sg: 'kommer', past3sg: 'kom', perfectParticiple: 'kommit' }
    },
    finnish: { main: 'tulla', synonyms: ['saapua'] },
    forms: {
      present1sg: ['tulen', 'saavun'],
      past3sg: ['tuli', 'saapui'],
      perfectParticiple: ['tullut', 'saapunut']
    },
    multipleChoice: ['tuoda', 'tuulla', 'mennä'] },
  { id: 'att-springa',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att springa',
      forms: { present1sg: 'springer', past3sg: 'sprang', perfectParticiple: 'sprungit' }
    },
    finnish: { main: 'juosta', synonyms: [] },
    forms: {
      present1sg: 'juoksen',
      past3sg: 'juoksi',
      perfectParticiple: 'juossut'
    },
    multipleChoice: ['juoda', 'juontaa', 'hypätä'] },
  // Tanke och sinnen
  { id: 'att-se',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att se',
      forms: { present1sg: 'ser', past3sg: 'såg', perfectParticiple: 'sett' }
    },
    finnish: { main: 'nähdä', synonyms: [] },
    forms: {
      present1sg: 'näen',
      past3sg: 'näki',
      perfectParticiple: 'nähnyt'
    },
    multipleChoice: ['näyttää', 'nauttia', 'kuulla'] },
  { id: 'att-hora',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att höra',
      forms: { present1sg: 'hör', past3sg: 'hörde', perfectParticiple: 'hört' }
    },
    finnish: { main: 'kuulla', synonyms: [] },
    forms: {
      present1sg: 'kuulen',
      past3sg: 'kuuli',
      perfectParticiple: 'kuullut'
    },
    multipleChoice: ['kuunnella', 'kuulua', 'kuolla'] },
  { id: 'att-veta',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att veta',
      forms: { present1sg: 'vet', past3sg: 'visste', perfectParticiple: 'vetat' }
    },
    finnish: { main: 'tietää', synonyms: [] },
    forms: {
      present1sg: 'tiedän',
      past3sg: 'tiesi',
      perfectParticiple: 'tiennyt'
    },
    multipleChoice: ['tuntea', 'taitaa', 'kysyä'] },
  { id: 'att-tanka',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att tänka',
      forms: { present1sg: 'tänker', past3sg: 'tänkte', perfectParticiple: 'tänkt' }
    },
    finnish: { main: 'ajatella', synonyms: ['miettiä', 'pohtia'] },
    forms: {
      present1sg: ['ajattelen', 'mietin', 'pohdin'],
      past3sg: ['ajatteli', 'mietti', 'pohti'],
      perfectParticiple: ['ajatellut', 'miettinyt', 'pohtinut']
    },
    multipleChoice: ['aloittaa', 'ajaa', 'aavistaa'] },
  // Kommunikation
  { id: 'att-saga',
    category: 'Verb', difficulty: 0.1, swedish: {
      main: 'att säga',
      forms: { present1sg: 'säger', past3sg: 'sa', perfectParticiple: 'sagt' }
    },
    finnish: { main: 'sanoa', synonyms: [] },
    forms: {
      present1sg: 'sanon',
      past3sg: 'sanoi',
      perfectParticiple: 'sanonut'
    },
    multipleChoice: ['sanella', 'soittaa', 'kysyä'] },
  { id: 'att-tala',
    category: 'Verb', difficulty: 0.1, swedish: {
      main: 'att tala',
      forms: { present1sg: 'talar', past3sg: 'talade', perfectParticiple: 'talat' }
    },
    finnish: { main: 'puhua', synonyms: [] },
    forms: {
      present1sg: 'puhun',
      past3sg: 'puhui',
      perfectParticiple: 'puhunut'
    },
    multipleChoice: ['puhaltaa', 'puhdistaa', 'kertoa'] },
  { id: 'att-fraga',
    category: 'Verb', difficulty: 0.15, swedish: {
      main: 'att fråga',
      forms: { present1sg: 'frågar', past3sg: 'frågade', perfectParticiple: 'frågat' }
    },
    finnish: { main: 'kysyä', synonyms: [] },
    forms: {
      present1sg: 'kysyn',
      past3sg: 'kysyi',
      perfectParticiple: 'kysynyt'
    },
    multipleChoice: ['vastata', 'pyytää', 'kylpeä'] },
  { id: 'att-lasa',
    category: 'Verb', difficulty: 0.15, swedish: {
      main: 'att läsa',
      forms: { present1sg: 'läser', past3sg: 'läste', perfectParticiple: 'läst' }
    },
    finnish: { main: 'lukea', synonyms: [] },
    forms: {
      present1sg: 'luen',
      past3sg: 'luki',
      perfectParticiple: 'lukenut'
    },
    multipleChoice: ['lukita', 'kirjoittaa', 'laskea'] },
  { id: 'att-skriva',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att skriva',
      forms: { present1sg: 'skriver', past3sg: 'skrev', perfectParticiple: 'skrivit' }
    },
    finnish: { main: 'kirjoittaa', synonyms: [] },
    forms: {
      present1sg: 'kirjoitan',
      past3sg: 'kirjoitti',
      perfectParticiple: 'kirjoittanut'
    },
    multipleChoice: ['kirjautua', 'lukea', 'piirtää'] },
  // Vardag
  { id: 'att-ata',
    category: 'Verb', difficulty: 0.1, swedish: {
      main: 'att äta',
      forms: { present1sg: 'äter', past3sg: 'åt', perfectParticiple: 'ätit' }
    },
    finnish: { main: 'syödä', synonyms: [] },
    forms: {
      present1sg: 'syön',
      past3sg: 'söi',
      perfectParticiple: 'syönyt'
    },
    multipleChoice: ['syöttää', 'juoda', 'syöstä'] },
  { id: 'att-dricka',
    category: 'Verb', difficulty: 0.1, swedish: {
      main: 'att dricka',
      forms: { present1sg: 'dricker', past3sg: 'drack', perfectParticiple: 'druckit' }
    },
    finnish: { main: 'juoda', synonyms: [] },
    forms: {
      present1sg: 'juon',
      past3sg: 'joi',
      perfectParticiple: 'juonut'
    },
    multipleChoice: ['juosta', 'syödä', 'juottaa'] },
  { id: 'att-sova',
    category: 'Verb', difficulty: 0.15, swedish: {
      main: 'att sova',
      forms: { present1sg: 'sover', past3sg: 'sov', perfectParticiple: 'sovit' }
    },
    finnish: { main: 'nukkua', synonyms: [] },
    forms: {
      present1sg: 'nukun',
      past3sg: 'nukkui',
      perfectParticiple: 'nukkunut'
    },
    multipleChoice: ['nukahtaa', 'levätä', 'nousta'] },
  { id: 'att-leva',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att leva',
      forms: { present1sg: 'lever', past3sg: 'levde', perfectParticiple: 'levt' }
    },
    finnish: { main: 'elää', synonyms: [] },
    forms: {
      present1sg: 'elän',
      past3sg: 'eli',
      perfectParticiple: 'elänyt'
    },
    multipleChoice: ['kuolla', 'herätä', 'asua'] },
  { id: 'att-arbeta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att arbeta',
      forms: { present1sg: 'arbetar', past3sg: 'arbetade', perfectParticiple: 'arbetat' }
    },
    finnish: { main: 'työskennellä', synonyms: ['tehdä töitä'] },
    forms: {
      present1sg: ['työskentelen', 'teen töitä'],
      past3sg: ['työskenteli', 'teki töitä'],
      perfectParticiple: ['työskennellyt', 'tehnyt töitä']
    },
    multipleChoice: ['työntää', 'tyytyä', 'harjoitella'] },
  // Handlingar
  { id: 'att-ta',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att ta',
      forms: { present1sg: 'tar', past3sg: 'tog', perfectParticiple: 'tagit' }
    },
    finnish: { main: 'ottaa', synonyms: [] },
    forms: {
      present1sg: 'otan',
      past3sg: 'otti',
      perfectParticiple: 'ottanut'
    },
    multipleChoice: ['antaa', 'odottaa', 'ostaa'] },
  { id: 'att-ge',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att ge',
      forms: { present1sg: 'ger', past3sg: 'gav', perfectParticiple: 'gett' }
    },
    finnish: { main: 'antaa', synonyms: [] },
    forms: {
      present1sg: 'annan',
      past3sg: 'antoi',
      perfectParticiple: 'antanut'
    },
    multipleChoice: ['ottaa', 'ajaa', 'auttaa'] },
  { id: 'att-kopa',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att köpa',
      forms: { present1sg: 'köper', past3sg: 'köpte', perfectParticiple: 'köpt' }
    },
    finnish: { main: 'ostaa', synonyms: [] },
    forms: {
      present1sg: 'ostan',
      past3sg: 'osti',
      perfectParticiple: 'ostanut'
    },
    multipleChoice: ['myydä', 'ottaa', 'osata'] },
  { id: 'att-hitta',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att hitta',
      forms: { present1sg: 'hittar', past3sg: 'hittade', perfectParticiple: 'hittat' }
    },
    finnish: { main: 'löytää', synonyms: [] },
    forms: {
      present1sg: 'löydän',
      past3sg: 'löysi',
      perfectParticiple: 'löytänyt'
    },
    multipleChoice: ['lyödä', 'etsiä', 'löysätä'] },
  { id: 'att-hjalpa',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att hjälpa',
      forms: { present1sg: 'hjälper', past3sg: 'hjälpte', perfectParticiple: 'hjälpt' }
    },
    finnish: { main: 'auttaa', synonyms: ['avustaa'] },
    forms: {
      present1sg: ['autan', 'avustan'],
      past3sg: ['auttoi', 'avusti'],
      perfectParticiple: ['auttanut', 'avustanut']
    },
    multipleChoice: ['antaa', 'aueta', 'ajaa'] },
  { id: 'att-borja',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att börja (något)',
      forms: { present1sg: 'börjar', past3sg: 'började', perfectParticiple: 'börjat' }
    },
    finnish: { main: 'aloittaa', synonyms: [] },
    forms: {
      present1sg: 'aloitan',
      past3sg: 'aloitti',
      perfectParticiple: 'aloittanut'
    },
    multipleChoice: ['lopettaa', 'avata', 'jatkaa'] },
  // Vardag
  { id: 'att-bo',
    category: 'Verb', difficulty: 0.1, swedish: {
      main: 'att bo',
      forms: { present1sg: 'bor', past3sg: 'bodde', perfectParticiple: 'bott' }
    },
    finnish: { main: 'asua', synonyms: [] },
    forms: {
      present1sg: 'asun',
      past3sg: 'asui',
      perfectParticiple: 'asunut'
    },
    multipleChoice: ['astua', 'asettua', 'elää'] },
  { id: 'att-laga-mat',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att laga mat',
      forms: { present1sg: 'lagar mat', past3sg: 'lagade mat', perfectParticiple: 'lagat mat' }
    },
    finnish: { main: 'laittaa ruokaa', synonyms: ['kokata'] },
    forms: {
      present1sg: ['laitan ruokaa', 'kokkaan'],
      past3sg: ['laittoi ruokaa', 'kokkasi'],
      perfectParticiple: ['laittanut ruokaa', 'kokannut']
    },
    multipleChoice: ['leipoa', 'syödä', 'kattaa'] },
  { id: 'att-stada',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att städa',
      forms: { present1sg: 'städar', past3sg: 'städade', perfectParticiple: 'städat' }
    },
    finnish: { main: 'siivota', synonyms: [] },
    forms: {
      present1sg: 'siivoan',
      past3sg: 'siivosi',
      perfectParticiple: 'siivonnut'
    },
    multipleChoice: ['siirtää', 'pestä', 'järjestää'] },
  { id: 'att-tvatta',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att tvätta',
      forms: { present1sg: 'tvättar', past3sg: 'tvättade', perfectParticiple: 'tvättat' }
    },
    finnish: { main: 'pestä', synonyms: [] },
    forms: {
      present1sg: 'pesen',
      past3sg: 'pesi',
      perfectParticiple: 'pessyt'
    },
    multipleChoice: ['pyyhkiä', 'pyykätä', 'pestautua'] },
  { id: 'att-duscha',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att duscha',
      forms: { present1sg: 'duschar', past3sg: 'duschade', perfectParticiple: 'duschat' }
    },
    finnish: { main: 'käydä suihkussa', synonyms: [] },
    forms: {
      present1sg: 'käyn suihkussa',
      past3sg: 'kävi suihkussa',
      perfectParticiple: 'käynyt suihkussa'
    },
    multipleChoice: ['kylpeä', 'uida', 'pestä hampaat'] },
  // Rörelse
  { id: 'att-sitta',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att sitta',
      forms: { present1sg: 'sitter', past3sg: 'satt', perfectParticiple: 'suttit' }
    },
    finnish: { main: 'istua', synonyms: [] },
    forms: {
      present1sg: 'istun',
      past3sg: 'istui',
      perfectParticiple: 'istunut'
    },
    multipleChoice: ['istuttaa', 'istuutua', 'seistä'] },
  { id: 'att-sta',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att stå',
      forms: { present1sg: 'står', past3sg: 'stod', perfectParticiple: 'stått' }
    },
    finnish: { main: 'seisoa', synonyms: [] },
    forms: {
      present1sg: ['seison'],
      past3sg: ['seisoi'],
      perfectParticiple: ['seisonut']
    },
    multipleChoice: ['nousta', 'istua', 'pysäyttää'] },
  { id: 'att-resa',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att resa',
      forms: { present1sg: 'reser', past3sg: 'reste', perfectParticiple: 'rest' }
    },
    finnish: { main: 'matkustaa', synonyms: ['matkata'] },
    forms: {
      present1sg: ['matkustan', 'matkaan'],
      past3sg: ['matkusti', 'matkasi'],
      perfectParticiple: ['matkustanut', 'matkannut']
    },
    multipleChoice: ['matkia', 'muuttaa', 'lentää'] },
  { id: 'att-kora',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att köra',
      forms: { present1sg: 'kör', past3sg: 'körde', perfectParticiple: 'kört' }
    },
    finnish: { main: 'ajaa', synonyms: ['ajella'] },
    forms: {
      present1sg: ['ajan', 'ajelen'],
      past3sg: ['ajoi', 'ajeli'],
      perfectParticiple: ['ajanut', 'ajellut']
    },
    multipleChoice: ['ajatella', 'ajautua', 'juosta'] },
  { id: 'att-simma',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att simma',
      forms: { present1sg: 'simmar', past3sg: 'simmade', perfectParticiple: 'simmat' }
    },
    finnish: { main: 'uida', synonyms: [] },
    forms: {
      present1sg: 'uin',
      past3sg: 'ui',
      perfectParticiple: 'uinut'
    },
    multipleChoice: ['soutaa', 'sukeltaa', 'kylpeä'] },
  // Kommunikation
  { id: 'att-svara',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att svara',
      forms: { present1sg: 'svarar', past3sg: 'svarade', perfectParticiple: 'svarat' }
    },
    finnish: { main: 'vastata', synonyms: [] },
    forms: {
      present1sg: 'vastaan',
      past3sg: 'vastasi',
      perfectParticiple: 'vastannut'
    },
    multipleChoice: ['vastustaa', 'vaatia', 'kysyä'] },
  { id: 'att-ringa',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att ringa',
      forms: { present1sg: 'ringer', past3sg: 'ringde', perfectParticiple: 'ringt' }
    },
    finnish: { main: 'soittaa', synonyms: [] },
    forms: {
      present1sg: 'soitan',
      past3sg: 'soitti',
      perfectParticiple: 'soittanut'
    },
    multipleChoice: ['soitattaa', 'sanoa', 'soutaa'] },
  { id: 'att-spela-instrument',
    category: 'Verb', difficulty: 0.35,
    swedish: {
      main: 'att spela (instrument)',
      forms: { present1sg: 'spelar', past3sg: 'spelade', perfectParticiple: 'spelat' }
    },
    finnish: { main: 'soittaa', synonyms: [] },
    forms: {
      present1sg: 'soitan',
      past3sg: 'soitti',
      perfectParticiple: 'soittanut'
    },
    multipleChoice: ['soitattaa', 'laulaa', 'kuunnella'] },
  { id: 'att-le',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att le',
      forms: { present1sg: 'ler', past3sg: 'log', perfectParticiple: 'lett' }
    },
    finnish: { main: 'hymyillä', synonyms: [] },
    forms: {
      present1sg: 'hymyilen',
      past3sg: 'hymyili',
      perfectParticiple: 'hymyillyt'
    },
    multipleChoice: ['nauraa', 'hyräillä', 'hymistä'] },
  { id: 'att-skratta',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att skratta',
      forms: { present1sg: 'skrattar', past3sg: 'skrattade', perfectParticiple: 'skrattat' }
    },
    finnish: { main: 'nauraa', synonyms: [] },
    forms: {
      present1sg: 'nauran',
      past3sg: 'nauroi',
      perfectParticiple: 'nauranut'
    },
    multipleChoice: ['nauhoittaa', 'hymyillä', 'itkeä'] },
  // Handlingar
  { id: 'att-oppna',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att öppna',
      forms: { present1sg: 'öppnar', past3sg: 'öppnade', perfectParticiple: 'öppnat' }
    },
    finnish: { main: 'avata', synonyms: ['aukaista'] },
    forms: {
      present1sg: ['avaan', 'aukaisen'],
      past3sg: ['avasi', 'aukaisi'],
      perfectParticiple: ['avannut', 'aukaissut']
    },
    multipleChoice: ['avautua', 'sulkea', 'auttaa'] },
  { id: 'att-stanga',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att stänga',
      forms: { present1sg: 'stänger', past3sg: 'stängde', perfectParticiple: 'stängt' }
    },
    finnish: { main: 'sulkea', synonyms: [] },
    forms: {
      present1sg: ['suljen'],
      past3sg: ['sulki'],
      perfectParticiple: ['sulkenut']
    },
    multipleChoice: ['sulaa', 'solmia', 'avata'] },
  { id: 'att-soka',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att söka',
      forms: { present1sg: 'söker', past3sg: 'sökte', perfectParticiple: 'sökt' }
    },
    finnish: { main: 'etsiä', synonyms: [] },
    forms: {
      present1sg: 'etsin',
      past3sg: 'etsi',
      perfectParticiple: 'etsinyt'
    },
    multipleChoice: ['esitellä', 'löytää', 'estää'] },
  { id: 'att-vanta',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att vänta',
      forms: { present1sg: 'väntar', past3sg: 'väntade', perfectParticiple: 'väntat' }
    },
    finnish: { main: 'odottaa', synonyms: [] },
    forms: {
      present1sg: 'odotan',
      past3sg: 'odotti',
      perfectParticiple: 'odottanut'
    },
    multipleChoice: ['odotuttaa', 'ottaa', 'unohtaa'] },
  { id: 'att-glomma',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att glömma',
      forms: { present1sg: 'glömmer', past3sg: 'glömde', perfectParticiple: 'glömt' }
    },
    finnish: { main: 'unohtaa', synonyms: [] },
    forms: {
      present1sg: 'unohdan',
      past3sg: 'unohti',
      perfectParticiple: 'unohtanut'
    },
    multipleChoice: ['unelmoida', 'muistaa', 'ujostella'] },
  { id: 'att-komma-ihag',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att komma ihåg',
      forms: { present1sg: 'kommer ihåg', past3sg: 'kom ihåg', perfectParticiple: 'kommit ihåg' }
    },
    finnish: { main: 'muistaa', synonyms: [] },
    forms: {
      present1sg: 'muistan',
      past3sg: 'muisti',
      perfectParticiple: 'muistanut'
    },
    multipleChoice: ['muistuttaa', 'mainita', 'unohtaa'] },
  { id: 'att-forsta',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att förstå',
      forms: { present1sg: 'förstår', past3sg: 'förstod', perfectParticiple: 'förstått' }
    },
    finnish: { main: 'ymmärtää', synonyms: ['käsittää'] },
    forms: {
      present1sg: ['ymmärrän', 'käsitän'],
      past3sg: ['ymmärsi', 'käsitti'],
      perfectParticiple: ['ymmärtänyt', 'käsittänyt']
    },
    multipleChoice: ['hyväksyä', 'epäillä', 'muistaa'] },
  { id: 'att-lara-sig',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att lära sig',
      forms: { present1sg: 'lär mig', past3sg: 'lärde sig', perfectParticiple: 'lärt mig' }
    },
    finnish: { main: 'oppia', synonyms: [] },
    forms: {
      present1sg: 'opin',
      past3sg: 'oppi',
      perfectParticiple: 'oppinut'
    },
    multipleChoice: ['opettaa', 'harjoitella', 'osata'] },
  { id: 'att-undervisa',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att undervisa',
      forms: { present1sg: 'undervisar', past3sg: 'undervisade', perfectParticiple: 'undervisat' }
    },
    finnish: { main: 'opettaa', synonyms: [] },
    forms: {
      present1sg: 'opetan',
      past3sg: 'opetti',
      perfectParticiple: 'opettanut'
    },
    multipleChoice: ['oppia', 'ohjata', 'neuvoa'] },
  { id: 'att-behova',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att behöva',
      forms: { present1sg: 'behöver', past3sg: 'behövde', perfectParticiple: 'behövt' }
    },
    finnish: { main: 'tarvita', synonyms: [] },
    forms: {
      present1sg: 'tarvitsen',
      past3sg: 'tarvitsi',
      perfectParticiple: 'tarvinnut'
    },
    multipleChoice: ['haluta', 'vaatia', 'täytyä'] },
  { id: 'att-forsoka',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att försöka',
      forms: { present1sg: 'försöker', past3sg: 'försökte', perfectParticiple: 'försökt' }
    },
    finnish: { main: 'yrittää', synonyms: ['koettaa'] },
    forms: {
      present1sg: ['yritän', 'koetan'],
      past3sg: ['yritti', 'koetti'],
      perfectParticiple: ['yrittänyt', 'koettanut']
    },
    multipleChoice: ['onnistua', 'harjoitella', 'vaatia'] },
  { id: 'att-lyckas',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att lyckas',
      forms: { present1sg: 'lyckas', past3sg: 'lyckades', perfectParticiple: 'lyckats' }
    },
    finnish: { main: 'onnistua', synonyms: [] },
    forms: {
      present1sg: 'onnistun',
      past3sg: 'onnistui',
      perfectParticiple: 'onnistunut'
    },
    multipleChoice: ['yrittää', 'epäonnistua', 'onnitella'] },
  { id: 'att-valja',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att välja',
      forms: { present1sg: 'väljer', past3sg: 'valde', perfectParticiple: 'valt' }
    },
    finnish: { main: 'valita', synonyms: [] },
    forms: {
      present1sg: 'valitsen',
      past3sg: 'valitsi',
      perfectParticiple: 'valinnut'
    },
    multipleChoice: ['vaihtaa', 'hylätä', 'päättää'] },
  { id: 'att-betala',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att betala',
      forms: { present1sg: 'betalar', past3sg: 'betalade', perfectParticiple: 'betalat' }
    },
    finnish: { main: 'maksaa', synonyms: [] },
    forms: {
      present1sg: 'maksan',
      past3sg: 'maksoi',
      perfectParticiple: 'maksanut'
    },
    multipleChoice: ['ansaita', 'ostaa', 'myydä'] },
  { id: 'att-salja',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att sälja',
      forms: { present1sg: 'säljer', past3sg: 'sålde', perfectParticiple: 'sålt' }
    },
    finnish: { main: 'myydä', synonyms: [] },
    forms: {
      present1sg: 'myyn',
      past3sg: 'myi',
      perfectParticiple: 'myynyt'
    },
    multipleChoice: ['ostaa', 'maksaa', 'vaihtaa'] },
  { id: 'att-reparera',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att reparera',
      forms: { present1sg: 'reparerar', past3sg: 'reparerade', perfectParticiple: 'reparerat' }
    },
    finnish: { main: 'korjata', synonyms: [] },
    forms: {
      present1sg: 'korjaan',
      past3sg: 'korjasi',
      perfectParticiple: 'korjannut'
    },
    multipleChoice: ['rakentaa', 'rikkoa', 'huoltaa'] },
  { id: 'att-oroa-sig',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att oroa sig',
      forms: { present1sg: 'oroar mig', past3sg: 'oroade sig', perfectParticiple: 'oroat mig' }
    },
    finnish: { main: 'huolehtia', synonyms: [] },
    forms: {
      present1sg: ['huolehdin'],
      past3sg: ['huolehti'],
      perfectParticiple: ['huolehtinut']
    },
    multipleChoice: ['pelätä', 'toivoa', 'ihmetellä'] },
  { id: 'att-kanna',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att känna',
      forms: { present1sg: 'känner', past3sg: 'kände', perfectParticiple: 'känt' }
    },
    finnish: { main: 'tuntea', synonyms: [] },
    forms: {
      present1sg: 'tunnen',
      past3sg: 'tunsi',
      perfectParticiple: 'tuntenut'
    },
    multipleChoice: ['tietää', 'tunnistaa', 'koskea'] },
  { id: 'att-alska',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att älska',
      forms: { present1sg: 'älskar', past3sg: 'älskade', perfectParticiple: 'älskat' }
    },
    finnish: { main: 'rakastaa', synonyms: [] },
    forms: {
      present1sg: 'rakastan',
      past3sg: 'rakasti',
      perfectParticiple: 'rakastanut'
    },
    multipleChoice: ['vihata', 'haluta', 'ihastua'] },
  { id: 'att-hata',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att hata',
      forms: { present1sg: 'hatar', past3sg: 'hatade', perfectParticiple: 'hatat' }
    },
    finnish: { main: 'vihata', synonyms: [] },
    forms: {
      present1sg: 'vihaan',
      past3sg: 'vihasi',
      perfectParticiple: 'vihannut'
    },
    multipleChoice: ['rakastaa', 'valittaa', 'pelätä'] },
  { id: 'att-fortsatta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att fortsätta',
      forms: { present1sg: 'fortsätter', past3sg: 'fortsatte', perfectParticiple: 'fortsatt' }
    },
    finnish: { main: 'jatkaa', synonyms: [] },
    forms: {
      present1sg: 'jatkan',
      past3sg: 'jatkoi',
      perfectParticiple: 'jatkanut'
    },
    multipleChoice: ['aloittaa', 'lopettaa', 'edetä'] },
  { id: 'att-sluta-transitiv',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att sluta (något)',
      forms: { present1sg: 'slutar', past3sg: 'slutade', perfectParticiple: 'slutat' }
    },
    finnish: { main: 'lopettaa', synonyms: ['päättää'] },
    forms: {
      present1sg: ['lopetan', 'päätän'],
      past3sg: ['lopetti', 'päätti'],
      perfectParticiple: ['lopettanut', 'päättänyt']
    },
    multipleChoice: ['jatkaa', 'aloittaa', 'luopua'] },
    {
    id: 'att-sluta-intransitiv',
    category: 'Verb', difficulty: 0.3,
    swedish: {
      main: 'att sluta (ta slut)',
      forms: { present1sg: 'slutar', past3sg: 'slutade', perfectParticiple: 'slutat' }
    },
    finnish: { main: 'loppua', synonyms: ['päättyä'] },
    forms: {
      present1sg: ['lopun', 'päätyn'],
      past3sg: ['loppui', 'päättyi'],
      perfectParticiple: ['loppunut', 'päättynyt']
    },
    multipleChoice: ['jatkua', 'alkaa', 'luopua'] },
  { id: 'att-flytta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att flytta',
      forms: { present1sg: 'flyttar', past3sg: 'flyttade', perfectParticiple: 'flyttat' }
    },
    finnish: { main: 'muuttaa', synonyms: [] },
    forms: {
      present1sg: ['muutan'],
      past3sg: ['muutti'],
      perfectParticiple: ['muuttanut']
    },
    multipleChoice: ['matkustaa', 'asua', 'siirtyä'] },
  { id: 'att-overfora',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att överföra',
      forms: { present1sg: 'överför', past3sg: 'överförde', perfectParticiple: 'överfört' }
    },
    finnish: { main: 'siirtää' },
    forms: {
      present1sg: ['siirrän'],
      past3sg: ['siirsi'],
      perfectParticiple: ['siirtänyt']
    },
    multipleChoice: ['muuttaa', 'vaihtaa', 'lähettää'] },
  { id: 'att-regna',
    category: 'Verb', difficulty: 0.2, impersonal: true, swedish: {
      main: 'att regna',
      forms: { present1sg: 'regnar', past3sg: 'regnade', perfectParticiple: 'regnat' }
    },
    finnish: { main: 'sataa', synonyms: [] },
    forms: {
      present1sg: 'sataa',
      past3sg: 'satoi',
      perfectParticiple: 'satanut'
    },
    multipleChoice: ['tuulla', 'lumeta', 'paistaa'] },
  { id: 'att-vakna',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att vakna',
      forms: { present1sg: 'vaknar', past3sg: 'vaknade', perfectParticiple: 'vaknat' }
    },
    finnish: { main: 'herätä', synonyms: [] },
    forms: {
      present1sg: 'herään',
      past3sg: 'heräsi',
      perfectParticiple: 'herännyt'
    },
    multipleChoice: ['nukkua', 'nousta', 'nukahtaa'] },
  // Rörelse och position
  { id: 'att-lamna',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att lämna',
      forms: { present1sg: 'lämnar', past3sg: 'lämnade', perfectParticiple: 'lämnat' }
    },
    finnish: { main: 'jättää', synonyms: [] },
    forms: {
      present1sg: 'jätän',
      past3sg: 'jätti',
      perfectParticiple: 'jättänyt'
    },
    multipleChoice: ['saapua', 'palata', 'lähestyä'] },
  { id: 'att-atervanda',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att återvända',
      forms: { present1sg: 'återvänder', past3sg: 'återvände', perfectParticiple: 'återvänt' }
    },
    finnish: { main: 'palata', synonyms: ['tulla takaisin'] },
    forms: {
      present1sg: ['palaan', 'tulen takaisin'],
      past3sg: ['palasi', 'tuli takaisin'],
      perfectParticiple: ['palannut', 'tullut takaisin']
    },
    multipleChoice: ['lähteä', 'saapua', 'palauttaa'] },
  { id: 'att-anlanda',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att anlända',
      forms: { present1sg: 'anländer', past3sg: 'anlände', perfectParticiple: 'anlänt' }
    },
    finnish: { main: 'saapua', synonyms: ['tulla perille'] },
    forms: {
      present1sg: ['saavun', 'tulen perille'],
      past3sg: ['saapui', 'tuli perille'],
      perfectParticiple: ['saapunut', 'tullut perille']
    },
    multipleChoice: ['lähteä', 'palata', 'saattaa'] },
  { id: 'att-falla-omkull',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att falla omkull',
      forms: { present1sg: 'faller omkull', past3sg: 'föll omkull', perfectParticiple: 'fallit omkull' }
    },
    finnish: { main: 'kaatua', synonyms: [] },
    forms: {
      present1sg: 'kaadun',
      past3sg: 'kaatui',
      perfectParticiple: 'kaatunut'
    },
    multipleChoice: ['kompastua', 'pudota', 'liukastua'] },
  { id: 'att-hoppa',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att hoppa',
      forms: { present1sg: 'hoppar', past3sg: 'hoppade', perfectParticiple: 'hoppat' }
    },
    finnish: { main: 'hypätä', synonyms: [] },
    forms: {
      present1sg: 'hyppään',
      past3sg: 'hyppäsi',
      perfectParticiple: 'hypännyt'
    },
    multipleChoice: ['juosta', 'hyppiä', 'sukeltaa'] },
  { id: 'att-klattra-upp',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att klättra (upp)',
      forms: { present1sg: 'klättrar (upp)', past3sg: 'klättrade (upp)', perfectParticiple: 'klättrat (upp)' }
    },
    finnish: { main: 'kiivetä', synonyms: [] },
    forms: {
      present1sg: 'kiipeän',
      past3sg: 'kiipesi',
      perfectParticiple: 'kiivennyt'
    },
    multipleChoice: ['laskeutua', 'kiirehtiä', 'kaatua'] },
  // Kommunikation och relationer
  { id: 'att-beratta',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att berätta',
      forms: { present1sg: 'berättar', past3sg: 'berättade', perfectParticiple: 'berättat' }
    },
    finnish: { main: 'kertoa', synonyms: [] },
    forms: {
      present1sg: 'kerron',
      past3sg: 'kertoi',
      perfectParticiple: 'kertonut'
    },
    multipleChoice: ['sanoa', 'kysyä', 'selittää'] },
  { id: 'att-forklara',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att förklara',
      forms: { present1sg: 'förklarar', past3sg: 'förklarade', perfectParticiple: 'förklarat' }
    },
    finnish: { main: 'selittää', synonyms: [] },
    forms: {
      present1sg: 'selitän',
      past3sg: 'selitti',
      perfectParticiple: 'selittänyt'
    },
    multipleChoice: ['selvittää', 'kertoa', 'ymmärtää'] },
  { id: 'att-be-om',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att be om',
      forms: { present1sg: 'ber om', past3sg: 'bad om', perfectParticiple: 'bett om' }
    },
    finnish: { main: 'pyytää', synonyms: ['anoa'] },
    forms: {
      present1sg: ['pyydän', 'anon'],
      past3sg: ['pyysi', 'anoi'],
      perfectParticiple: ['pyytänyt', 'anonut']
    },
    multipleChoice: ['kysyä', 'vastata', 'antaa'] },
  { id: 'att-lova',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att lova',
      forms: { present1sg: 'lovar', past3sg: 'lovade', perfectParticiple: 'lovat' }
    },
    finnish: { main: 'luvata', synonyms: [] },
    forms: {
      present1sg: 'lupaan',
      past3sg: 'lupasi',
      perfectParticiple: 'luvannut'
    },
    multipleChoice: ['luottaa', 'uhata', 'väittää'] },
  { id: 'att-tacka',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att tacka',
      forms: { present1sg: 'tackar', past3sg: 'tackade', perfectParticiple: 'tackat' }
    },
    finnish: { main: 'kiittää', synonyms: [] },
    forms: {
      present1sg: 'kiitän',
      past3sg: 'kiitti',
      perfectParticiple: 'kiittänyt'
    },
    multipleChoice: ['kiirehtiä', 'pyytää', 'anteeksi'] },
  { id: 'att-bjuda-in',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att bjuda in',
      forms: { present1sg: 'bjuder in', past3sg: 'bjöd in', perfectParticiple: 'bjudit in' }
    },
    finnish: { main: 'kutsua', synonyms: [] },
    forms: {
      present1sg: 'kutsun',
      past3sg: 'kutsui',
      perfectParticiple: 'kutsunut'
    },
    multipleChoice: ['kieltäytyä', 'tavata', 'saapua'] },
  // Handlingar och arbete
  { id: 'att-skicka',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att skicka',
      forms: { present1sg: 'skickar', past3sg: 'skickade', perfectParticiple: 'skickat' }
    },
    finnish: { main: 'lähettää', synonyms: ['postittaa'] },
    forms: {
      present1sg: ['lähetän', 'postitan'],
      past3sg: ['lähetti', 'postitti'],
      perfectParticiple: ['lähettänyt', 'postittanut']
    },
    multipleChoice: ['vastaanottaa', 'tuoda', 'löytää'] },
  { id: 'att-lana',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att låna',
      forms: { present1sg: 'lånar', past3sg: 'lånade', perfectParticiple: 'lånat' }
    },
    finnish: { main: 'lainata', synonyms: [] },
    forms: {
      present1sg: 'lainaan',
      past3sg: 'lainasi',
      perfectParticiple: 'lainannut'
    },
    multipleChoice: ['omistaa', 'antaa', 'maksaa'] },
  { id: 'att-hyra',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att hyra',
      forms: { present1sg: 'hyr', past3sg: 'hyrde', perfectParticiple: 'hyrt' }
    },
    finnish: { main: 'vuokrata', synonyms: [] },
    forms: {
      present1sg: 'vuokraan',
      past3sg: 'vuokrasi',
      perfectParticiple: 'vuokrannut'
    },
    multipleChoice: ['ostaa', 'myydä', 'lainata'] },
  { id: 'att-bygga',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att bygga',
      forms: { present1sg: 'bygger', past3sg: 'byggde', perfectParticiple: 'byggt' }
    },
    finnish: { main: 'rakentaa', synonyms: [] },
    forms: {
      present1sg: 'rakennan',
      past3sg: 'rakensi',
      perfectParticiple: 'rakentanut'
    },
    multipleChoice: ['korjata', 'rikkoa', 'purkaa'] },
  { id: 'att-sondra',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att söndra',
      forms: { present1sg: 'söndrar', past3sg: 'söndrade', perfectParticiple: 'söndrat' }
    },
    finnish: { main: 'rikkoa', synonyms: ['särkeä'] },
    forms: {
      present1sg: ['rikon', 'särjen'],
      past3sg: ['rikkoi', 'särki'],
      perfectParticiple: ['rikkonut', 'särkenyt']
    },
    multipleChoice: ['korjata', 'rakentaa', 'riidellä'] },
  { id: 'att-spara',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att spara',
      forms: { present1sg: 'sparar', past3sg: 'sparade', perfectParticiple: 'sparat' }
    },
    finnish: { main: 'säästää', synonyms: [] },
    forms: {
      present1sg: 'säästän',
      past3sg: 'säästi',
      perfectParticiple: 'säästänyt'
    },
    multipleChoice: ['tuhlata', 'maksaa', 'ansaita'] },
  { id: 'att-tjana',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att tjäna',
      forms: { present1sg: 'tjänar', past3sg: 'tjänade', perfectParticiple: 'tjänat' }
    },
    finnish: { main: 'ansaita', synonyms: ['tienata'] },
    forms: {
      present1sg: ['ansaitsen', 'tienaan'],
      past3sg: ['ansaitsi', 'tienasi'],
      perfectParticiple: ['ansainnut', 'tienannut']
    },
    multipleChoice: ['maksaa', 'säästää', 'tuhlata'] },
  { id: 'att-planera',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att planera',
      forms: { present1sg: 'planerar', past3sg: 'planerade', perfectParticiple: 'planerat' }
    },
    finnish: { main: 'suunnitella', synonyms: [] },
    forms: {
      present1sg: 'suunnittelen',
      past3sg: 'suunnitteli',
      perfectParticiple: 'suunnitellut'
    },
    multipleChoice: ['päättää', 'järjestää', 'unohtaa'] },
  // Tanke, beslut och känslor
  { id: 'att-bestamma',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att bestämma',
      forms: { present1sg: 'bestämmer', past3sg: 'bestämde', perfectParticiple: 'bestämt' }
    },
    finnish: { main: 'päättää', synonyms: [] },
    forms: {
      present1sg: 'päätän',
      past3sg: 'päätti',
      perfectParticiple: 'päättänyt'
    },
    multipleChoice: ['valita', 'epäillä', 'suunnitella'] },
  { id: 'att-hoppas',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att hoppas',
      forms: { present1sg: 'hoppas', past3sg: 'hoppades', perfectParticiple: 'hoppats' }
    },
    finnish: { main: 'toivoa', synonyms: [] },
    forms: {
      present1sg: 'toivon',
      past3sg: 'toivoi',
      perfectParticiple: 'toivonut'
    },
    multipleChoice: ['haluta', 'pelätä', 'uskoa'] },
  { id: 'att-vara-radd',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att vara rädd för',
      forms: { present1sg: 'är rädd för', past3sg: 'var rädd för', perfectParticiple: 'varit rädd för' }
    },
    finnish: { main: 'pelätä', synonyms: [] },
    forms: {
      present1sg: ['pelkään'],
      past3sg: ['pelkäsi'],
      perfectParticiple: ['pelännyt']
    },
    multipleChoice: ['huolehtia', 'vihata', 'rohkaista'] },
  { id: 'att-tro',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att tro',
      forms: { present1sg: 'tror', past3sg: 'trodde', perfectParticiple: 'trott' }
    },
    finnish: { main: 'uskoa', synonyms: ['luulla'] },
    forms: {
      present1sg: ['uskon', 'luulen'],
      past3sg: ['uskoi', 'luuli'],
      perfectParticiple: ['uskonut', 'luullut']
    },
    multipleChoice: ['tietää', 'epäillä', 'toivoa'] },
  { id: 'att-tvivla',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att tvivla',
      forms: { present1sg: 'tvivlar', past3sg: 'tvivlade', perfectParticiple: 'tvivlat' }
    },
    finnish: { main: 'epäillä', synonyms: [] },
    forms: {
      present1sg: 'epäilen',
      past3sg: 'epäili',
      perfectParticiple: 'epäillyt'
    },
    multipleChoice: ['uskoa', 'ymmärtää', 'luottaa'] },
  // Vardag och natur
  { id: 'att-studera',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att studera',
      forms: { present1sg: 'studerar', past3sg: 'studerade', perfectParticiple: 'studerat' }
    },
    finnish: { main: 'opiskella', synonyms: [] },
    forms: {
      present1sg: 'opiskelen',
      past3sg: 'opiskeli',
      perfectParticiple: 'opiskellut'
    },
    multipleChoice: ['oppia', 'opettaa', 'työskennellä'] },
  { id: 'att-trana',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att träna',
      forms: { present1sg: 'tränar', past3sg: 'tränade', perfectParticiple: 'tränat' }
    },
    finnish: { main: 'harjoitella', synonyms: ['kuntoilla'] },
    forms: {
      present1sg: ['harjoittelen', 'kuntoilen'],
      past3sg: ['harjoitteli', 'kuntoili'],
      perfectParticiple: ['harjoitellut', 'kuntoillut']
    },
    multipleChoice: ['opiskella', 'levätä', 'juosta'] },
  { id: 'att-vila',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att vila',
      forms: { present1sg: 'vilar', past3sg: 'vilade', perfectParticiple: 'vilat' }
    },
    finnish: { main: 'levätä', synonyms: [] },
    forms: {
      present1sg: 'lepään',
      past3sg: 'lepäsi',
      perfectParticiple: 'levännyt'
    },
    multipleChoice: ['nukkua', 'herätä', 'työskennellä'] },
  { id: 'att-snoa',
    category: 'Verb', difficulty: 0.45, impersonal: true, swedish: {
      main: 'att snöa',
      forms: { present1sg: 'snöar', past3sg: 'snöade', perfectParticiple: 'snöat' }
    },
    finnish: { main: 'sataa lunta', synonyms: [] },
    forms: {
      present1sg: 'sataa lunta',
      past3sg: 'satoi lunta',
      perfectParticiple: 'satanut lunta'
    },
    multipleChoice: ['lumia', 'tuulla', 'paistaa'] },
  { id: 'att-blasa',
    category: 'Verb', difficulty: 0.4, impersonal: true, swedish: {
      main: 'att blåsa (vind)',
      forms: { present1sg: 'blåser', past3sg: 'blåste', perfectParticiple: 'blåst' }
    },
    finnish: { main: 'tuulla', synonyms: ['puhaltaa'] },
    forms: {
      present1sg: ['tuulee', 'puhaltaa'],
      past3sg: ['tuuli', 'puhalsi'],
      perfectParticiple: ['tuullut', 'puhaltanut']
    },
    multipleChoice: ['sataa', 'lumeta', 'puhua'] },
  { id: 'att-kladda-pa-sig',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att klä på sig',
      forms: { present1sg: 'klär på mig', past3sg: 'klädde på sig', perfectParticiple: 'klätt på mig' }
    },
    finnish: { main: 'pukeutua', synonyms: ['laittaa vaatteet päälle'] },
    forms: {
      present1sg: ['pukeudun', 'laitan vaatteet päälle'],
      past3sg: ['pukeutui', 'laittoi vaatteet päälle'],
      perfectParticiple: ['pukeutunut', 'laittanut vaatteet päälle']
    },
    multipleChoice: ['riisuutua', 'peseytyä', 'pakata'] },
  // Fler verb
  { id: 'att-klattra-allmant',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att klättra',
      forms: { present1sg: 'klättrar', past3sg: 'klättrade', perfectParticiple: 'klättrat' }
    },
    finnish: { main: 'kiipeillä', synonyms: [] },
    forms: {
      present1sg: 'kiipeilen',
      past3sg: 'kiipeili',
      perfectParticiple: 'kiipeillyt'
    },
    multipleChoice: ['kiirehtiä', 'pyöriä', 'keinua'] },
  { id: 'att-sakra',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att säkra',
      forms: { present1sg: 'säkrar', past3sg: 'säkrade', perfectParticiple: 'säkrat' }
    },
    finnish: { main: 'varmistaa', synonyms: [] },
    forms: {
      present1sg: 'varmistan',
      past3sg: 'varmisti',
      perfectParticiple: 'varmistanut'
    },
    multipleChoice: ['varastaa', 'varustaa', 'varoittaa'] },
  { id: 'att-falla-ner',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att falla ner',
      forms: { present1sg: 'faller ner', past3sg: 'föll ner', perfectParticiple: 'fallit ner' }
    },
    finnish: { main: 'pudota', synonyms: ['tippua'] },
    forms: {
      present1sg: ['putoan', 'tipun'],
      past3sg: ['putosi', 'tippui'],
      perfectParticiple: ['pudonnut', 'tippunut']
    },
    multipleChoice: ['pudottaa', 'kaatua', 'pudistaa'] },
  { id: 'att-dansa',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att dansa',
      forms: { present1sg: 'dansar', past3sg: 'dansade', perfectParticiple: 'dansat' }
    },
    finnish: { main: 'tanssia', synonyms: [] },
    forms: {
      present1sg: 'tanssin',
      past3sg: 'tanssi',
      perfectParticiple: 'tanssinut'
    },
    multipleChoice: ['tanssittaa', 'laulaa', 'hyppiä'] },
  { id: 'att-sjunga',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att sjunga',
      forms: { present1sg: 'sjunger', past3sg: 'sjöng', perfectParticiple: 'sjungit' }
    },
    finnish: { main: 'laulaa', synonyms: [] },
    forms: {
      present1sg: 'laulan',
      past3sg: 'lauloi',
      perfectParticiple: 'laulanut'
    },
    multipleChoice: ['lausua', 'soittaa', 'huutaa'] },
  { id: 'att-cykla',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att cykla',
      forms: { present1sg: 'cyklar', past3sg: 'cyklade', perfectParticiple: 'cyklat' }
    },
    finnish: { main: 'pyöräillä', synonyms: ['ajaa pyörällä'] },
    forms: {
      present1sg: ['pyöräilen', 'ajan pyörällä'],
      past3sg: ['pyöräili', 'ajoi pyörällä'],
      perfectParticiple: ['pyöräillyt', 'ajanut pyörällä']
    },
    multipleChoice: ['pyöriä', 'pyörittää', 'hiihtää'] },
  { id: 'att-vinna',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att vinna',
      forms: { present1sg: 'vinner', past3sg: 'vann', perfectParticiple: 'vunnit' }
    },
    finnish: { main: 'voittaa', synonyms: [] },
    forms: {
      present1sg: 'voitan',
      past3sg: 'voitti',
      perfectParticiple: 'voittanut'
    },
    multipleChoice: ['voidella', 'soittaa', 'hävitä'] },
  { id: 'att-forlora',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att förlora (en match)',
      forms: { present1sg: 'förlorar', past3sg: 'förlorade', perfectParticiple: 'förlorat' }
    },
    finnish: { main: 'hävitä', synonyms: [] },
    forms: {
      present1sg: 'häviän',
      past3sg: 'hävisi',
      perfectParticiple: 'hävinnyt'
    },
    multipleChoice: ['hävetä', 'hävittää', 'voittaa'] },
  { id: 'att-flyga',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att flyga',
      forms: { present1sg: 'flyger', past3sg: 'flög', perfectParticiple: 'flugit' }
    },
    finnish: { main: 'lentää', synonyms: [] },
    forms: {
      present1sg: 'lennän',
      past3sg: 'lensi',
      perfectParticiple: 'lentänyt'
    },
    multipleChoice: ['lennättää', 'leijua', 'liitää'] },
  { id: 'att-titta-pa',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att titta på',
      forms: { present1sg: 'tittar på', past3sg: 'tittade på', perfectParticiple: 'tittat på' }
    },
    finnish: { main: 'katsoa', synonyms: ['katsella'] },
    forms: {
      present1sg: ['katson', 'katselen'],
      past3sg: ['katsoi', 'katseli'],
      perfectParticiple: ['katsonut', 'katsellut']
    },
    multipleChoice: ['katsastaa', 'katsoutua', 'kuunnella'] },
  // Fler verb, del 2
  { id: 'att-ga',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att gå',
      forms: { present1sg: 'går', past3sg: 'gick', perfectParticiple: 'gått' }
    },
    finnish: { main: 'mennä', synonyms: [] },
    forms: {
      present1sg: 'menen',
      past3sg: 'meni',
      perfectParticiple: 'mennyt'
    },
    multipleChoice: ['tulla', 'meinata', 'juosta'] },
  { id: 'att-ligga',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att ligga',
      forms: { present1sg: 'ligger', past3sg: 'låg', perfectParticiple: 'legat' }
    },
    finnish: { main: 'maata', synonyms: [] },
    forms: {
      present1sg: 'makaan',
      past3sg: 'makasi',
      perfectParticiple: 'maannut'
    },
    multipleChoice: ['maistaa', 'maksaa', 'istua'] },
  { id: 'att-lyssna',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att lyssna',
      forms: { present1sg: 'lyssnar', past3sg: 'lyssnade', perfectParticiple: 'lyssnat' }
    },
    finnish: { main: 'kuunnella', synonyms: [] },
    forms: {
      present1sg: 'kuuntelen',
      past3sg: 'kuunteli',
      perfectParticiple: 'kuunnellut'
    },
    multipleChoice: ['kuulla', 'kuulua', 'kuiskata'] },
  { id: 'att-hamta',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att hämta',
      forms: { present1sg: 'hämtar', past3sg: 'hämtade', perfectParticiple: 'hämtat' }
    },
    finnish: { main: 'hakea', synonyms: ['noutaa'] },
    forms: {
      present1sg: ['haen', 'noudan'],
      past3sg: ['haki', 'nouti'],
      perfectParticiple: ['hakenut', 'noutanut']
    },
    multipleChoice: ['hakata', 'tuoda', 'viedä'] },
  { id: 'att-bara',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att bära',
      forms: { present1sg: 'bär', past3sg: 'bar', perfectParticiple: 'burit' }
    },
    finnish: { main: 'kantaa', synonyms: [] },
    forms: {
      present1sg: 'kannan',
      past3sg: 'kantoi',
      perfectParticiple: 'kantanut'
    },
    multipleChoice: ['kannattaa', 'kaataa', 'vetää'] },
  { id: 'att-kasta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att kasta',
      forms: { present1sg: 'kastar', past3sg: 'kastade', perfectParticiple: 'kastat' }
    },
    finnish: { main: 'heittää', synonyms: ['viskata'] },
    forms: {
      present1sg: ['heitän', 'viskaan'],
      past3sg: ['heitti', 'viskasi'],
      perfectParticiple: ['heittänyt', 'viskannut']
    },
    multipleChoice: ['heilua', 'herättää', 'potkaista'] },
  { id: 'att-grata',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att gråta',
      forms: { present1sg: 'gråter', past3sg: 'grät', perfectParticiple: 'gråtit' }
    },
    finnish: { main: 'itkeä', synonyms: [] },
    forms: {
      present1sg: 'itken',
      past3sg: 'itki',
      perfectParticiple: 'itkenyt'
    },
    multipleChoice: ['nauraa', 'itää', 'huutaa'] },
  { id: 'att-do',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att dö',
      forms: { present1sg: 'dör', past3sg: 'dog', perfectParticiple: 'dött' }
    },
    finnish: { main: 'kuolla', synonyms: [] },
    forms: {
      present1sg: 'kuolen',
      past3sg: 'kuoli',
      perfectParticiple: 'kuollut'
    },
    multipleChoice: ['kuulla', 'elää', 'tappaa'] },
  { id: 'att-stiga-upp',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att stiga upp',
      forms: { present1sg: 'stiger upp', past3sg: 'steg upp', perfectParticiple: 'stigit upp' }
    },
    finnish: { main: 'nousta ylös', synonyms: ['nousta'] },
    forms: {
      present1sg: ['nousen ylös', 'nousen'],
      past3sg: ['nousi ylös', 'nousi'],
      perfectParticiple: ['noussut ylös', 'noussut']
    },
    multipleChoice: ['nostaa', 'herätä', 'laskeutua'] },
  { id: 'att-visa',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att visa',
      forms: { present1sg: 'visar', past3sg: 'visade', perfectParticiple: 'visat' }
    },
    finnish: { main: 'näyttää', synonyms: [] },
    forms: {
      present1sg: 'näytän',
      past3sg: 'näytti',
      perfectParticiple: 'näyttänyt'
    },
    multipleChoice: ['nähdä', 'näytellä', 'näkyä'] },
  // Fler verb, del 3
  { id: 'att-kyssa',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att kyssa',
      forms: { present1sg: 'kysser', past3sg: 'kysste', perfectParticiple: 'kysst' }
    },
    finnish: { main: 'suudella', synonyms: [] },
    forms: { present1sg: 'suutelen', past3sg: 'suuteli', perfectParticiple: 'suudellut' },
    multipleChoice: ['suositella', 'suuttua', 'halata'] },
  { id: 'att-krama',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att krama',
      forms: { present1sg: 'kramar', past3sg: 'kramade', perfectParticiple: 'kramat' }
    },
    finnish: { main: 'halata', synonyms: [] },
    forms: { present1sg: 'halaan', past3sg: 'halasi', perfectParticiple: 'halannut' },
    multipleChoice: ['haluta', 'hakata', 'suudella'] },
  { id: 'att-dra',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att dra',
      forms: { present1sg: 'drar', past3sg: 'drog', perfectParticiple: 'dragit' }
    },
    finnish: { main: 'vetää', synonyms: [] },
    forms: { present1sg: 'vedän', past3sg: 'veti', perfectParticiple: 'vetänyt' },
    multipleChoice: ['viedä', 'vetäytyä', 'työntää'] },
  { id: 'att-knuffa',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att knuffa',
      forms: { present1sg: 'knuffar', past3sg: 'knuffade', perfectParticiple: 'knuffat' }
    },
    finnish: { main: 'työntää', synonyms: [] },
    forms: { present1sg: 'työnnän', past3sg: 'työnsi', perfectParticiple: 'työntänyt' },
    multipleChoice: ['työllistää', 'vetää', 'tyytyä'] },
  { id: 'att-sparka',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att sparka',
      forms: { present1sg: 'sparkar', past3sg: 'sparkade', perfectParticiple: 'sparkat' }
    },
    finnish: { main: 'potkaista', synonyms: [] },
    forms: { present1sg: 'potkaisen', past3sg: 'potkaisi', perfectParticiple: 'potkaissut' },
    multipleChoice: ['potea', 'heittää', 'lyödä'] },
  { id: 'att-skara',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att skära',
      forms: { present1sg: 'skär', past3sg: 'skar', perfectParticiple: 'skurit' }
    },
    finnish: { main: 'leikata', synonyms: [] },
    forms: { present1sg: 'leikkaan', past3sg: 'leikkasi', perfectParticiple: 'leikannut' },
    multipleChoice: ['leikkiä', 'pilkkoa', 'repiä'] },
  { id: 'att-baka',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att baka',
      forms: { present1sg: 'bakar', past3sg: 'bakade', perfectParticiple: 'bakat' }
    },
    finnish: { main: 'leipoa', synonyms: [] },
    forms: { present1sg: 'leivon', past3sg: 'leipoi', perfectParticiple: 'leiponut' },
    multipleChoice: ['leikata', 'keittää', 'paistaa'] },
  { id: 'att-mala',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att måla',
      forms: { present1sg: 'målar', past3sg: 'målade', perfectParticiple: 'målat' }
    },
    finnish: { main: 'maalata', synonyms: [] },
    forms: { present1sg: 'maalaan', past3sg: 'maalasi', perfectParticiple: 'maalannut' },
    multipleChoice: ['piirtää', 'maalautua', 'maksaa'] },
  { id: 'att-rita',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att rita',
      forms: { present1sg: 'ritar', past3sg: 'ritade', perfectParticiple: 'ritat' }
    },
    finnish: { main: 'piirtää', synonyms: [] },
    forms: { present1sg: 'piirrän', past3sg: 'piirsi', perfectParticiple: 'piirtänyt' },
    multipleChoice: ['piirittää', 'kirjoittaa', 'maalata'] },
  { id: 'att-stjala',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att stjäla',
      forms: { present1sg: 'stjäl', past3sg: 'stal', perfectParticiple: 'stulit' }
    },
    finnish: { main: 'varastaa', synonyms: [] },
    forms: { present1sg: 'varastan', past3sg: 'varasti', perfectParticiple: 'varastanut' },
    multipleChoice: ['varmistaa', 'varata', 'varastoida'] },
  { id: 'att-gomma',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att gömma',
      forms: { present1sg: 'gömmer', past3sg: 'gömde', perfectParticiple: 'gömt' }
    },
    finnish: { main: 'piilottaa', synonyms: [] },
    forms: { present1sg: 'piilotan', past3sg: 'piilotti', perfectParticiple: 'piilottanut' },
    multipleChoice: ['piiloutua', 'peittää', 'unohtaa'] },
  { id: 'att-tappa-bort',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att tappa bort',
      forms: { present1sg: 'tappar bort', past3sg: 'tappade bort', perfectParticiple: 'tappat bort' }
    },
    finnish: { main: 'kadottaa', synonyms: [] },
    forms: { present1sg: 'kadotan', past3sg: 'kadotti', perfectParticiple: 'kadottanut' },
    multipleChoice: ['kadota', 'kaataa', 'löytää'] },
  { id: 'att-byta',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att byta',
      forms: { present1sg: 'byter', past3sg: 'bytte', perfectParticiple: 'bytt' }
    },
    finnish: { main: 'vaihtaa', synonyms: [] },
    forms: { present1sg: 'vaihdan', past3sg: 'vaihtoi', perfectParticiple: 'vaihtanut' },
    multipleChoice: ['vaihtua', 'vaatia', 'muuttaa'] },
  { id: 'att-mata',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att mäta',
      forms: { present1sg: 'mäter', past3sg: 'mätte', perfectParticiple: 'mätt' }
    },
    finnish: { main: 'mitata', synonyms: [] },
    forms: { present1sg: 'mittaan', past3sg: 'mittasi', perfectParticiple: 'mitannut' },
    multipleChoice: ['mitätöidä', 'punnita', 'laskea'] },
  { id: 'att-rakna',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att räkna',
      forms: { present1sg: 'räknar', past3sg: 'räknade', perfectParticiple: 'räknat' }
    },
    finnish: { main: 'laskea', synonyms: [] },
    forms: { present1sg: 'lasken', past3sg: 'laski', perfectParticiple: 'laskenut' },
    multipleChoice: ['laskeutua', 'lukea', 'laskettaa'] },
  { id: 'att-sy',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att sy',
      forms: { present1sg: 'syr', past3sg: 'sydde', perfectParticiple: 'sytt' }
    },
    finnish: { main: 'ommella', synonyms: [] },
    forms: { present1sg: 'ompelen', past3sg: 'ompeli', perfectParticiple: 'ommellut' },
    multipleChoice: ['omistaa', 'neuloa', 'virkata'] },
  { id: 'att-andas',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att andas',
      forms: { present1sg: 'andas', past3sg: 'andades', perfectParticiple: 'andats' }
    },
    finnish: { main: 'hengittää', synonyms: [] },
    forms: { present1sg: 'hengitän', past3sg: 'hengitti', perfectParticiple: 'hengittänyt' },
    multipleChoice: ['hengailla', 'henkiä', 'huokaista'] },
  { id: 'att-viska',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att viska',
      forms: { present1sg: 'viskar', past3sg: 'viskade', perfectParticiple: 'viskat' }
    },
    finnish: { main: 'kuiskata', synonyms: [] },
    forms: { present1sg: 'kuiskaan', past3sg: 'kuiskasi', perfectParticiple: 'kuiskannut' },
    multipleChoice: ['huutaa', 'viskata', 'kuivata'] },
  { id: 'att-skrika',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att skrika',
      forms: { present1sg: 'skriker', past3sg: 'skrek', perfectParticiple: 'skrikit' }
    },
    finnish: { main: 'huutaa', synonyms: [] },
    forms: { present1sg: 'huudan', past3sg: 'huusi', perfectParticiple: 'huutanut' },
    multipleChoice: ['huuhtoa', 'kuiskata', 'huitoa'] },
  { id: 'att-dyka',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att dyka',
      forms: { present1sg: 'dyker', past3sg: 'dök', perfectParticiple: 'dykt' }
    },
    finnish: { main: 'sukeltaa', synonyms: [] },
    forms: { present1sg: 'sukellan', past3sg: 'sukelsi', perfectParticiple: 'sukeltanut' },
    multipleChoice: ['sulkea', 'uida', 'sujahtaa'] },
  // Fler verb, del 4
  { id: 'att-hanga-upp',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att hänga upp',
      forms: { present1sg: 'hänger upp', past3sg: 'hängde upp', perfectParticiple: 'hängt upp' }
    },
    finnish: { main: 'ripustaa', synonyms: [] },
    forms: { present1sg: 'ripustan', past3sg: 'ripusti', perfectParticiple: 'ripustanut' },
    multipleChoice: ['riippua', 'roikkua', 'rapsuttaa'] },
  { id: 'att-fylla',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att fylla',
      forms: { present1sg: 'fyller', past3sg: 'fyllde', perfectParticiple: 'fyllt' }
    },
    finnish: { main: 'täyttää', synonyms: [] },
    forms: { present1sg: 'täytän', past3sg: 'täytti', perfectParticiple: 'täyttänyt' },
    multipleChoice: ['täytyä', 'tyhjentää', 'täydentää'] },
  { id: 'att-tomma',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att tömma',
      forms: { present1sg: 'tömmer', past3sg: 'tömde', perfectParticiple: 'tömt' }
    },
    finnish: { main: 'tyhjentää', synonyms: [] },
    forms: { present1sg: 'tyhjennän', past3sg: 'tyhjensi', perfectParticiple: 'tyhjentänyt' },
    multipleChoice: ['täyttää', 'tyhjetä', 'tyhmentää'] },
  { id: 'att-lyfta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att lyfta',
      forms: { present1sg: 'lyfter', past3sg: 'lyfte', perfectParticiple: 'lyft' }
    },
    finnish: { main: 'nostaa', synonyms: [] },
    forms: { present1sg: 'nostan', past3sg: 'nosti', perfectParticiple: 'nostanut' },
    multipleChoice: ['nousta', 'noutaa', 'kantaa'] },
  { id: 'att-grava',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att gräva',
      forms: { present1sg: 'gräver', past3sg: 'grävde', perfectParticiple: 'grävt' }
    },
    finnish: { main: 'kaivaa', synonyms: [] },
    forms: { present1sg: 'kaivan', past3sg: 'kaivoi', perfectParticiple: 'kaivanut' },
    multipleChoice: ['kaivata', 'kaataa', 'haudata'] },
  { id: 'att-fiska',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att fiska',
      forms: { present1sg: 'fiskar', past3sg: 'fiskade', perfectParticiple: 'fiskat' }
    },
    finnish: { main: 'kalastaa', synonyms: [] },
    forms: { present1sg: 'kalastan', past3sg: 'kalasti', perfectParticiple: 'kalastanut' },
    multipleChoice: ['kalistaa', 'metsästää', 'sukeltaa'] },
  { id: 'att-jaga',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att jaga',
      forms: { present1sg: 'jagar', past3sg: 'jagade', perfectParticiple: 'jagat' }
    },
    finnish: { main: 'metsästää', synonyms: [] },
    forms: { present1sg: 'metsästän', past3sg: 'metsästi', perfectParticiple: 'metsästänyt' },
    multipleChoice: ['kalastaa', 'menestyä', 'ampua'] },
  { id: 'att-gissa',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att gissa',
      forms: { present1sg: 'gissar', past3sg: 'gissade', perfectParticiple: 'gissat' }
    },
    finnish: { main: 'arvata', synonyms: [] },
    forms: { present1sg: 'arvaan', past3sg: 'arvasi', perfectParticiple: 'arvannut' },
    multipleChoice: ['arvioida', 'arvostaa', 'luulla'] },
  { id: 'att-lasa-dorr',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att låsa',
      forms: { present1sg: 'låser', past3sg: 'låste', perfectParticiple: 'låst' }
    },
    finnish: { main: 'lukita', synonyms: [] },
    forms: { present1sg: 'lukitsen', past3sg: 'lukitsi', perfectParticiple: 'lukinnut' },
    multipleChoice: ['lukea', 'sulkea', 'avata'] },
  { id: 'att-tanda',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att tända',
      forms: { present1sg: 'tänder', past3sg: 'tände', perfectParticiple: 'tänt' }
    },
    finnish: { main: 'sytyttää', synonyms: [] },
    forms: { present1sg: 'sytytän', past3sg: 'sytytti', perfectParticiple: 'sytyttänyt' },
    multipleChoice: ['syttyä', 'sammuttaa', 'synnyttää'] },
    { id: 'att-anvanda',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att använda',
      forms: { present1sg: 'använder', past3sg: 'använde', perfectParticiple: 'använt' }
    },
    finnish: { main: 'käyttää', synonyms: ['hyödyntää'] },
    forms: { present1sg: ['käytän', 'hyödynnän'], past3sg: ['käytti', 'hyödynsi'], perfectParticiple: ['käyttänyt', 'hyödyntänyt'] },
    multipleChoice: ['käyttäytyä', 'käydä', 'käsitellä'] },
 
  // 2) Ljud
  { id: 'att-surra',
    category: 'Verb', difficulty: 0.65, impersonal: true, swedish: {
      main: 'att surra',
      forms: { present1sg: 'surrar', past3sg: 'surrade', perfectParticiple: 'surrat' }
    },
    finnish: { main: 'surista', synonyms: ['hurista'] },
    forms: { present1sg: ['surisee', 'hurisee'], past3sg: ['surisi', 'hurisi'], perfectParticiple: ['surissut', 'hurissut'] },
    multipleChoice: ['surra', 'suhista', 'sorista'] },
  { id: 'att-pipa',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att pipa',
      forms: { present1sg: 'piper', past3sg: 'pep', perfectParticiple: 'pipit' }
    },
    finnish: { main: 'piipata', synonyms: ['piipittää'] },
    forms: { present1sg: ['piippaan', 'piipitän'], past3sg: ['piippasi', 'piipitti'], perfectParticiple: ['piipannut', 'piipittänyt'] },
    multipleChoice: ['viheltää', 'piirtää', 'kiljua'] },
  { id: 'att-knarra',
    category: 'Verb', difficulty: 0.65, impersonal: true, swedish: {
      main: 'att knarra',
      forms: { present1sg: 'knarrar', past3sg: 'knarrade', perfectParticiple: 'knarrat' }
    },
    finnish: { main: 'narista', synonyms: ['natista'] },
    forms: { present1sg: ['narisee', 'natisee'], past3sg: ['narisi', 'natisi'], perfectParticiple: ['narissut', 'natissut'] },
    multipleChoice: ['nauraa', 'rahista', 'murista'] },
  { id: 'att-skramla',
    category: 'Verb', difficulty: 0.6, impersonal: true, swedish: {
      main: 'att skramla',
      forms: { present1sg: 'skramlar', past3sg: 'skramlade', perfectParticiple: 'skramlat' }
    },
    finnish: { main: 'kolista', synonyms: ['rämistä'] },
    forms: { present1sg: ['kolisee', 'rämisee'], past3sg: ['kolisi', 'rämisi'], perfectParticiple: ['kolissut', 'rämissyt'] },
    multipleChoice: ['kolhia', 'jyristä', 'kahista'] },
  { id: 'att-frasa',
    category: 'Verb', difficulty: 0.65, impersonal: true, swedish: {
      main: 'att fräsa',
      forms: { present1sg: 'fräser', past3sg: 'fräste', perfectParticiple: 'fräst' }
    },
    finnish: { main: 'sihistä', synonyms: ['tiristä'] },
    forms: { present1sg: ['sihisee', 'tirisee'], past3sg: ['sihisi', 'tirisi'], perfectParticiple: ['sihissyt', 'tirissyt'] },
    multipleChoice: ['sihdata', 'kihistä', 'supista'] },
  { id: 'att-brusa',
    category: 'Verb', difficulty: 0.55, impersonal: true, swedish: {
      main: 'att brusa',
      forms: { present1sg: 'brusar', past3sg: 'brusade', perfectParticiple: 'brusat' }
    },
    finnish: { main: 'kohista', synonyms: ['humista'] },
    forms: { present1sg: ['kohisee', 'humisee'], past3sg: ['kohisi', 'humisi'], perfectParticiple: ['kohissut', 'humissut'] },
    multipleChoice: ['kohota', 'kuiskata', 'pauhata'] },
 
  // 3) Rörelse
  { id: 'att-skaka',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att skaka (darra)',
      forms: { present1sg: 'skakar', past3sg: 'skakade', perfectParticiple: 'skakat' }
    },
    finnish: { main: 'täristä', synonyms: ['vapista'] },
    forms: { present1sg: ['tärisen', 'vapisen'], past3sg: ['tärisi', 'vapisi'], perfectParticiple: ['tärissyt', 'vapissut'] },
    multipleChoice: ['törmätä', 'täyttyä', 'huojua'] },
  { id: 'att-vibrera',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att vibrera',
      forms: { present1sg: 'vibrerar', past3sg: 'vibrerade', perfectParticiple: 'vibrerat' }
    },
    finnish: { main: 'väristä', synonyms: ['värähdellä'] },
    forms: { present1sg: ['värisen', 'värähtelen'], past3sg: ['värisi', 'värähteli'], perfectParticiple: ['värissyt', 'värähdellyt'] },
    multipleChoice: ['värjätä', 'väittää', 'väistää'] },
  { id: 'att-snurra',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att snurra',
      forms: { present1sg: 'snurrar', past3sg: 'snurrade', perfectParticiple: 'snurrat' }
    },
    finnish: { main: 'pyöriä', synonyms: [] },
    forms: { present1sg: 'pyörin', past3sg: 'pyöri', perfectParticiple: 'pyörinyt' },
    multipleChoice: ['pyrkiä', 'pyytää', 'pyyhkiä'] },
  { id: 'att-svaja',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att svaja',
      forms: { present1sg: 'svajar', past3sg: 'svajade', perfectParticiple: 'svajat' }
    },
    finnish: { main: 'huojua', synonyms: ['keinua', 'heilua'] },
    forms: { present1sg: ['huojun', 'keinun', 'heilun'], past3sg: ['huojui', 'keinui', 'heilui'], perfectParticiple: ['huojunut', 'keinunut', 'heilunut'] },
    multipleChoice: ['huokua', 'huokaista', 'leijua'] },
  { id: 'att-studsa',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att studsa',
      forms: { present1sg: 'studsar', past3sg: 'studsade', perfectParticiple: 'studsat' }
    },
    finnish: { main: 'pomppia', synonyms: ['kimmota'] },
    forms: { present1sg: ['pompin', 'kimpoan'], past3sg: ['pomppi', 'kimposi'], perfectParticiple: ['pomppinut', 'kimmonnut'] },
    multipleChoice: ['hyppiä', 'poimia', 'pompottaa'] },
  { id: 'att-glida',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att glida',
      forms: { present1sg: 'glider', past3sg: 'gled', perfectParticiple: 'glidit' }
    },
    finnish: { main: 'liukua', synonyms: [] },
    forms: { present1sg: "liu'un", past3sg: 'liukui', perfectParticiple: 'liukunut' },
    multipleChoice: ['liukastua', 'liikkua', 'liueta'] },
  { id: 'att-rulla',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att rulla',
      forms: { present1sg: 'rullar', past3sg: 'rullade', perfectParticiple: 'rullat' }
    },
    finnish: { main: 'vieriä', synonyms: ['rullata'] },
    forms: { present1sg: ['vierin', 'rullaan'], past3sg: ['vieri', 'rullasi'], perfectParticiple: ['vierinyt', 'rullannut'] },
    multipleChoice: ['vierailla', 'viedä', 'kieriskellä'] },
  { id: 'att-sjunka',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att sjunka',
      forms: { present1sg: 'sjunker', past3sg: 'sjönk', perfectParticiple: 'sjunkit' }
    },
    finnish: { main: 'upota', synonyms: ['vajota'] },
    forms: { present1sg: ['uppoan', 'vajoan'], past3sg: ['upposi', 'vajosi'], perfectParticiple: ['uponnut', 'vajonnut'] },
    multipleChoice: ['upottaa', 'uhota', 'sukeltaa'] },
  { id: 'att-fladdra',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att fladdra',
      forms: { present1sg: 'fladdrar', past3sg: 'fladdrade', perfectParticiple: 'fladdrat' }
    },
    finnish: { main: 'lepattaa', synonyms: ['liehua'] },
    forms: { present1sg: ['lepatan', 'liehun'], past3sg: ['lepatti', 'liehui'], perfectParticiple: ['lepattanut', 'liehunut'] },
    multipleChoice: ['lepäillä', 'leijailla', 'lennättää'] },
 
  // 4) Ljus, värme och knaster
  { id: 'att-blinka',
    category: 'Verb', difficulty: 0.6, impersonal: true, swedish: {
      main: 'att blinka (om ljus)',
      forms: { present1sg: 'blinkar', past3sg: 'blinkade', perfectParticiple: 'blinkat' }
    },
    finnish: { main: 'vilkkua', synonyms: [] },
    forms: { present1sg: 'vilkkuu', past3sg: 'vilkkui', perfectParticiple: 'vilkkunut' },
    multipleChoice: ['vilkuttaa', 'vilkaista', 'vilistä'] },
  { id: 'att-gloda',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att glöda',
      forms: { present1sg: 'glöder', past3sg: 'glödde', perfectParticiple: 'glött' }
    },
    finnish: { main: 'hehkua', synonyms: [] },
    forms: { present1sg: 'hehkun', past3sg: 'hehkui', perfectParticiple: 'hehkunut' },
    multipleChoice: ['hehkuttaa', 'loistaa', 'palaa'] },
  { id: 'att-gnistra',
    category: 'Verb', difficulty: 0.55, impersonal: true, swedish: {
      main: 'att gnistra',
      forms: { present1sg: 'gnistrar', past3sg: 'gnistrade', perfectParticiple: 'gnistrat' }
    },
    finnish: { main: 'kimaltaa', synonyms: ['säihkyä', 'kipinöidä'] },
    forms: { present1sg: ['kimaltaa', 'säihkyy', 'kipinöi'], past3sg: ['kimalsi', 'säihkyi', 'kipinöi'], perfectParticiple: ['kimaltanut', 'säihkynyt', 'kipinöinyt'] },
    multipleChoice: ['kimittää', 'kiillottaa', 'kiristää'] },
  { id: 'att-koka',
    category: 'Verb', difficulty: 0.5, impersonal: true, swedish: {
      main: 'att koka (om vatten)',
      forms: { present1sg: 'kokar', past3sg: 'kokade', perfectParticiple: 'kokat' }
    },
    finnish: { main: 'kiehua', synonyms: [] },
    forms: { present1sg: 'kiehuu', past3sg: 'kiehui', perfectParticiple: 'kiehunut' },
    multipleChoice: ['keittää', 'kiehtoa', 'kiehnätä'] },
  { id: 'att-spraka',
    category: 'Verb', difficulty: 0.55, impersonal: true, swedish: {
      main: 'att spraka',
      forms: { present1sg: 'sprakar', past3sg: 'sprakade', perfectParticiple: 'sprakat' }
    },
    finnish: { main: 'rätistä', synonyms: ['räiskyä'] },
    forms: { present1sg: ['rätisee', 'räiskyy'], past3sg: ['rätisi', 'räiskyi'], perfectParticiple: ['rätissyt', 'räiskynyt'] },
    multipleChoice: ['rähistä', 'ratketa', 'räpytellä'] },
 
  // 5) Formförändring
  { id: 'att-spricka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att spricka',
      forms: { present1sg: 'spricker', past3sg: 'sprack', perfectParticiple: 'spruckit' }
    },
    finnish: { main: 'haljeta', synonyms: ['revetä'] },
    forms: { present1sg: ['halkean', 'repeän'], past3sg: ['halkesi', 'repesi'], perfectParticiple: ['haljennut', 'revennyt'] },
    multipleChoice: ['halkaista', 'halata', 'hajota'] },
  { id: 'att-svalla',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att svälla',
      forms: { present1sg: 'sväller', past3sg: 'svällde', perfectParticiple: 'svällt' }
    },
    finnish: { main: 'turvota', synonyms: ['paisua'] },
    forms: { present1sg: ['turpoan', 'paisun'], past3sg: ['turposi', 'paisui'], perfectParticiple: ['turvonnut', 'paisunut'] },
    multipleChoice: ['turmella', 'turvata', 'laajentua'] },
  { id: 'att-krympa',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att krympa',
      forms: { present1sg: 'krymper', past3sg: 'krympte', perfectParticiple: 'krympt' }
    },
    finnish: { main: 'kutistua', synonyms: [] },
    forms: { present1sg: 'kutistun', past3sg: 'kutistui', perfectParticiple: 'kutistunut' },
    multipleChoice: ['kutittaa', 'kutsua', 'pienentää'] },
  { id: 'att-bojas',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att böjas',
      forms: { present1sg: 'böjs', past3sg: 'böjdes', perfectParticiple: 'böjts' }
    },
    finnish: { main: 'taipua', synonyms: [] },
    forms: { present1sg: 'taivun', past3sg: 'taipui', perfectParticiple: 'taipunut' },
    multipleChoice: ['taivuttaa', 'taittaa', 'tarttua'] },
  { id: 'att-rosta',
    category: 'Verb', difficulty: 0.65, impersonal: true, swedish: {
      main: 'att rosta (bli rostig)',
      forms: { present1sg: 'rostar', past3sg: 'rostade', perfectParticiple: 'rostat' }
    },
    finnish: { main: 'ruostua', synonyms: [] },
    forms: { present1sg: 'ruostuu', past3sg: 'ruostui', perfectParticiple: 'ruostunut' },
    multipleChoice: ['roskata', 'ruskistua', 'paahtaa'] },
  { id: 'att-flagna',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att flagna',
      forms: { present1sg: 'flagnar', past3sg: 'flagnade', perfectParticiple: 'flagnat' }
    },
    finnish: { main: 'hilseillä', synonyms: ['lohkeilla'] },
    forms: { present1sg: ['hilseilen', 'lohkeilen'], past3sg: ['hilseili', 'lohkeili'], perfectParticiple: ['hilseillyt', 'lohkeillut'] },
    multipleChoice: ['hilata', 'haalistua', 'kuoria'] },
 
  // 6) Vätska
  { id: 'att-droppa',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att droppa',
      forms: { present1sg: 'droppar', past3sg: 'droppade', perfectParticiple: 'droppat' }
    },
    finnish: { main: 'tippua', synonyms: ['tiputtaa'] },
    forms: { present1sg: ['tipun', 'tiputan'], past3sg: ['tippui', 'tiputti'], perfectParticiple: ['tippunut', 'tiputtanut'] },
    multipleChoice: ['tipahtaa', 'pudottaa', 'tihkua'] },
  { id: 'att-lacka',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att läcka',
      forms: { present1sg: 'läcker', past3sg: 'läckte', perfectParticiple: 'läckt' }
    },
    finnish: { main: 'vuotaa', synonyms: [] },
    forms: { present1sg: 'vuodan', past3sg: 'vuoti', perfectParticiple: 'vuotanut' },
    multipleChoice: ['vuolla', 'vuokrata', 'voittaa'] },
  { id: 'att-rinna',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att rinna',
      forms: { present1sg: 'rinner', past3sg: 'rann', perfectParticiple: 'runnit' }
    },
    finnish: { main: 'valua', synonyms: ['virrata'] },
    forms: { present1sg: ['valun', 'virtaan'], past3sg: ['valui', 'virtasi'], perfectParticiple: ['valunut', 'virrannut'] },
    multipleChoice: ['valuttaa', 'valvoa', 'valaa'] },
  { id: 'att-stanka',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att stänka',
      forms: { present1sg: 'stänker', past3sg: 'stänkte', perfectParticiple: 'stänkt' }
    },
    finnish: { main: 'roiskua', synonyms: ['roiskuttaa'] },
    forms: { present1sg: ['roiskun', 'roiskutan'], past3sg: ['roiskui', 'roiskutti'], perfectParticiple: ['roiskunut', 'roiskuttanut'] },
    multipleChoice: ['roikkua', 'ruiskuttaa', 'pärskiä'] },
  // Nya verb (nya_verb.csv)
  { id: 'att-maste',
    category: 'Verb', difficulty: 0.4, swedish: { main: 'jag måste' },
    finnish: { main: 'minun täytyy', synonyms: [] },
    multipleChoice: ['minä täytyy', 'minulla täytyy', 'minulle täytyy'] },
  { id: 'att-kunna',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att kunna (ha förmågan)',
      forms: { present1sg: 'kan', past3sg: 'kunde', perfectParticiple: 'kunnat' }
    },
    finnish: { main: 'osata', synonyms: [] },
    forms: { present1sg: 'osaan', past3sg: 'osasi', perfectParticiple: 'osannut' },
    multipleChoice: ['ostaa', 'osua', 'voida'] },
  { id: 'att-orka',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att orka',
      forms: { present1sg: 'orkar', past3sg: 'orkade', perfectParticiple: 'orkat' }
    },
    finnish: { main: 'jaksaa', synonyms: [] },
    forms: { present1sg: 'jaksan', past3sg: 'jaksoi', perfectParticiple: 'jaksanut' },
    multipleChoice: ['jakaa', 'jatkaa', 'joutaa'] },
  { id: 'att-fa-lov',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att få (lov)',
      forms: { present1sg: 'får (lov)', past3sg: 'fick (lov)', perfectParticiple: 'fått (lov)' }
    },
    finnish: { main: 'saada lupa', synonyms: [] },
    forms: { present1sg: 'saan luvan', past3sg: 'sai luvan', perfectParticiple: 'saanut luvan' },
    multipleChoice: ['antaa lupa', 'saada apua', 'luvata'] },
  { id: 'att-tycka-om',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att tycka om',
      forms: { present1sg: 'tycker om', past3sg: 'tyckte om', perfectParticiple: 'tyckt om' }
    },
    finnish: { main: 'pitää', synonyms: [] },
    forms: { present1sg: 'pidän', past3sg: 'piti', perfectParticiple: 'pitänyt' },
    multipleChoice: ['pidellä', 'puhua', 'pestä'] },

  { id: 'att-gilla',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att gilla (vardagligt)',
      forms: { present1sg: 'gillar', past3sg: 'gillade', perfectParticiple: 'gillat' }
    },
    finnish: { main: 'tykätä', synonyms: [] },
    forms: { present1sg: 'tykkään', past3sg: 'tykkäsi', perfectParticiple: 'tykännyt' },
    multipleChoice: ['tykyttää', 'tietää', 'tuntea'] },
  { id: 'att-traffa',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att träffa',
      forms: { present1sg: 'träffar', past3sg: 'träffade', perfectParticiple: 'träffat' }
    },
    finnish: { main: 'tavata', synonyms: [] },
    forms: { present1sg: 'tapaan', past3sg: 'tapasi', perfectParticiple: 'tavannut' },
    multipleChoice: ['tavoitella', 'taputtaa', 'tavoittaa'] },
  { id: 'att-mota',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att möta (slumpvis)',
      forms: { present1sg: 'möter', past3sg: 'mötte', perfectParticiple: 'mött' }
    },
    finnish: { main: 'kohdata', synonyms: [] },
    forms: { present1sg: 'kohtaan', past3sg: 'kohtasi', perfectParticiple: 'kohdannut' },
    multipleChoice: ['kohdistaa', 'kohota', 'kohentaa'] },
  { id: 'att-besoka',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att besöka',
      forms: { present1sg: 'besöker', past3sg: 'besökte', perfectParticiple: 'besökt' }
    },
    finnish: { main: 'vierailla', synonyms: [] },
    forms: { present1sg: 'vierailen', past3sg: 'vieraili', perfectParticiple: 'vieraillut' },
    multipleChoice: ['vieriä', 'vieroittaa', 'vierittää'] },
  { id: 'att-ge-sig-ivag',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att ge sig iväg',
      forms: { present1sg: 'ger mig iväg', past3sg: 'gav sig iväg', perfectParticiple: 'gett mig iväg' }
    },
    finnish: { main: 'lähteä', synonyms: [] },
    forms: { present1sg: 'lähden', past3sg: 'lähti', perfectParticiple: 'lähtenyt' },
    multipleChoice: ['lähettää', 'lähestyä', 'lohjeta'] },
  { id: 'att-stanna',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att stanna (sluta röra sig)',
      forms: { present1sg: 'stannar', past3sg: 'stannade', perfectParticiple: 'stannat' }
    },
    finnish: { main: 'pysähtyä', synonyms: [] },
    forms: { present1sg: 'pysähdyn', past3sg: 'pysähtyi', perfectParticiple: 'pysähtynyt' },
    multipleChoice: ['pysäyttää', 'pysyä', 'pysäköidä'] },
  { id: 'att-stanna-kvar',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att stanna kvar',
      forms: { present1sg: 'stannar kvar', past3sg: 'stannade kvar', perfectParticiple: 'stannat kvar' }
    },
    finnish: { main: 'jäädä', synonyms: [] },
    forms: { present1sg: 'jään', past3sg: 'jäi', perfectParticiple: 'jäänyt' },
    multipleChoice: ['jättää', 'jäätyä', 'jäädyttää'] },
  { id: 'att-folja',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att följa',
      forms: { present1sg: 'följer', past3sg: 'följde', perfectParticiple: 'följt' }
    },
    finnish: { main: 'seurata', synonyms: [] },
    forms: { present1sg: 'seuraan', past3sg: 'seurasi', perfectParticiple: 'seurannut' },
    multipleChoice: ['seurustella', 'seuloa', 'seurailla'] },
  { id: 'att-fora',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att föra/ta med sig',
      forms: { present1sg: 'tar med mig', past3sg: 'tog med sig', perfectParticiple: 'tagit med mig' }
    },
    finnish: { main: 'viedä', synonyms: [] },
    forms: { present1sg: 'vien', past3sg: 'vei', perfectParticiple: 'vienyt' },
    multipleChoice: ['vetää', 'viettää', 'vihjata'] },
  { id: 'att-hamta-med-sig',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att hämta med sig/ta hit',
      forms: { present1sg: 'tar hit', past3sg: 'tog hit', perfectParticiple: 'tagit hit' }
    },
    finnish: { main: 'tuoda', synonyms: [] },
    forms: { present1sg: 'tuon', past3sg: 'toi', perfectParticiple: 'tuonut' },
    multipleChoice: ['tuottaa', 'tuoksua', 'viedä'] },
  { id: 'att-satta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att sätta/lägga',
      forms: { present1sg: 'lägger', past3sg: 'lade', perfectParticiple: 'lagt' }
    },
    finnish: { main: 'laittaa', synonyms: [] },
    forms: { present1sg: 'laitan', past3sg: 'laittoi', perfectParticiple: 'laittanut' },
    multipleChoice: ['lainata', 'laatia', 'laihtua'] },
  { id: 'att-stalla',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att ställa',
      forms: { present1sg: 'ställer', past3sg: 'ställde', perfectParticiple: 'ställt' }
    },
    finnish: { main: 'panna', synonyms: [] },
    forms: { present1sg: 'panen', past3sg: 'pani', perfectParticiple: 'pannut' },
    multipleChoice: ['painaa', 'paneutua', 'pantata'] },
  { id: 'att-halla-fast',
    category: 'Verb', difficulty: 0.55, swedish: { main: 'jag håller fast i det' },
    finnish: { main: 'minä pidän kiinni siitä', synonyms: [] },
    multipleChoice: ['minä pidän kiinni sitä', 'minä pidän kiinni sen', 'minä pidän kiinni sille'] },
  { id: 'att-kla-av-sig',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att klä av sig',
      forms: { present1sg: 'klär av mig', past3sg: 'klädde av sig', perfectParticiple: 'klätt av mig' }
    },
    finnish: { main: 'riisuutua', synonyms: [] },
    forms: { present1sg: 'riisuudun', past3sg: 'riisuutui', perfectParticiple: 'riisuutunut' },
    multipleChoice: ['riisua', 'pukeutua', 'riisuttaa'] },
  { id: 'att-tvatta-sig',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att tvätta sig',
      forms: { present1sg: 'tvättar mig', past3sg: 'tvättade sig', perfectParticiple: 'tvättat mig' }
    },
    finnish: { main: 'peseytyä', synonyms: [] },
    forms: { present1sg: 'peseydyn', past3sg: 'peseytyi', perfectParticiple: 'peseytynyt' },
    multipleChoice: ['pestä', 'pesiytyä', 'pukeutua'] },
  { id: 'att-borsta',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att borsta',
      forms: { present1sg: 'borstar', past3sg: 'borstade', perfectParticiple: 'borstat' }
    },
    finnish: { main: 'harjata', synonyms: [] },
    forms: { present1sg: 'harjaan', past3sg: 'harjasi', perfectParticiple: 'harjannut' },
    multipleChoice: ['harjoitella', 'harjoittaa', 'kammata'] },
  { id: 'att-kamma',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att kamma',
      forms: { present1sg: 'kammar', past3sg: 'kammade', perfectParticiple: 'kammat' }
    },
    finnish: { main: 'kammata', synonyms: [] },
    forms: { present1sg: 'kampaan', past3sg: 'kampasi', perfectParticiple: 'kammannut' },
    multipleChoice: ['kammota', 'harjata', 'kaventaa'] },
  { id: 'att-satta-sig',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att sätta sig',
      forms: { present1sg: 'sätter mig', past3sg: 'satte sig', perfectParticiple: 'satt mig' }
    },
    finnish: { main: 'istuutua', synonyms: [] },
    forms: { present1sg: 'istuudun', past3sg: 'istuutui', perfectParticiple: 'istuutunut' },
    multipleChoice: ['istua', 'istuttaa', 'asettua'] },
  { id: 'att-somna',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att somna',
      forms: { present1sg: 'somnar', past3sg: 'somnade', perfectParticiple: 'somnat' }
    },
    finnish: { main: 'nukahtaa', synonyms: [] },
    forms: { present1sg: 'nukahdan', past3sg: 'nukahti', perfectParticiple: 'nukahtanut' },
    multipleChoice: ['nukkua', 'nukuttaa', 'naurahtaa'] },
  { id: 'att-vacka',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att väcka',
      forms: { present1sg: 'väcker', past3sg: 'väckte', perfectParticiple: 'väckt' }
    },
    finnish: { main: 'herättää', synonyms: [] },
    forms: { present1sg: 'herätän', past3sg: 'herätti', perfectParticiple: 'herättänyt' },
    multipleChoice: ['herätä', 'heristää', 'herkuttaa'] },
  { id: 'att-dromma',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att drömma',
      forms: { present1sg: 'drömmer', past3sg: 'drömde', perfectParticiple: 'drömt' }
    },
    finnish: { main: 'uneksia', synonyms: [] },
    forms: { present1sg: 'uneksin', past3sg: 'uneksi', perfectParticiple: 'uneksinut' },
    multipleChoice: ['unohtaa', 'uinua', 'nukkua'] },
  { id: 'att-ta-en-tupplur',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att ta en tupplur',
      forms: { present1sg: 'tar en tupplur', past3sg: 'tog en tupplur', perfectParticiple: 'tagit en tupplur' }
    },
    finnish: { main: 'torkahtaa', synonyms: [] },
    forms: { present1sg: 'torkahdan', past3sg: 'torkahti', perfectParticiple: 'torkahtanut' },
    multipleChoice: ['tokaista', 'torjua', 'nukahtaa'] },
  { id: 'att-diska',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att diska',
      forms: { present1sg: 'diskar', past3sg: 'diskade', perfectParticiple: 'diskat' }
    },
    finnish: { main: 'tiskata', synonyms: [] },
    forms: { present1sg: 'tiskaan', past3sg: 'tiskasi', perfectParticiple: 'tiskannut' },
    multipleChoice: ['tihkua', 'tiskautua', 'siivota'] },
  { id: 'att-dammsuga',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att dammsuga',
      forms: { present1sg: 'dammsuger', past3sg: 'dammsög', perfectParticiple: 'dammsugit' }
    },
    finnish: { main: 'imuroida', synonyms: [] },
    forms: { present1sg: 'imuroin', past3sg: 'imuroi', perfectParticiple: 'imuroinut' },
    multipleChoice: ['imeä', 'imettää', 'siivota'] },
  { id: 'att-stryka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att stryka',
      forms: { present1sg: 'stryker', past3sg: 'strök', perfectParticiple: 'strukit' }
    },
    finnish: { main: 'silittää', synonyms: [] },
    forms: { present1sg: 'silitän', past3sg: 'silitti', perfectParticiple: 'silittänyt' },
    multipleChoice: ['siirtää', 'silmäillä', 'siivilöidä'] },
  { id: 'att-laga',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att laga (tillreda)',
      forms: { present1sg: 'lagar', past3sg: 'lagade', perfectParticiple: 'lagat' }
    },
    finnish: { main: 'valmistaa', synonyms: [] },
    forms: { present1sg: 'valmistan', past3sg: 'valmisti', perfectParticiple: 'valmistanut' },
    multipleChoice: ['valmistua', 'valmentaa', 'varmistaa'] },
  { id: 'att-steka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att steka',
      forms: { present1sg: 'steker', past3sg: 'stekte', perfectParticiple: 'stekt' }
    },
    finnish: { main: 'paistaa', synonyms: [] },
    forms: { present1sg: 'paistan', past3sg: 'paistoi', perfectParticiple: 'paistanut' },
    multipleChoice: ['paistua', 'keittää', 'paisua'] },
  { id: 'att-koka-nagot',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att koka (något)',
      forms: { present1sg: 'kokar', past3sg: 'kokade', perfectParticiple: 'kokat' }
    },
    finnish: { main: 'keittää', synonyms: [] },
    forms: { present1sg: 'keitän', past3sg: 'keitti', perfectParticiple: 'keittänyt' },
    multipleChoice: ['kiehua', 'keittiö', 'kehittää'] },
  { id: 'att-smaka',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att smaka',
      forms: { present1sg: 'smakar', past3sg: 'smakade', perfectParticiple: 'smakat' }
    },
    finnish: { main: 'maistaa', synonyms: [] },
    forms: { present1sg: 'maistan', past3sg: 'maistoi', perfectParticiple: 'maistanut' },
    multipleChoice: ['maistua', 'mahtaa', 'haistaa'] },
  { id: 'att-dofta',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att dofta',
      forms: { present1sg: 'doftar', past3sg: 'doftade', perfectParticiple: 'doftat' }
    },
    finnish: { main: 'tuoksua', synonyms: [] },
    forms: { present1sg: 'tuoksun', past3sg: 'tuoksui', perfectParticiple: 'tuoksunut' },
    multipleChoice: ['haista', 'tuoda', 'tuoksahtaa'] },
  { id: 'att-lukta',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att lukta',
      forms: { present1sg: 'luktar', past3sg: 'luktade', perfectParticiple: 'luktat' }
    },
    finnish: { main: 'haista', synonyms: [] },
    forms: { present1sg: 'haisen', past3sg: 'haisi', perfectParticiple: 'haissut' },
    multipleChoice: ['haistaa', 'haihtua', 'haistella'] },
  { id: 'att-halla',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att hälla',
      forms: { present1sg: 'häller', past3sg: 'hällde', perfectParticiple: 'hällt' }
    },
    finnish: { main: 'kaataa', synonyms: [] },
    forms: { present1sg: 'kaadan', past3sg: 'kaatoi', perfectParticiple: 'kaatanut' },
    multipleChoice: ['kaatua', 'kattaa', 'kantaa'] },
  { id: 'att-blanda',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att blanda',
      forms: { present1sg: 'blandar', past3sg: 'blandade', perfectParticiple: 'blandat' }
    },
    finnish: { main: 'sekoittaa', synonyms: [] },
    forms: { present1sg: 'sekoitan', past3sg: 'sekoitti', perfectParticiple: 'sekoittanut' },
    multipleChoice: ['sekoittua', 'sekaantua', 'selittää'] },
  { id: 'att-skala',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att skala',
      forms: { present1sg: 'skalar', past3sg: 'skalade', perfectParticiple: 'skalat' }
    },
    finnish: { main: 'kuoria', synonyms: [] },
    forms: { present1sg: 'kuorin', past3sg: 'kuori', perfectParticiple: 'kuorinut' },
    multipleChoice: ['kuorsata', 'kuoria kerma', 'kuoriutua'] },
  { id: 'att-bita',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att bita',
      forms: { present1sg: 'biter', past3sg: 'bet', perfectParticiple: 'bitit' }
    },
    finnish: { main: 'purra', synonyms: [] },
    forms: { present1sg: 'puren', past3sg: 'puri', perfectParticiple: 'purrut' },
    multipleChoice: ['purkaa', 'pureskella', 'puristaa'] },
  { id: 'att-tugga',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att tugga',
      forms: { present1sg: 'tuggar', past3sg: 'tuggade', perfectParticiple: 'tuggat' }
    },
    finnish: { main: 'pureskella', synonyms: [] },
    forms: { present1sg: 'pureskelen', past3sg: 'pureskeli', perfectParticiple: 'pureskellut' },
    multipleChoice: ['purra', 'purskahtaa', 'puristella'] },
  { id: 'att-svalja',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att svälja',
      forms: { present1sg: 'sväljer', past3sg: 'svalde', perfectParticiple: 'svalt' }
    },
    finnish: { main: 'niellä', synonyms: [] },
    forms: { present1sg: 'nielen', past3sg: 'nieli', perfectParticiple: 'niellyt' },
    multipleChoice: ['niellä väärin', 'niiata', 'pureskella'] },
  { id: 'att-handla',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att handla (shoppa)',
      forms: { present1sg: 'handlar', past3sg: 'handlade', perfectParticiple: 'handlat' }
    },
    finnish: { main: 'käydä ostoksilla', synonyms: [] },
    forms: { present1sg: 'käyn ostoksilla', past3sg: 'kävi ostoksilla', perfectParticiple: 'käynyt ostoksilla' },
    multipleChoice: ['käydä kylässä', 'käydä töissä', 'ostaa'] },
  { id: 'att-ge-rad',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att ge råd',
      forms: { present1sg: 'ger råd', past3sg: 'gav råd', perfectParticiple: 'gett råd' }
    },
    finnish: { main: 'neuvoa', synonyms: [] },
    forms: { present1sg: 'neuvon', past3sg: 'neuvoi', perfectParticiple: 'neuvonut' },
    multipleChoice: ['neuvotella', 'neuloa', 'ohjata'] },
  { id: 'att-upprepa',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att upprepa',
      forms: { present1sg: 'upprepar', past3sg: 'upprepade', perfectParticiple: 'upprepat' }
    },
    finnish: { main: 'toistaa', synonyms: [] },
    forms: { present1sg: 'toistan', past3sg: 'toisti', perfectParticiple: 'toistanut' },
    multipleChoice: ['toistua', 'toivottaa', 'toimittaa'] },
  { id: 'att-oversatta',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att översätta',
      forms: { present1sg: 'översätter', past3sg: 'översatte', perfectParticiple: 'översatt' }
    },
    finnish: { main: 'kääntää', synonyms: [] },
    forms: { present1sg: 'käännän', past3sg: 'käänsi', perfectParticiple: 'kääntänyt' },
    multipleChoice: ['kääntyä', 'käyttää', 'vääntää'] },
  { id: 'att-vanda',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att vända (sig om)',
      forms: { present1sg: 'vänder', past3sg: 'vände', perfectParticiple: 'vänt' }
    },
    finnish: { main: 'kääntyä', synonyms: [] },
    forms: { present1sg: 'käännyn', past3sg: 'kääntyi', perfectParticiple: 'kääntynyt' },
    multipleChoice: ['kääntää', 'kääriytyä', 'vääntyä'] },
  { id: 'att-betyda',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att betyda',
      forms: { present1sg: 'betyder', past3sg: 'betydde', perfectParticiple: 'betytt' }
    },
    finnish: { main: 'tarkoittaa', synonyms: [] },
    forms: { present1sg: 'tarkoitan', past3sg: 'tarkoitti', perfectParticiple: 'tarkoittanut' },
    multipleChoice: ['tarkistaa', 'tarkentaa', 'tarkastaa'] },
  { id: 'att-uttala',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att uttala',
      forms: { present1sg: 'uttalar', past3sg: 'uttalade', perfectParticiple: 'uttalat' }
    },
    finnish: { main: 'ääntää', synonyms: [] },
    forms: { present1sg: 'äännän', past3sg: 'äänsi', perfectParticiple: 'ääntänyt' },
    multipleChoice: ['äänestää', 'äännellä', 'ääneen'] },
  { id: 'att-lasa-hogt',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att läsa högt',
      forms: { present1sg: 'läser högt', past3sg: 'läste högt', perfectParticiple: 'läst högt' }
    },
    finnish: { main: 'lukea ääneen', synonyms: [] },
    forms: { present1sg: 'luen ääneen', past3sg: 'luki ääneen', perfectParticiple: 'lukenut ääneen' },
    multipleChoice: ['lukea hiljaa', 'laulaa ääneen', 'sanoa ääneen'] },
  { id: 'att-diskutera',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att diskutera',
      forms: { present1sg: 'diskuterar', past3sg: 'diskuterade', perfectParticiple: 'diskuterat' }
    },
    finnish: { main: 'keskustella', synonyms: [] },
    forms: { present1sg: 'keskustelen', past3sg: 'keskusteli', perfectParticiple: 'keskustellut' },
    multipleChoice: ['keskeyttää', 'keskittyä', 'jutella'] },
  { id: 'att-smaprata',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att småprata',
      forms: { present1sg: 'småpratar', past3sg: 'småpratade', perfectParticiple: 'småpratat' }
    },
    finnish: { main: 'jutella', synonyms: [] },
    forms: { present1sg: 'juttelen', past3sg: 'jutteli', perfectParticiple: 'jutellut' },
    multipleChoice: ['juttu', 'juhlia', 'juksata'] },
  { id: 'att-pasta',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att påstå',
      forms: { present1sg: 'påstår', past3sg: 'påstod', perfectParticiple: 'påstått' }
    },
    finnish: { main: 'väittää', synonyms: [] },
    forms: { present1sg: 'väitän', past3sg: 'väitti', perfectParticiple: 'väittänyt' },
    multipleChoice: ['väistää', 'välittää', 'väittää vastaan'] },
  { id: 'att-halla-med',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att hålla med',
      forms: { present1sg: 'håller med', past3sg: 'höll med', perfectParticiple: 'hållit med' }
    },
    finnish: { main: 'olla samaa mieltä', synonyms: [] },
    forms: { present1sg: 'olen samaa mieltä', past3sg: 'oli samaa mieltä', perfectParticiple: 'ollut samaa mieltä' },
    multipleChoice: ['olla eri mieltä', 'olla hyvällä tuulella', 'olla samanlainen'] },
  { id: 'att-grala',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att gräla',
      forms: { present1sg: 'grälar', past3sg: 'grälade', perfectParticiple: 'grälat' }
    },
    finnish: { main: 'riidellä', synonyms: [] },
    forms: { present1sg: 'riitelen', past3sg: 'riiteli', perfectParticiple: 'riidellyt' },
    multipleChoice: ['riittää', 'riisua', 'tapella'] },
  { id: 'att-slass',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att slåss',
      forms: { present1sg: 'slåss', past3sg: 'slogs', perfectParticiple: 'slagits' }
    },
    finnish: { main: 'tapella', synonyms: [] },
    forms: { present1sg: 'tappelen', past3sg: 'tappeli', perfectParticiple: 'tapellut' },
    multipleChoice: ['tavata', 'tappaa', 'riidellä'] },
  { id: 'att-be-om-ursakt',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att be om ursäkt',
      forms: { present1sg: 'ber om ursäkt', past3sg: 'bad om ursäkt', perfectParticiple: 'bett om ursäkt' }
    },
    finnish: { main: 'pyytää anteeksi', synonyms: [] },
    forms: { present1sg: 'pyydän anteeksi', past3sg: 'pyysi anteeksi', perfectParticiple: 'pyytänyt anteeksi' },
    multipleChoice: ['antaa anteeksi', 'pyytää apua', 'pyytää lupaa'] },
  { id: 'att-forlata',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att förlåta',
      forms: { present1sg: 'förlåter', past3sg: 'förlät', perfectParticiple: 'förlåtit' }
    },
    finnish: { main: 'antaa anteeksi', synonyms: [] },
    forms: { present1sg: 'annan anteeksi', past3sg: 'antoi anteeksi', perfectParticiple: 'antanut anteeksi' },
    multipleChoice: ['pyytää anteeksi', 'antaa lupa', 'antaa periksi'] },
  { id: 'att-halsa',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att hälsa',
      forms: { present1sg: 'hälsar', past3sg: 'hälsade', perfectParticiple: 'hälsat' }
    },
    finnish: { main: 'tervehtiä', synonyms: [] },
    forms: { present1sg: 'tervehdin', past3sg: 'tervehti', perfectParticiple: 'tervehtinyt' },
    multipleChoice: ['terveys', 'tervehtyä', 'terästää'] },
  { id: 'att-gratulera',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att gratulera',
      forms: { present1sg: 'gratulerar', past3sg: 'gratulerade', perfectParticiple: 'gratulerat' }
    },
    finnish: { main: 'onnitella', synonyms: [] },
    forms: { present1sg: 'onnittelen', past3sg: 'onnitteli', perfectParticiple: 'onnitellut' },
    multipleChoice: ['onnistua', 'onnellistaa', 'kiittää'] },
  { id: 'att-rekommendera',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att rekommendera',
      forms: { present1sg: 'rekommenderar', past3sg: 'rekommenderade', perfectParticiple: 'rekommenderat' }
    },
    finnish: { main: 'suositella', synonyms: [] },
    forms: { present1sg: 'suosittelen', past3sg: 'suositteli', perfectParticiple: 'suositellut' },
    multipleChoice: ['suosia', 'suudella', 'suunnitella'] },
  { id: 'att-erbjuda',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att erbjuda',
      forms: { present1sg: 'erbjuder', past3sg: 'erbjöd', perfectParticiple: 'erbjudit' }
    },
    finnish: { main: 'tarjota', synonyms: [] },
    forms: { present1sg: 'tarjoan', past3sg: 'tarjosi', perfectParticiple: 'tarjonnut' },
    multipleChoice: ['tarjoilla', 'tarjoutua', 'tarvita'] },
  { id: 'att-bestalla',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att beställa',
      forms: { present1sg: 'beställer', past3sg: 'beställde', perfectParticiple: 'beställt' }
    },
    finnish: { main: 'tilata', synonyms: [] },
    forms: { present1sg: 'tilaan', past3sg: 'tilasi', perfectParticiple: 'tilannut' },
    multipleChoice: ['tilittää', 'varata', 'tilastoida'] },
  { id: 'att-boka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att boka',
      forms: { present1sg: 'bokar', past3sg: 'bokade', perfectParticiple: 'bokat' }
    },
    finnish: { main: 'varata', synonyms: [] },
    forms: { present1sg: 'varaan', past3sg: 'varasi', perfectParticiple: 'varannut' },
    multipleChoice: ['varastaa', 'varustaa', 'varoa'] },
  { id: 'att-avboka',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att avboka',
      forms: { present1sg: 'avbokar', past3sg: 'avbokade', perfectParticiple: 'avbokat' }
    },
    finnish: { main: 'peruuttaa', synonyms: [] },
    forms: { present1sg: 'peruutan', past3sg: 'peruutti', perfectParticiple: 'peruuttanut' },
    multipleChoice: ['peruuntua', 'peruskorjata', 'varata'] },
  { id: 'att-ta-emot',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att få (motta)',
      forms: { present1sg: 'mottar', past3sg: 'mottog', perfectParticiple: 'mottagit' }
    },
    finnish: { main: 'vastaanottaa', synonyms: [] },
    forms: { present1sg: 'vastaanotan', past3sg: 'vastaanotti', perfectParticiple: 'vastaanottanut' },
    multipleChoice: ['vastata', 'vastustaa', 'vastailla'] },
  { id: 'att-donera',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att donera',
      forms: { present1sg: 'donerar', past3sg: 'donerade', perfectParticiple: 'donerat' }
    },
    finnish: { main: 'lahjoittaa', synonyms: [] },
    forms: { present1sg: 'lahjoitan', past3sg: 'lahjoitti', perfectParticiple: 'lahjoittanut' },
    multipleChoice: ['lahjoa', 'lahota', 'lohduttaa'] },
  { id: 'att-samla',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att samla',
      forms: { present1sg: 'samlar', past3sg: 'samlade', perfectParticiple: 'samlat' }
    },
    finnish: { main: 'kerätä', synonyms: [] },
    forms: { present1sg: 'kerään', past3sg: 'keräsi', perfectParticiple: 'kerännyt' },
    multipleChoice: ['kerjätä', 'kertoa', 'kerrata'] },
  { id: 'att-dela',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att dela',
      forms: { present1sg: 'delar', past3sg: 'delade', perfectParticiple: 'delat' }
    },
    finnish: { main: 'jakaa', synonyms: [] },
    forms: { present1sg: 'jaan', past3sg: 'jakoi', perfectParticiple: 'jakanut' },
    multipleChoice: ['jaksaa', 'jatkaa', 'jakautua'] },
  { id: 'att-knyta',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att knyta',
      forms: { present1sg: 'knyter', past3sg: 'knöt', perfectParticiple: 'knutit' }
    },
    finnish: { main: 'sitoa', synonyms: [] },
    forms: { present1sg: 'sidon', past3sg: 'sitoi', perfectParticiple: 'sitonut' },
    multipleChoice: ['sitoutua', 'siirtää', 'sietää'] },
  { id: 'att-fasta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att fästa',
      forms: { present1sg: 'fäster', past3sg: 'fäste', perfectParticiple: 'fäst' }
    },
    finnish: { main: 'kiinnittää', synonyms: [] },
    forms: { present1sg: 'kiinnitän', past3sg: 'kiinnitti', perfectParticiple: 'kiinnittänyt' },
    multipleChoice: ['kiinnittyä', 'kiinnostaa', 'kiihdyttää'] },
  { id: 'att-oka',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att öka (något)',
      forms: { present1sg: 'ökar', past3sg: 'ökade', perfectParticiple: 'ökat' }
    },
    finnish: { main: 'lisätä', synonyms: [] },
    forms: { present1sg: 'lisään', past3sg: 'lisäsi', perfectParticiple: 'lisännyt' },
    multipleChoice: ['lisääntyä', 'liittää', 'liioitella'] },
  { id: 'att-minska',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att minska (något)',
      forms: { present1sg: 'minskar', past3sg: 'minskade', perfectParticiple: 'minskat' }
    },
    finnish: { main: 'vähentää', synonyms: [] },
    forms: { present1sg: 'vähennän', past3sg: 'vähensi', perfectParticiple: 'vähentänyt' },
    multipleChoice: ['vähentyä', 'vähätellä', 'vahvistaa'] },
  { id: 'att-vaxa',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att växa',
      forms: { present1sg: 'växer', past3sg: 'växte', perfectParticiple: 'vuxit' }
    },
    finnish: { main: 'kasvaa', synonyms: [] },
    forms: { present1sg: 'kasvan', past3sg: 'kasvoi', perfectParticiple: 'kasvanut' },
    multipleChoice: ['kasvattaa', 'kastaa', 'kasvot'] },
  { id: 'att-forandras',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att förändras',
      forms: { present1sg: 'förändras', past3sg: 'förändrades', perfectParticiple: 'förändrats' }
    },
    finnish: { main: 'muuttua', synonyms: [] },
    forms: { present1sg: 'muutun', past3sg: 'muuttui', perfectParticiple: 'muuttunut' },
    multipleChoice: ['muuttaa', 'muistua', 'muodostua'] },
  { id: 'att-handa',
    category: 'Verb', difficulty: 0.4, impersonal: true, swedish: {
      main: 'att hända',
      forms: { present1sg: 'händer', past3sg: 'hände', perfectParticiple: 'hänt' }
    },
    finnish: { main: 'tapahtua', synonyms: [] },
    forms: { present1sg: 'tapahtuu', past3sg: 'tapahtui', perfectParticiple: 'tapahtunut' },
    multipleChoice: ['tapahtuma', 'tapella', 'tavata'] },
  { id: 'att-finnas',
    category: 'Verb', difficulty: 0.35, swedish: { main: 'det finns' },
    finnish: { main: 'on olemassa', synonyms: [] },
    multipleChoice: ['on olemaan', 'on olemassaan', 'ovat olemaan'] },
  { id: 'att-racka',
    category: 'Verb', difficulty: 0.45, swedish: { main: 'det räcker för mig' },
    finnish: { main: 'minulle riittää', synonyms: [] },
    multipleChoice: ['minä riittää', 'minun riittää', 'minua riittää'] },
  { id: 'att-sakna',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att sakna',
      forms: { present1sg: 'saknar', past3sg: 'saknade', perfectParticiple: 'saknat' }
    },
    finnish: { main: 'kaivata', synonyms: [] },
    forms: { present1sg: 'kaipaan', past3sg: 'kaipasi', perfectParticiple: 'kaivannut' },
    multipleChoice: ['kaivaa', 'kaivella', 'kaikaa'] },
  { id: 'att-fattas',
    category: 'Verb', difficulty: 0.6, swedish: { main: 'det fattas mig' },
    finnish: { main: 'minulta puuttuu', synonyms: [] },
    multipleChoice: ['minulle puuttuu', 'minun puuttuu', 'minä puuttuu'] },
  { id: 'att-passa',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att passa',
      forms: { present1sg: 'passar', past3sg: 'passade', perfectParticiple: 'passat' }
    },
    finnish: { main: 'sopia', synonyms: [] },
    forms: { present1sg: 'sovin', past3sg: 'sopi', perfectParticiple: 'sopinut' },
    multipleChoice: ['sopeutua', 'soittaa', 'sovittaa'] },
  { id: 'att-verka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att verka',
      forms: { present1sg: 'verkar', past3sg: 'verkade', perfectParticiple: 'verkat' }
    },
    finnish: { main: 'vaikuttaa', synonyms: [] },
    forms: { present1sg: 'vaikutan', past3sg: 'vaikutti', perfectParticiple: 'vaikuttanut' },
    multipleChoice: ['vaikeutua', 'vaieta', 'valittaa'] },
  { id: 'att-marka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att märka',
      forms: { present1sg: 'märker', past3sg: 'märkte', perfectParticiple: 'märkt' }
    },
    finnish: { main: 'huomata', synonyms: [] },
    forms: { present1sg: 'huomaan', past3sg: 'huomasi', perfectParticiple: 'huomannut' },
    multipleChoice: ['huomauttaa', 'huomioida', 'huolata'] },
  { id: 'att-kanna-igen',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att känna igen',
      forms: { present1sg: 'känner igen', past3sg: 'kände igen', perfectParticiple: 'känt igen' }
    },
    finnish: { main: 'tunnistaa', synonyms: [] },
    forms: { present1sg: 'tunnistan', past3sg: 'tunnisti', perfectParticiple: 'tunnistanut' },
    multipleChoice: ['tunnustaa', 'tuntea', 'tunnelmoida'] },
  { id: 'att-anta',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att anta',
      forms: { present1sg: 'antar', past3sg: 'antog', perfectParticiple: 'antagit' }
    },
    finnish: { main: 'olettaa', synonyms: [] },
    forms: { present1sg: 'oletan', past3sg: 'oletti', perfectParticiple: 'olettanut' },
    multipleChoice: ['odottaa', 'arvata', 'ohittaa'] },
  { id: 'att-minnas-tillbaka',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att minnas tillbaka',
      forms: { present1sg: 'minns tillbaka', past3sg: 'mindes tillbaka', perfectParticiple: 'mints tillbaka' }
    },
    finnish: { main: 'muistella', synonyms: [] },
    forms: { present1sg: 'muistelen', past3sg: 'muisteli', perfectParticiple: 'muistellut' },
    multipleChoice: ['muistaa', 'muistuttaa', 'muistuttua'] },
  { id: 'att-bestamma-sig',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att bestämma sig',
      forms: { present1sg: 'bestämmer mig', past3sg: 'bestämde sig', perfectParticiple: 'bestämt mig' }
    },
    finnish: { main: 'tehdä päätös', synonyms: [] },
    forms: { present1sg: 'teen päätöksen', past3sg: 'teki päätöksen', perfectParticiple: 'tehnyt päätöksen' },
    multipleChoice: ['tehdä päätelmä', 'päättää päivä', 'tehdä töitä'] },
  { id: 'att-undra',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att undra',
      forms: { present1sg: 'undrar', past3sg: 'undrade', perfectParticiple: 'undrat' }
    },
    finnish: { main: 'ihmetellä', synonyms: [] },
    forms: { present1sg: 'ihmettelen', past3sg: 'ihmetteli', perfectParticiple: 'ihmetellyt' },
    multipleChoice: ['ihailla', 'ihastella', 'ihastua'] },
  { id: 'att-njuta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att njuta (av)',
      forms: { present1sg: 'njuter av', past3sg: 'njöt av', perfectParticiple: 'njutit av' }
    },
    finnish: { main: 'nauttia', synonyms: [] },
    forms: { present1sg: 'nautin', past3sg: 'nautti', perfectParticiple: 'nauttinut' },
    multipleChoice: ['nauraa', 'nukkua', 'nousta'] },
  { id: 'att-ha-roligt',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att ha roligt',
      forms: { present1sg: 'har roligt', past3sg: 'hade roligt', perfectParticiple: 'haft roligt' }
    },
    finnish: { main: 'pitää hauskaa', synonyms: [] },
    forms: { present1sg: 'pidän hauskaa', past3sg: 'piti hauskaa', perfectParticiple: 'pitänyt hauskaa' },
    multipleChoice: ['pitää huolta', 'pitää kiinni', 'pitää hauskana'] },
  { id: 'att-trivas',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att trivas',
      forms: { present1sg: 'trivs', past3sg: 'trivdes', perfectParticiple: 'trivts' }
    },
    finnish: { main: 'viihtyä', synonyms: [] },
    forms: { present1sg: 'viihdyn', past3sg: 'viihtyi', perfectParticiple: 'viihtynyt' },
    multipleChoice: ['viihdyttää', 'viipyä', 'viiletä'] },
  { id: 'att-sorja',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att sörja',
      forms: { present1sg: 'sörjer', past3sg: 'sörjde', perfectParticiple: 'sörjt' }
    },
    finnish: { main: 'surra', synonyms: [] },
    forms: { present1sg: 'suren', past3sg: 'suri', perfectParticiple: 'surrut' },
    multipleChoice: ['surista', 'surmata', 'purra'] },
  { id: 'att-bli-arg',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att bli arg',
      forms: { present1sg: 'blir arg', past3sg: 'blev arg', perfectParticiple: 'blivit arg' }
    },
    finnish: { main: 'suuttua', synonyms: [] },
    forms: { present1sg: 'suutun', past3sg: 'suuttui', perfectParticiple: 'suuttunut' },
    multipleChoice: ['suudella', 'suuntautua', 'suututtaa'] },
  { id: 'att-bli-radd',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att bli rädd',
      forms: { present1sg: 'blir rädd', past3sg: 'blev rädd', perfectParticiple: 'blivit rädd' }
    },
    finnish: { main: 'pelästyä', synonyms: [] },
    forms: { present1sg: 'pelästyn', past3sg: 'pelästyi', perfectParticiple: 'pelästynyt' },
    multipleChoice: ['pelätä', 'pelastaa', 'pelästyttää'] },
  { id: 'att-bli-forvanad',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att bli förvånad',
      forms: { present1sg: 'blir förvånad', past3sg: 'blev förvånad', perfectParticiple: 'blivit förvånad' }
    },
    finnish: { main: 'yllättyä', synonyms: [] },
    forms: { present1sg: 'yllätyn', past3sg: 'yllättyi', perfectParticiple: 'yllättynyt' },
    multipleChoice: ['yllättää', 'ylittää', 'ylistyä'] },
  { id: 'att-trottna',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att tröttna',
      forms: { present1sg: 'tröttnar', past3sg: 'tröttnade', perfectParticiple: 'tröttnat' }
    },
    finnish: { main: 'kyllästyä', synonyms: [] },
    forms: { present1sg: 'kyllästyn', past3sg: 'kyllästyi', perfectParticiple: 'kyllästynyt' },
    multipleChoice: ['kyllästää', 'kylpeä', 'kylmetä'] },
  { id: 'att-bli-sjuk',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att bli sjuk',
      forms: { present1sg: 'blir sjuk', past3sg: 'blev sjuk', perfectParticiple: 'blivit sjuk' }
    },
    finnish: { main: 'sairastua', synonyms: [] },
    forms: { present1sg: 'sairastun', past3sg: 'sairastui', perfectParticiple: 'sairastunut' },
    multipleChoice: ['sairastaa', 'sairaala', 'saarnata'] },
  { id: 'att-bli-frisk',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att bli frisk',
      forms: { present1sg: 'blir frisk', past3sg: 'blev frisk', perfectParticiple: 'blivit frisk' }
    },
    finnish: { main: 'parantua', synonyms: [] },
    forms: { present1sg: 'parannun', past3sg: 'parantui', perfectParticiple: 'parantunut' },
    multipleChoice: ['parantaa', 'paistaa', 'parahtaa'] },
  { id: 'att-skada',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att skada',
      forms: { present1sg: 'skadar', past3sg: 'skadade', perfectParticiple: 'skadat' }
    },
    finnish: { main: 'vahingoittaa', synonyms: [] },
    forms: { present1sg: 'vahingoitan', past3sg: 'vahingoitti', perfectParticiple: 'vahingoittanut' },
    multipleChoice: ['vahingoittua', 'vahvistaa', 'vaihtaa'] },
  { id: 'att-gora-ont',
    category: 'Verb', difficulty: 0.5, swedish: { main: 'det gör ont i mig' },
    finnish: { main: 'minuun sattuu', synonyms: [] },
    multipleChoice: ['minä sattuu', 'minulle sattuu', 'minun sattuu'] },
  { id: 'att-hosta',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att hosta',
      forms: { present1sg: 'hostar', past3sg: 'hostade', perfectParticiple: 'hostat' }
    },
    finnish: { main: 'yskiä', synonyms: [] },
    forms: { present1sg: 'yskin', past3sg: 'yski', perfectParticiple: 'yskinyt' },
    multipleChoice: ['yskä', 'aivastaa', 'yksinäistyä'] },
  { id: 'att-nysa',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att nysa',
      forms: { present1sg: 'nyser', past3sg: 'nös', perfectParticiple: 'nyst' }
    },
    finnish: { main: 'aivastaa', synonyms: [] },
    forms: { present1sg: 'aivastan', past3sg: 'aivasti', perfectParticiple: 'aivastanut' },
    multipleChoice: ['aivastus', 'aidata', 'aikaistaa'] },
  { id: 'att-svettas',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att svettas',
      forms: { present1sg: 'svettas', past3sg: 'svettades', perfectParticiple: 'svettats' }
    },
    finnish: { main: 'hikoilla', synonyms: [] },
    forms: { present1sg: 'hikoilen', past3sg: 'hikoili', perfectParticiple: 'hikoillut' },
    multipleChoice: ['hiihtää', 'hikottaa', 'hiekoittaa'] },
  { id: 'att-frysa',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att frysa (känna kyla)',
      forms: { present1sg: 'fryser', past3sg: 'frös', perfectParticiple: 'frusit' }
    },
    finnish: { main: 'palella', synonyms: [] },
    forms: { present1sg: 'palelen', past3sg: 'paleli', perfectParticiple: 'palellut' },
    multipleChoice: ['palata', 'paleltua', 'palella kuoliaaksi'] },
  { id: 'att-fodas',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att födas',
      forms: { present1sg: 'föds', past3sg: 'föddes', perfectParticiple: 'fötts' }
    },
    finnish: { main: 'syntyä', synonyms: [] },
    forms: { present1sg: 'synnyn', past3sg: 'syntyi', perfectParticiple: 'syntynyt' },
    multipleChoice: ['synnyttää', 'syttyä', 'syventyä'] },
  { id: 'att-gifta-sig',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att gifta sig',
      forms: { present1sg: 'gifter mig', past3sg: 'gifte sig', perfectParticiple: 'gift mig' }
    },
    finnish: { main: 'mennä naimisiin', synonyms: [] },
    forms: { present1sg: 'menen naimisiin', past3sg: 'meni naimisiin', perfectParticiple: 'mennyt naimisiin' },
    multipleChoice: ['mennä nukkumaan', 'mennä kihloihin', 'mennä naapuriin'] },
  { id: 'att-skiljas',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att skiljas',
      forms: { present1sg: 'skiljs', past3sg: 'skildes', perfectParticiple: 'skilts' }
    },
    finnish: { main: 'erota', synonyms: [] },
    forms: { present1sg: 'eroan', past3sg: 'erosi', perfectParticiple: 'eronnut' },
    multipleChoice: ['erottaa', 'erottua', 'erehtyä'] },
  { id: 'att-skota',
    category: 'Verb', difficulty: 0.65, swedish: {
      main: 'att sköta',
      forms: { present1sg: 'sköter', past3sg: 'skötte', perfectParticiple: 'skött' }
    },
    finnish: { main: 'hoitaa', synonyms: [] },
    forms: { present1sg: 'hoidan', past3sg: 'hoiti', perfectParticiple: 'hoitanut' },
    multipleChoice: ['hoitua', 'houkutella', 'soittaa'] },
  { id: 'att-skydda',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att skydda',
      forms: { present1sg: 'skyddar', past3sg: 'skyddade', perfectParticiple: 'skyddat' }
    },
    finnish: { main: 'suojella', synonyms: [] },
    forms: { present1sg: 'suojelen', past3sg: 'suojeli', perfectParticiple: 'suojellut' },
    multipleChoice: ['suojautua', 'suodattaa', 'suosia'] },
  { id: 'att-radda',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att rädda',
      forms: { present1sg: 'räddar', past3sg: 'räddade', perfectParticiple: 'räddat' }
    },
    finnish: { main: 'pelastaa', synonyms: [] },
    forms: { present1sg: 'pelastan', past3sg: 'pelasti', perfectParticiple: 'pelastanut' },
    multipleChoice: ['pelastua', 'pelästyä', 'pelätä'] },
  { id: 'att-leka',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att leka',
      forms: { present1sg: 'leker', past3sg: 'lekte', perfectParticiple: 'lekt' }
    },
    finnish: { main: 'leikkiä', synonyms: [] },
    forms: { present1sg: 'leikin', past3sg: 'leikki', perfectParticiple: 'leikkinyt' },
    multipleChoice: ['leikata', 'pelata', 'leiriytyä'] },
  { id: 'att-spela-spel',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att spela (spel)',
      forms: { present1sg: 'spelar', past3sg: 'spelade', perfectParticiple: 'spelat' }
    },
    finnish: { main: 'pelata', synonyms: [] },
    forms: { present1sg: 'pelaan', past3sg: 'pelasi', perfectParticiple: 'pelannut' },
    multipleChoice: ['pelätä', 'leikkiä', 'pelastaa'] },
  { id: 'att-aka-skidor',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att åka skidor',
      forms: { present1sg: 'åker skidor', past3sg: 'åkte skidor', perfectParticiple: 'åkt skidor' }
    },
    finnish: { main: 'hiihtää', synonyms: [] },
    forms: { present1sg: 'hiihdän', past3sg: 'hiihti', perfectParticiple: 'hiihtänyt' },
    multipleChoice: ['hiipiä', 'hihittää', 'luistella'] },
  { id: 'att-aka-skridskor',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att åka skridskor',
      forms: { present1sg: 'åker skridskor', past3sg: 'åkte skridskor', perfectParticiple: 'åkt skridskor' }
    },
    finnish: { main: 'luistella', synonyms: [] },
    forms: { present1sg: 'luistelen', past3sg: 'luisteli', perfectParticiple: 'luistellut' },
    multipleChoice: ['luistaa', 'hiihtää', 'liukua'] },
  { id: 'att-ro',
    category: 'Verb', difficulty: 0.3, swedish: {
      main: 'att ro',
      forms: { present1sg: 'ror', past3sg: 'rodde', perfectParticiple: 'rott' }
    },
    finnish: { main: 'soutaa', synonyms: [] },
    forms: { present1sg: 'soudan', past3sg: 'souti', perfectParticiple: 'soutanut' },
    multipleChoice: ['soittaa', 'meloa', 'sotkea'] },
  { id: 'att-campa',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att campa',
      forms: { present1sg: 'campar', past3sg: 'campade', perfectParticiple: 'campat' }
    },
    finnish: { main: 'retkeillä', synonyms: [] },
    forms: { present1sg: 'retkeilen', past3sg: 'retkeili', perfectParticiple: 'retkeillyt' },
    multipleChoice: ['retkottaa', 'rentoutua', 'matkailla'] },
  { id: 'att-klia',
    category: 'Verb', difficulty: 0.6, swedish: { main: 'det kliar på mig' },
    finnish: { main: 'minua kutittaa', synonyms: [] },
    multipleChoice: ['minä kutittaa', 'minun kutittaa', 'minulle kutittaa'] },
  { id: 'att-fotografera',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att fotografera',
      forms: { present1sg: 'fotograferar', past3sg: 'fotograferade', perfectParticiple: 'fotograferat' }
    },
    finnish: { main: 'valokuvata', synonyms: [] },
    forms: { present1sg: 'valokuvaan', past3sg: 'valokuvasi', perfectParticiple: 'valokuvannut' },
    multipleChoice: ['valokuva', 'kuvailla', 'valaista'] },
  { id: 'att-ladda',
    category: 'Verb', difficulty: 0.6, swedish: {
      main: 'att ladda',
      forms: { present1sg: 'laddar', past3sg: 'laddade', perfectParticiple: 'laddat' }
    },
    finnish: { main: 'ladata', synonyms: [] },
    forms: { present1sg: 'lataan', past3sg: 'latasi', perfectParticiple: 'ladannut' },
    multipleChoice: ['latistaa', 'lastata', 'laatia'] },
  { id: 'att-starta',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att starta',
      forms: { present1sg: 'startar', past3sg: 'startade', perfectParticiple: 'startat' }
    },
    finnish: { main: 'käynnistää', synonyms: [] },
    forms: { present1sg: 'käynnistän', past3sg: 'käynnisti', perfectParticiple: 'käynnistänyt' },
    multipleChoice: ['käynnistyä', 'käännyttää', 'kiinnittää'] },
  { id: 'att-stanga-av',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att stänga av',
      forms: { present1sg: 'stänger av', past3sg: 'stängde av', perfectParticiple: 'stängt av' }
    },
    finnish: { main: 'sammuttaa', synonyms: [] },
    forms: { present1sg: 'sammutan', past3sg: 'sammutti', perfectParticiple: 'sammuttanut' },
    multipleChoice: ['sammua', 'sytyttää', 'sammaltaa'] },
  { id: 'att-brinna',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att brinna',
      forms: { present1sg: 'brinner', past3sg: 'brann', perfectParticiple: 'brunnit' }
    },
    finnish: { main: 'palaa', synonyms: [] },
    forms: { present1sg: 'palan', past3sg: 'paloi', perfectParticiple: 'palanut' },
    multipleChoice: ['palata', 'polttaa', 'palella'] },
  { id: 'att-smalta',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att smälta',
      forms: { present1sg: 'smälter', past3sg: 'smälte', perfectParticiple: 'smält' }
    },
    finnish: { main: 'sulaa', synonyms: [] },
    forms: { present1sg: 'sulan', past3sg: 'suli', perfectParticiple: 'sulanut' },
    multipleChoice: ['sulattaa', 'sulkea', 'sulautua'] },
  { id: 'att-frysa-till-is',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att frysa till is',
      forms: { present1sg: 'fryser till is', past3sg: 'frös till is', perfectParticiple: 'frusit till is' }
    },
    finnish: { main: 'jäätyä', synonyms: [] },
    forms: { present1sg: 'jäädyn', past3sg: 'jäätyi', perfectParticiple: 'jäätynyt' },
    multipleChoice: ['jäädyttää', 'jäädä', 'jäykistyä'] },
  { id: 'att-torka',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att torka (bli torr)',
      forms: { present1sg: 'torkar', past3sg: 'torkade', perfectParticiple: 'torkat' }
    },
    finnish: { main: 'kuivua', synonyms: [] },
    forms: { present1sg: 'kuivun', past3sg: 'kuivui', perfectParticiple: 'kuivunut' },
    multipleChoice: ['kuivata', 'kuihtua', 'kuitata'] },
  { id: 'att-trycka',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att trycka',
      forms: { present1sg: 'trycker', past3sg: 'tryckte', perfectParticiple: 'tryckt' }
    },
    finnish: { main: 'painaa', synonyms: [] },
    forms: { present1sg: 'painan', past3sg: 'painoi', perfectParticiple: 'painanut' },
    multipleChoice: ['painua', 'paistaa', 'painottua'] },
  { id: 'att-sla',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att slå',
      forms: { present1sg: 'slår', past3sg: 'slog', perfectParticiple: 'slagit' }
    },
    finnish: { main: 'lyödä', synonyms: [] },
    forms: { present1sg: 'lyön', past3sg: 'löi', perfectParticiple: 'lyönyt' },
    multipleChoice: ['löytää', 'lyhentää', 'syödä'] },
  { id: 'att-rora-vid',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att röra vid',
      forms: { present1sg: 'rör vid', past3sg: 'rörde vid', perfectParticiple: 'rört vid' }
    },
    finnish: { main: 'koskea', synonyms: [] },
    forms: { present1sg: 'kosken', past3sg: 'koski', perfectParticiple: 'koskenut' },
    multipleChoice: ['koskettaa', 'koska', 'kosia'] },
  { id: 'att-gripa',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att gripa tag i',
      forms: { present1sg: 'griper tag i', past3sg: 'grep tag i', perfectParticiple: 'gripit tag i' }
    },
    finnish: { main: 'tarttua', synonyms: [] },
    forms: { present1sg: 'tartun', past3sg: 'tarttui', perfectParticiple: 'tarttunut' },
    multipleChoice: ['tartuttaa', 'tarkoittaa', 'tarvita'] },
  { id: 'att-stangas',
    category: 'Verb', difficulty: 0.7, swedish: {
      main: 'att stängas',
      forms: { present1sg: 'stängs', past3sg: 'stängdes', perfectParticiple: 'stängts' }
    },
    finnish: { main: 'sulkeutua', synonyms: [] },
    forms: { present1sg: 'sulkeudun', past3sg: 'sulkeutui', perfectParticiple: 'sulkeutunut' },
    multipleChoice: ['sulkea', 'sulautua', 'sukeutua'] },
  { id: 'att-oppnas',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att öppnas',
      forms: { present1sg: 'öppnas', past3sg: 'öppnades', perfectParticiple: 'öppnats' }
    },
    finnish: { main: 'avautua', synonyms: [] },
    forms: { present1sg: 'avaudun', past3sg: 'avautui', perfectParticiple: 'avautunut' },
    multipleChoice: ['avata', 'auttaa', 'avartua'] },
  { id: 'att-ga-vilse',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att gå vilse',
      forms: { present1sg: 'går vilse', past3sg: 'gick vilse', perfectParticiple: 'gått vilse' }
    },
    finnish: { main: 'eksyä', synonyms: [] },
    forms: { present1sg: 'eksyn', past3sg: 'eksyi', perfectParticiple: 'eksynyt' },
    multipleChoice: ['eksyttää', 'etsiä', 'erehtyä'] },
  { id: 'att-bry-sig',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att bry sig',
      forms: { present1sg: 'bryr mig', past3sg: 'brydde sig', perfectParticiple: 'brytt mig' }
    },
    finnish: { main: 'välittää', synonyms: [] },
    forms: { present1sg: 'välitän', past3sg: 'välitti', perfectParticiple: 'välittänyt' },
    multipleChoice: ['välttää', 'väittää', 'välähtää'] },
  { id: 'att-undvika',
    category: 'Verb', difficulty: 0.5, swedish: {
      main: 'att undvika',
      forms: { present1sg: 'undviker', past3sg: 'undvek', perfectParticiple: 'undvikit' }
    },
    finnish: { main: 'välttää', synonyms: [] },
    forms: { present1sg: 'vältän', past3sg: 'vältti', perfectParticiple: 'välttänyt' },
    multipleChoice: ['välittää', 'välttämätön', 'väittää'] },
  { id: 'att-tillata',
    category: 'Verb', difficulty: 0.45, swedish: {
      main: 'att tillåta',
      forms: { present1sg: 'tillåter', past3sg: 'tillät', perfectParticiple: 'tillåtit' }
    },
    finnish: { main: 'sallia', synonyms: [] },
    forms: { present1sg: 'sallin', past3sg: 'salli', perfectParticiple: 'sallinut' },
    multipleChoice: ['salata', 'kieltää', 'sallittu'] },
  { id: 'att-forbjuda',
    category: 'Verb', difficulty: 0.55, swedish: {
      main: 'att förbjuda',
      forms: { present1sg: 'förbjuder', past3sg: 'förbjöd', perfectParticiple: 'förbjudit' }
    },
    finnish: { main: 'kieltää', synonyms: [] },
    forms: { present1sg: 'kiellän', past3sg: 'kielsi', perfectParticiple: 'kieltänyt' },
    multipleChoice: ['kieltäytyä', 'kiertää', 'kiittää'] },
  { id: 'att-borja-intransitiv',
    category: 'Verb', difficulty: 0.25, swedish: {
      main: 'att börja (av sig själv)',
      forms: { present1sg: 'börjar', past3sg: 'började', perfectParticiple: 'börjat' }
    },
    finnish: { main: 'alkaa', synonyms: [] },
    forms: { present1sg: 'alan', past3sg: 'alkoi', perfectParticiple: 'alkanut' },
    multipleChoice: ['aloittaa', 'alittaa', 'alentaa'] },
  // Tillagda grundord
  { id: 'att-ha',
    category: 'Verb', difficulty: 0.15, swedish: { main: 'jag har' },
    finnish: { main: 'minulla on', synonyms: [] },
    multipleChoice: ['minä olen', 'minulle on', 'minun on'] },
  { id: 'att-kunna-mojlighet',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att kunna (ha möjlighet)',
      forms: { present1sg: 'kan', past3sg: 'kunde', perfectParticiple: 'kunnat' }
    },
    finnish: { main: 'voida', synonyms: [] },
    forms: { present1sg: 'voin', past3sg: 'voi', perfectParticiple: 'voinut' },
    multipleChoice: ['viedä', 'voittaa', 'osata'] },
  { id: 'att-hinna',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att hinna',
      forms: { present1sg: 'hinner', past3sg: 'hann', perfectParticiple: 'hunnit' }
    },
    finnish: { main: 'ehtiä', synonyms: [] },
    forms: { present1sg: 'ehdin', past3sg: 'ehti', perfectParticiple: 'ehtinyt' },
    multipleChoice: ['etsiä', 'ehdottaa', 'estää'] },
  { id: 'att-vaga',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att våga',
      forms: { present1sg: 'vågar', past3sg: 'vågade', perfectParticiple: 'vågat' }
    },
    finnish: { main: 'uskaltaa', synonyms: [] },
    forms: { present1sg: 'uskallan', past3sg: 'uskalsi', perfectParticiple: 'uskaltanut' },
    multipleChoice: ['uskoa', 'uskotella', 'jaksaa'] },
  { id: 'att-kosta',
    category: 'Verb', difficulty: 0.2, swedish: {
      main: 'att kosta',
      forms: { present1sg: 'kostar', past3sg: 'kostade', perfectParticiple: 'kostat' }
    },
    finnish: { main: 'maksaa', synonyms: [] },
    forms: { present1sg: 'maksan', past3sg: 'maksoi', perfectParticiple: 'maksanut' },
    multipleChoice: ['mahtua', 'ostaa', 'maistaa'], impersonal: true },
  { id: 'att-lata',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att låta (ge ett visst intryck)',
      forms: { present1sg: 'låter', past3sg: 'lät', perfectParticiple: 'låtit' }
    },
    finnish: { main: 'kuulostaa', synonyms: [] },
    forms: { present1sg: 'kuulostan', past3sg: 'kuulosti', perfectParticiple: 'kuulostanut' },
    multipleChoice: ['kuulustella', 'kuulua', 'kuunnella'] },
  { id: 'att-synas',
    category: 'Verb', difficulty: 0.35, swedish: {
      main: 'att synas',
      forms: { present1sg: 'syns', past3sg: 'syntes', perfectParticiple: 'synts' }
    },
    finnish: { main: 'näkyä', synonyms: [] },
    forms: { present1sg: 'näyn', past3sg: 'näkyi', perfectParticiple: 'näkynyt' },
    multipleChoice: ['nähdä', 'näyttää', 'näytellä'] },
  { id: 'att-ga-pa',
    category: 'Verb', difficulty: 0.4, swedish: {
      main: 'att gå på (t.ex. gym, kurs)',
      forms: { present1sg: 'går på', past3sg: 'gick på', perfectParticiple: 'gått på' }
    },
    finnish: { main: 'käydä', synonyms: [] },
    forms: { present1sg: 'käyn', past3sg: 'kävi', perfectParticiple: 'käynyt' },
    multipleChoice: ['kävellä', 'käyttää', 'käydä läpi'] }
];
