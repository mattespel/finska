export const vocabulary = [
  // Använd svenskt slug-ID "att-vara"
  // Använd infinitiv på svenska i grundformen ("att...")
  // Lägg till ett ord om betydelsen blir tvetydig på svenska (t.ex. "att sänka" -> "att sänka priset")
  // Lägg till eventuella vanliga synonymer på finska
  // Varje ord ska ha 5 multiple choice (varav appen väljer 2), som ska vara liknande ordet antingen i semantik eller stavning
  // impersonal: true på verb som "att regna" så böjs det till "det regnar" istället för "han regnar"
  // Grundverb
  { id: 'att-vara',
    category: 'Verb', swedish: {
      main: 'att vara',
      forms: { present1sg: 'är', past3sg: 'var', perfectParticiple: 'varit' }
    },
    finnish: { main: 'olla', synonyms: [] },
    forms: { present1sg: 'olen', past3sg: 'oli', perfectParticiple: 'ollut' },
    multipleChoice: ['ottaa', 'olettaa', 'elää', 'odottaa', 'pysyä'] },
  { id: 'att-aga',
    category: 'Verb', swedish: {
      main: 'att äga',
      forms: { present1sg: 'äger', past3sg: 'ägde', perfectParticiple: 'ägt' }
    },
    finnish: { main: 'omistaa', synonyms: [] },
    forms: {
      present1sg: ['omistan'],
      past3sg: ['omisti'],
      perfectParticiple: ['omistanut']
    },
    multipleChoice: ['onnistua', 'ostaa', 'omaksua', 'lainata', 'saada'] },
  { id: 'att-gora',
    category: 'Verb', swedish: {
      main: 'att göra',
      forms: { present1sg: 'gör', past3sg: 'gjorde', perfectParticiple: 'gjort' }
    },
    finnish: { main: 'tehdä', synonyms: [] },
    forms: {
      present1sg: 'teen',
      past3sg: 'teki',
      perfectParticiple: 'tehnyt'
    },
    multipleChoice: ['nähdä', 'tietää', 'käydä', 'tuoda', 'yrittää'] },
  { id: 'att-fa',
    category: 'Verb', swedish: {
      main: 'att få',
      forms: { present1sg: 'får', past3sg: 'fick', perfectParticiple: 'fått' }
    },
    finnish: { main: 'saada', synonyms: [] },
    forms: {
      present1sg: 'saan',
      past3sg: 'sai',
      perfectParticiple: 'saanut'
    },
    multipleChoice: ['saattaa', 'saapua', 'antaa', 'soittaa', 'sataa'] },
  { id: 'att-bli-klar',
    category: 'Verb', swedish: {
      main: 'att bli klar',
      forms: { present1sg: 'blir klar', past3sg: 'blev klar', perfectParticiple: 'blivit klar' }
    },
    finnish: { main: 'valmistua', synonyms: ['tulla valmiiksi'] },
    forms: {
      present1sg: ['valmistun', 'tulen valmiiksi'],
      past3sg: ['valmistui', 'tuli valmiiksi'],
      perfectParticiple: ['valmistunut', 'tullut valmiiksi']
    },
    multipleChoice: ['aloittaa', 'unohtaa', 'myöhästyä', 'tuntua', 'jäähdyttää'] },
  { id: 'att-ma',
    category: 'Verb', swedish: {
      main: 'att må',
      forms: { present1sg: 'mår', past3sg: 'mådde', perfectParticiple: 'mått' }
    },
    finnish: { main: 'voida', synonyms: [] },
    forms: {
      present1sg: 'voin',
      past3sg: 'voi',
      perfectParticiple: 'voinut'
    },
    multipleChoice: ['voittaa', 'voidella', 'vaatia', 'täytyä', 'yrittää'] },
  { id: 'att-vilja',
    category: 'Verb', swedish: {
      main: 'att vilja',
      forms: { present1sg: 'vill', past3sg: 'ville', perfectParticiple: 'velat' }
    },
    finnish: { main: 'haluta', synonyms: ['tahtoa'] },
    forms: {
      present1sg: ['haluan', 'tahdon'],
      past3sg: ['halusi', 'tahtoi'],
      perfectParticiple: ['halunnut', 'tahtonut']
    },
    multipleChoice: ['halata', 'hakata', 'toivoa', 'tarvita', 'harkita'] },
  // Rörelse
  { id: 'att-promenera',
    category: 'Verb', swedish: {
      main: 'att promenera',
      forms: { present1sg: 'promenerar', past3sg: 'promenerade', perfectParticiple: 'promenerat' }
    },
    finnish: { main: 'kävellä', synonyms: [] },
    forms: {
      present1sg: ['kävelen'],
      past3sg: ['käveli'],
      perfectParticiple: ['kävellyt']
    },
    multipleChoice: ['juosta', 'kääntää', 'kävästä', 'seistä', 'ryömiä'] },
  { id: 'att-komma',
    category: 'Verb', swedish: {
      main: 'att komma',
      forms: { present1sg: 'kommer', past3sg: 'kom', perfectParticiple: 'kommit' }
    },
    finnish: { main: 'tulla', synonyms: ['saapua'] },
    forms: {
      present1sg: ['tulen', 'saavun'],
      past3sg: ['tuli', 'saapui'],
      perfectParticiple: ['tullut', 'saapunut']
    },
    multipleChoice: ['tuoda', 'tuulla', 'mennä', 'palata', 'lähteä'] },
  { id: 'att-springa',
    category: 'Verb', swedish: {
      main: 'att springa',
      forms: { present1sg: 'springer', past3sg: 'sprang', perfectParticiple: 'sprungit' }
    },
    finnish: { main: 'juosta', synonyms: [] },
    forms: {
      present1sg: 'juoksen',
      past3sg: 'juoksi',
      perfectParticiple: 'juossut'
    },
    multipleChoice: ['juoda', 'juontaa', 'hypätä', 'kävellä', 'juhlia'] },
  // Tanke och sinnen
  { id: 'att-se',
    category: 'Verb', swedish: {
      main: 'att se',
      forms: { present1sg: 'ser', past3sg: 'såg', perfectParticiple: 'sett' }
    },
    finnish: { main: 'nähdä', synonyms: [] },
    forms: {
      present1sg: 'näen',
      past3sg: 'näki',
      perfectParticiple: 'nähnyt'
    },
    multipleChoice: ['näyttää', 'nauttia', 'kuulla', 'tehdä', 'huomata'] },
  { id: 'att-hora',
    category: 'Verb', swedish: {
      main: 'att höra',
      forms: { present1sg: 'hör', past3sg: 'hörde', perfectParticiple: 'hört' }
    },
    finnish: { main: 'kuulla', synonyms: [] },
    forms: {
      present1sg: 'kuulen',
      past3sg: 'kuuli',
      perfectParticiple: 'kuullut'
    },
    multipleChoice: ['kuunnella', 'kuulua', 'kuolla', 'kuluttaa', 'huutaa'] },
  { id: 'att-veta',
    category: 'Verb', swedish: {
      main: 'att veta',
      forms: { present1sg: 'vet', past3sg: 'visste', perfectParticiple: 'vetat' }
    },
    finnish: { main: 'tietää', synonyms: [] },
    forms: {
      present1sg: 'tiedän',
      past3sg: 'tiesi',
      perfectParticiple: 'tiennyt'
    },
    multipleChoice: ['tuntea', 'taitaa', 'kysyä', 'tiedustella', 'unohtaa'] },
  { id: 'att-tanka',
    category: 'Verb', swedish: {
      main: 'att tänka',
      forms: { present1sg: 'tänker', past3sg: 'tänkte', perfectParticiple: 'tänkt' }
    },
    finnish: { main: 'ajatella', synonyms: ['miettiä', 'pohtia'] },
    forms: {
      present1sg: ['ajattelen', 'mietin', 'pohdin'],
      past3sg: ['ajatteli', 'mietti', 'pohti'],
      perfectParticiple: ['ajatellut', 'miettinyt', 'pohtinut']
    },
    multipleChoice: ['aloittaa', 'ajaa', 'aavistaa', 'uneksia', 'uskoa'] },
  // Kommunikation
  { id: 'att-saga',
    category: 'Verb', swedish: {
      main: 'att säga',
      forms: { present1sg: 'säger', past3sg: 'sa', perfectParticiple: 'sagt' }
    },
    finnish: { main: 'sanoa', synonyms: [] },
    forms: {
      present1sg: 'sanon',
      past3sg: 'sanoi',
      perfectParticiple: 'sanonut'
    },
    multipleChoice: ['sanella', 'soittaa', 'kysyä', 'kuulla', 'sataa'] },
  { id: 'att-tala',
    category: 'Verb', swedish: {
      main: 'att tala',
      forms: { present1sg: 'talar', past3sg: 'talade', perfectParticiple: 'talat' }
    },
    finnish: { main: 'puhua', synonyms: [] },
    forms: {
      present1sg: 'puhun',
      past3sg: 'puhui',
      perfectParticiple: 'puhunut'
    },
    multipleChoice: ['puhaltaa', 'puhdistaa', 'kertoa', 'kuiskata', 'huutaa'] },
  { id: 'att-fraga',
    category: 'Verb', swedish: {
      main: 'att fråga',
      forms: { present1sg: 'frågar', past3sg: 'frågade', perfectParticiple: 'frågat' }
    },
    finnish: { main: 'kysyä', synonyms: [] },
    forms: {
      present1sg: 'kysyn',
      past3sg: 'kysyi',
      perfectParticiple: 'kysynyt'
    },
    multipleChoice: ['vastata', 'pyytää', 'kylpeä', 'kyetä', 'kertoa'] },
  { id: 'att-lasa',
    category: 'Verb', swedish: {
      main: 'att läsa',
      forms: { present1sg: 'läser', past3sg: 'läste', perfectParticiple: 'läst' }
    },
    finnish: { main: 'lukea', synonyms: [] },
    forms: {
      present1sg: 'luen',
      past3sg: 'luki',
      perfectParticiple: 'lukenut'
    },
    multipleChoice: ['lukita', 'kirjoittaa', 'laskea', 'lukeutua', 'puhua'] },
  { id: 'att-skriva',
    category: 'Verb', swedish: {
      main: 'att skriva',
      forms: { present1sg: 'skriver', past3sg: 'skrev', perfectParticiple: 'skrivit' }
    },
    finnish: { main: 'kirjoittaa', synonyms: [] },
    forms: {
      present1sg: 'kirjoitan',
      past3sg: 'kirjoitti',
      perfectParticiple: 'kirjoittanut'
    },
    multipleChoice: ['kirjautua', 'lukea', 'piirtää', 'kirjailla', 'kertoa'] },
  // Vardag
  { id: 'att-ata',
    category: 'Verb', swedish: {
      main: 'att äta',
      forms: { present1sg: 'äter', past3sg: 'åt', perfectParticiple: 'ätit' }
    },
    finnish: { main: 'syödä', synonyms: [] },
    forms: {
      present1sg: 'syön',
      past3sg: 'söi',
      perfectParticiple: 'syönyt'
    },
    multipleChoice: ['syöttää', 'juoda', 'syöstä', 'lyödä', 'syttyä'] },
  { id: 'att-dricka',
    category: 'Verb', swedish: {
      main: 'att dricka',
      forms: { present1sg: 'dricker', past3sg: 'drack', perfectParticiple: 'druckit' }
    },
    finnish: { main: 'juoda', synonyms: [] },
    forms: {
      present1sg: 'juon',
      past3sg: 'joi',
      perfectParticiple: 'juonut'
    },
    multipleChoice: ['juosta', 'syödä', 'juottaa', 'juontaa', 'uida'] },
  { id: 'att-sova',
    category: 'Verb', swedish: {
      main: 'att sova',
      forms: { present1sg: 'sover', past3sg: 'sov', perfectParticiple: 'sovit' }
    },
    finnish: { main: 'nukkua', synonyms: [] },
    forms: {
      present1sg: 'nukun',
      past3sg: 'nukkui',
      perfectParticiple: 'nukkunut'
    },
    multipleChoice: ['nukahtaa', 'levätä', 'nousta', 'nauraa', 'uneksia'] },
  { id: 'att-leva',
    category: 'Verb', swedish: {
      main: 'att leva',
      forms: { present1sg: 'lever', past3sg: 'levde', perfectParticiple: 'levt' }
    },
    finnish: { main: 'elää', synonyms: [] },
    forms: {
      present1sg: 'elän',
      past3sg: 'eli',
      perfectParticiple: 'elänyt'
    },
    multipleChoice: ['kuolla', 'herätä', 'asua', 'erota', 'eläköityä'] },
  { id: 'att-arbeta',
    category: 'Verb', swedish: {
      main: 'att arbeta',
      forms: { present1sg: 'arbetar', past3sg: 'arbetade', perfectParticiple: 'arbetat' }
    },
    finnish: { main: 'työskennellä', synonyms: ['tehdä töitä'] },
    forms: {
      present1sg: ['työskentelen', 'teen töitä'],
      past3sg: ['työskenteli', 'teki töitä'],
      perfectParticiple: ['työskennellyt', 'tehnyt töitä']
    },
    multipleChoice: ['työntää', 'tyytyä', 'harjoitella', 'opiskella', 'levätä'] },
  // Handlingar
  { id: 'att-ta',
    category: 'Verb', swedish: {
      main: 'att ta',
      forms: { present1sg: 'tar', past3sg: 'tog', perfectParticiple: 'tagit' }
    },
    finnish: { main: 'ottaa', synonyms: [] },
    forms: {
      present1sg: 'otan',
      past3sg: 'otti',
      perfectParticiple: 'ottanut'
    },
    multipleChoice: ['antaa', 'odottaa', 'ostaa', 'otella', 'tuoda'] },
  { id: 'att-ge',
    category: 'Verb', swedish: {
      main: 'att ge',
      forms: { present1sg: 'ger', past3sg: 'gav', perfectParticiple: 'gett' }
    },
    finnish: { main: 'antaa', synonyms: [] },
    forms: {
      present1sg: 'annan',
      past3sg: 'antoi',
      perfectParticiple: 'antanut'
    },
    multipleChoice: ['ottaa', 'ajaa', 'auttaa', 'ansaita', 'lainata'] },
  { id: 'att-kopa',
    category: 'Verb', swedish: {
      main: 'att köpa',
      forms: { present1sg: 'köper', past3sg: 'köpte', perfectParticiple: 'köpt' }
    },
    finnish: { main: 'ostaa', synonyms: [] },
    forms: {
      present1sg: 'ostan',
      past3sg: 'osti',
      perfectParticiple: 'ostanut'
    },
    multipleChoice: ['myydä', 'ottaa', 'osata', 'osoittaa', 'maksaa'] },
  { id: 'att-hitta',
    category: 'Verb', swedish: {
      main: 'att hitta',
      forms: { present1sg: 'hittar', past3sg: 'hittade', perfectParticiple: 'hittat' }
    },
    finnish: { main: 'löytää', synonyms: [] },
    forms: {
      present1sg: 'löydän',
      past3sg: 'löysi',
      perfectParticiple: 'löytänyt'
    },
    multipleChoice: ['lyödä', 'etsiä', 'löysätä', 'kadottaa', 'lähettää'] },
  { id: 'att-hjalpa',
    category: 'Verb', swedish: {
      main: 'att hjälpa',
      forms: { present1sg: 'hjälper', past3sg: 'hjälpte', perfectParticiple: 'hjälpt' }
    },
    finnish: { main: 'auttaa', synonyms: ['avustaa'] },
    forms: {
      present1sg: ['autan', 'avustan'],
      past3sg: ['auttoi', 'avusti'],
      perfectParticiple: ['auttanut', 'avustanut']
    },
    multipleChoice: ['antaa', 'aueta', 'ajaa', 'pelastaa', 'neuvoa'] },
  { id: 'att-borja',
    category: 'Verb', swedish: {
      main: 'att börja',
      forms: { present1sg: 'börjar', past3sg: 'började', perfectParticiple: 'börjat' }
    },
    finnish: { main: 'aloittaa', synonyms: ['alkaa'] },
    forms: {
      present1sg: ['aloitan','alan'],
      past3sg: ['aloitti', 'alkoi'],
      perfectParticiple: ['aloittanut', 'alkanut']
    },
    multipleChoice: ['lopettaa', 'avata', 'jatkaa', 'alittaa', 'aiheuttaa'] },
  // Vardag
  { id: 'att-bo',
    category: 'Verb', swedish: {
      main: 'att bo',
      forms: { present1sg: 'bor', past3sg: 'bodde', perfectParticiple: 'bott' }
    },
    finnish: { main: 'asua', synonyms: [] },
    forms: {
      present1sg: 'asun',
      past3sg: 'asui',
      perfectParticiple: 'asunut'
    },
    multipleChoice: ['astua', 'asettua', 'elää', 'muuttaa', 'istua'] },
  { id: 'att-laga-mat',
    category: 'Verb', swedish: {
      main: 'att laga mat',
      forms: { present1sg: 'lagar mat', past3sg: 'lagade mat', perfectParticiple: 'lagat mat' }
    },
    finnish: { main: 'laittaa ruokaa', synonyms: ['kokata'] },
    forms: {
      present1sg: ['laitan ruokaa', 'kokkaan'],
      past3sg: ['laittoi ruokaa', 'kokkasi'],
      perfectParticiple: ['laittanut ruokaa', 'kokannut']
    },
    multipleChoice: ['leipoa', 'syödä', 'kattaa', 'laittaa pöytää', 'tiskata'] },
  { id: 'att-stada',
    category: 'Verb', swedish: {
      main: 'att städa',
      forms: { present1sg: 'städar', past3sg: 'städade', perfectParticiple: 'städat' }
    },
    finnish: { main: 'siivota', synonyms: [] },
    forms: {
      present1sg: 'siivoan',
      past3sg: 'siivosi',
      perfectParticiple: 'siivonnut'
    },
    multipleChoice: ['siirtää', 'pestä', 'järjestää', 'siivilöidä', 'lakata'] },
  { id: 'att-tvatta',
    category: 'Verb', swedish: {
      main: 'att tvätta',
      forms: { present1sg: 'tvättar', past3sg: 'tvättade', perfectParticiple: 'tvättat' }
    },
    finnish: { main: 'pestä', synonyms: [] },
    forms: {
      present1sg: 'pesen',
      past3sg: 'pesi',
      perfectParticiple: 'pessyt'
    },
    multipleChoice: ['pyyhkiä', 'pyykätä', 'pestautua', 'päästä', 'kuivata'] },
  { id: 'att-duscha',
    category: 'Verb', swedish: {
      main: 'att duscha',
      forms: { present1sg: 'duschar', past3sg: 'duschade', perfectParticiple: 'duschat' }
    },
    finnish: { main: 'käydä suihkussa', synonyms: [] },
    forms: {
      present1sg: 'käyn suihkussa',
      past3sg: 'kävi suihkussa',
      perfectParticiple: 'käynyt suihkussa'
    },
    multipleChoice: ['kylpeä', 'uida', 'pestä hampaat', 'käydä saunassa', 'suihkuttaa'] },
  // Rörelse
  { id: 'att-sitta',
    category: 'Verb', swedish: {
      main: 'att sitta',
      forms: { present1sg: 'sitter', past3sg: 'satt', perfectParticiple: 'suttit' }
    },
    finnish: { main: 'istua', synonyms: [] },
    forms: {
      present1sg: 'istun',
      past3sg: 'istui',
      perfectParticiple: 'istunut'
    },
    multipleChoice: ['istuttaa', 'istuutua', 'seistä', 'maata', 'asua'] },
  { id: 'att-sta',
    category: 'Verb', swedish: {
      main: 'att stå',
      forms: { present1sg: 'står', past3sg: 'stod', perfectParticiple: 'stått' }
    },
    finnish: { main: 'seisoa', synonyms: [] },
    forms: {
      present1sg: ['seison'],
      past3sg: ['seisoi'],
      perfectParticiple: ['seisonut']
    },
    multipleChoice: ['nousta', 'istua', 'pysäyttää', 'seisauttaa', 'siistiä'] },
  { id: 'att-resa',
    category: 'Verb', swedish: {
      main: 'att resa',
      forms: { present1sg: 'reser', past3sg: 'reste', perfectParticiple: 'rest' }
    },
    finnish: { main: 'matkustaa', synonyms: ['matkata'] },
    forms: {
      present1sg: ['matkustan', 'matkaan'],
      past3sg: ['matkusti', 'matkasi'],
      perfectParticiple: ['matkustanut', 'matkannut']
    },
    multipleChoice: ['matkia', 'muuttaa', 'lentää', 'lähteä', 'maksaa'] },
  { id: 'att-kora',
    category: 'Verb', swedish: {
      main: 'att köra',
      forms: { present1sg: 'kör', past3sg: 'körde', perfectParticiple: 'kört' }
    },
    finnish: { main: 'ajaa', synonyms: ['ajella'] },
    forms: {
      present1sg: ['ajan', 'ajelen'],
      past3sg: ['ajoi', 'ajeli'],
      perfectParticiple: ['ajanut', 'ajellut']
    },
    multipleChoice: ['ajatella', 'ajautua', 'juosta', 'kuluttaa', 'ajoittaa'] },
  { id: 'att-simma',
    category: 'Verb', swedish: {
      main: 'att simma',
      forms: { present1sg: 'simmar', past3sg: 'simmade', perfectParticiple: 'simmat' }
    },
    finnish: { main: 'uida', synonyms: [] },
    forms: {
      present1sg: 'uin',
      past3sg: 'ui',
      perfectParticiple: 'uinut'
    },
    multipleChoice: ['soutaa', 'sukeltaa', 'kylpeä', 'uittaa', 'imeä'] },
  // Kommunikation
  { id: 'att-svara',
    category: 'Verb', swedish: {
      main: 'att svara',
      forms: { present1sg: 'svarar', past3sg: 'svarade', perfectParticiple: 'svarat' }
    },
    finnish: { main: 'vastata', synonyms: [] },
    forms: {
      present1sg: 'vastaan',
      past3sg: 'vastasi',
      perfectParticiple: 'vastannut'
    },
    multipleChoice: ['vastustaa', 'vaatia', 'kysyä', 'vastaanottaa', 'varata'] },
  { id: 'att-ringa',
    category: 'Verb', swedish: {
      main: 'att ringa',
      forms: { present1sg: 'ringer', past3sg: 'ringde', perfectParticiple: 'ringt' }
    },
    finnish: { main: 'soittaa', synonyms: [] },
    forms: {
      present1sg: 'soitan',
      past3sg: 'soitti',
      perfectParticiple: 'soittanut'
    },
    multipleChoice: ['soitattaa', 'sanoa', 'soutaa', 'lähettää', 'soveltaa'] },
  { id: 'att-le',
    category: 'Verb', swedish: {
      main: 'att le',
      forms: { present1sg: 'ler', past3sg: 'log', perfectParticiple: 'lett' }
    },
    finnish: { main: 'hymyillä', synonyms: [] },
    forms: {
      present1sg: 'hymyilen',
      past3sg: 'hymyili',
      perfectParticiple: 'hymyillyt'
    },
    multipleChoice: ['nauraa', 'hyräillä', 'hymistä', 'itkeä', 'virnistellä'] },
  { id: 'att-skratta',
    category: 'Verb', swedish: {
      main: 'att skratta',
      forms: { present1sg: 'skrattar', past3sg: 'skrattade', perfectParticiple: 'skrattat' }
    },
    finnish: { main: 'nauraa', synonyms: [] },
    forms: {
      present1sg: 'nauran',
      past3sg: 'nauroi',
      perfectParticiple: 'nauranut'
    },
    multipleChoice: ['nauhoittaa', 'hymyillä', 'itkeä', 'naurattaa', 'nauttia'] },
  // Handlingar
  { id: 'att-oppna',
    category: 'Verb', swedish: {
      main: 'att öppna',
      forms: { present1sg: 'öppnar', past3sg: 'öppnade', perfectParticiple: 'öppnat' }
    },
    finnish: { main: 'avata', synonyms: ['aukaista'] },
    forms: {
      present1sg: ['avaan', 'aukaisen'],
      past3sg: ['avasi', 'aukaisi'],
      perfectParticiple: ['avannut', 'aukaissut']
    },
    multipleChoice: ['avautua', 'sulkea', 'auttaa', 'arvata', 'aloittaa'] },
  { id: 'att-stanga',
    category: 'Verb', swedish: {
      main: 'att stänga',
      forms: { present1sg: 'stänger', past3sg: 'stängde', perfectParticiple: 'stängt' }
    },
    finnish: { main: 'sulkea', synonyms: ['laittaa kiinni'] },
    forms: {
      present1sg: ['suljen', 'laitan kiinni'],
      past3sg: ['sulki', 'laittoi kiinni'],
      perfectParticiple: ['sulkenut', 'laittanut kiinni']
    },
    multipleChoice: ['sulaa', 'solmia', 'avata', 'lukea', 'särkeä'] },
  { id: 'att-soka',
    category: 'Verb', swedish: {
      main: 'att söka',
      forms: { present1sg: 'söker', past3sg: 'sökte', perfectParticiple: 'sökt' }
    },
    finnish: { main: 'etsiä', synonyms: [] },
    forms: {
      present1sg: 'etsin',
      past3sg: 'etsi',
      perfectParticiple: 'etsinyt'
    },
    multipleChoice: ['esitellä', 'löytää', 'estää', 'kysellä', 'itkeä'] },
  { id: 'att-vanta',
    category: 'Verb', swedish: {
      main: 'att vänta',
      forms: { present1sg: 'väntar', past3sg: 'väntade', perfectParticiple: 'väntat' }
    },
    finnish: { main: 'odottaa', synonyms: [] },
    forms: {
      present1sg: 'odotan',
      past3sg: 'odotti',
      perfectParticiple: 'odottanut'
    },
    multipleChoice: ['odotuttaa', 'ottaa', 'unohtaa', 'ehdottaa', 'viipyä'] },
  { id: 'att-glomma',
    category: 'Verb', swedish: {
      main: 'att glömma',
      forms: { present1sg: 'glömmer', past3sg: 'glömde', perfectParticiple: 'glömt' }
    },
    finnish: { main: 'unohtaa', synonyms: [] },
    forms: {
      present1sg: 'unohdan',
      past3sg: 'unohti',
      perfectParticiple: 'unohtanut'
    },
    multipleChoice: ['unelmoida', 'muistaa', 'ujostella', 'kadottaa', 'uhrata'] },
  { id: 'att-komma-ihag',
    category: 'Verb', swedish: {
      main: 'att komma ihåg',
      forms: { present1sg: 'kommer ihåg', past3sg: 'kom ihåg', perfectParticiple: 'kommit ihåg' }
    },
    finnish: { main: 'muistaa', synonyms: [] },
    forms: {
      present1sg: 'muistan',
      past3sg: 'muisti',
      perfectParticiple: 'muistanut'
    },
    multipleChoice: ['muistuttaa', 'mainita', 'unohtaa', 'muistuttua', 'mustaa'] },
  { id: 'att-forsta',
    category: 'Verb', swedish: {
      main: 'att förstå',
      forms: { present1sg: 'förstår', past3sg: 'förstod', perfectParticiple: 'förstått' }
    },
    finnish: { main: 'ymmärtää', synonyms: ['käsittää'] },
    forms: {
      present1sg: ['ymmärrän', 'käsitän'],
      past3sg: ['ymmärsi', 'käsitti'],
      perfectParticiple: ['ymmärtänyt', 'käsittänyt']
    },
    multipleChoice: ['hyväksyä', 'epäillä', 'muistaa', 'oppia', 'yrittää'] },
  { id: 'att-lara-sig',
    category: 'Verb', swedish: {
      main: 'att lära sig',
      forms: { present1sg: 'lär mig', past3sg: 'lärde sig', perfectParticiple: 'lärt mig' }
    },
    finnish: { main: 'oppia', synonyms: [] },
    forms: {
      present1sg: 'opin',
      past3sg: 'oppi',
      perfectParticiple: 'oppinut'
    },
    multipleChoice: ['opettaa', 'harjoitella', 'osata', 'lukea', 'opiskella'] },
  { id: 'att-undervisa',
    category: 'Verb', swedish: {
      main: 'att undervisa',
      forms: { present1sg: 'undervisar', past3sg: 'undervisade', perfectParticiple: 'undervisat' }
    },
    finnish: { main: 'opettaa', synonyms: [] },
    forms: {
      present1sg: 'opetan',
      past3sg: 'opetti',
      perfectParticiple: 'opettanut'
    },
    multipleChoice: ['oppia', 'ohjata', 'neuvoa', 'opiskella', 'harjoittaa'] },
  { id: 'att-behova',
    category: 'Verb', swedish: {
      main: 'att behöva',
      forms: { present1sg: 'behöver', past3sg: 'behövde', perfectParticiple: 'behövt' }
    },
    finnish: { main: 'tarvita', synonyms: [] },
    forms: {
      present1sg: 'tarvitsen',
      past3sg: 'tarvitsi',
      perfectParticiple: 'tarvinnut'
    },
    multipleChoice: ['haluta', 'vaatia', 'täytyä', 'tarjota', 'tarkoittaa'] },
  { id: 'att-forsoka',
    category: 'Verb', swedish: {
      main: 'att försöka',
      forms: { present1sg: 'försöker', past3sg: 'försökte', perfectParticiple: 'försökt' }
    },
    finnish: { main: 'yrittää', synonyms: ['koettaa'] },
    forms: {
      present1sg: ['yritän', 'koetan'],
      past3sg: ['yritti', 'koetti'],
      perfectParticiple: ['yrittänyt', 'koettanut']
    },
    multipleChoice: ['onnistua', 'harjoitella', 'vaatia', 'erehtyä', 'aloittaa'] },
  { id: 'att-lyckas',
    category: 'Verb', swedish: {
      main: 'att lyckas',
      forms: { present1sg: 'lyckas', past3sg: 'lyckades', perfectParticiple: 'lyckats' }
    },
    finnish: { main: 'onnistua', synonyms: [] },
    forms: {
      present1sg: 'onnistun',
      past3sg: 'onnistui',
      perfectParticiple: 'onnistunut'
    },
    multipleChoice: ['yrittää', 'epäonnistua', 'onnitella', 'selvitä', 'saavuttaa'] },
  { id: 'att-valja',
    category: 'Verb', swedish: {
      main: 'att välja',
      forms: { present1sg: 'väljer', past3sg: 'valde', perfectParticiple: 'valt' }
    },
    finnish: { main: 'valita', synonyms: [] },
    forms: {
      present1sg: 'valitsen',
      past3sg: 'valitsi',
      perfectParticiple: 'valinnut'
    },
    multipleChoice: ['vaihtaa', 'hylätä', 'päättää', 'varata', 'haluta'] },
  { id: 'att-betala',
    category: 'Verb', swedish: {
      main: 'att betala',
      forms: { present1sg: 'betalar', past3sg: 'betalade', perfectParticiple: 'betalat' }
    },
    finnish: { main: 'maksaa', synonyms: [] },
    forms: {
      present1sg: 'maksan',
      past3sg: 'maksoi',
      perfectParticiple: 'maksanut'
    },
    multipleChoice: ['ansaita', 'ostaa', 'myydä', 'lainata', 'säästää'] },
  { id: 'att-salja',
    category: 'Verb', swedish: {
      main: 'att sälja',
      forms: { present1sg: 'säljer', past3sg: 'sålde', perfectParticiple: 'sålt' }
    },
    finnish: { main: 'myydä', synonyms: [] },
    forms: {
      present1sg: 'myyn',
      past3sg: 'myi',
      perfectParticiple: 'myynyt'
    },
    multipleChoice: ['ostaa', 'maksaa', 'vaihtaa', 'lahjoittaa', 'vuokrata'] },
  { id: 'att-reparera',
    category: 'Verb', swedish: {
      main: 'att reparera',
      forms: { present1sg: 'reparerar', past3sg: 'reparerade', perfectParticiple: 'reparerat' }
    },
    finnish: { main: 'korjata', synonyms: [] },
    forms: {
      present1sg: 'korjaan',
      past3sg: 'korjasi',
      perfectParticiple: 'korjannut'
    },
    multipleChoice: ['rakentaa', 'rikkoa', 'huoltaa', 'muuttaa', 'parantaa'] },
  { id: 'att-oroa-sig',
    category: 'Verb', swedish: {
      main: 'att oroa sig',
      forms: { present1sg: 'oroar mig', past3sg: 'oroade sig', perfectParticiple: 'oroat mig' }
    },
    finnish: { main: 'huolehtia', synonyms: [] },
    forms: {
      present1sg: ['huolehdin'],
      past3sg: ['huolehti'],
      perfectParticiple: ['huolehtinut']
    },
    multipleChoice: ['pelätä', 'toivoa', 'ihmetellä', 'välittää', 'valittaa'] },
  { id: 'att-kanna',
    category: 'Verb', swedish: {
      main: 'att känna',
      forms: { present1sg: 'känner', past3sg: 'kände', perfectParticiple: 'känt' }
    },
    finnish: { main: 'tuntea', synonyms: [] },
    forms: {
      present1sg: 'tunnen',
      past3sg: 'tunsi',
      perfectParticiple: 'tuntenut'
    },
    multipleChoice: ['tietää', 'tunnistaa', 'koskea', 'haistaa', 'muistaa'] },
  { id: 'att-alska',
    category: 'Verb', swedish: {
      main: 'att älska',
      forms: { present1sg: 'älskar', past3sg: 'älskade', perfectParticiple: 'älskat' }
    },
    finnish: { main: 'rakastaa', synonyms: [] },
    forms: {
      present1sg: 'rakastan',
      past3sg: 'rakasti',
      perfectParticiple: 'rakastanut'
    },
    multipleChoice: ['vihata', 'haluta', 'ihastua', 'kaivata', 'pitää'] },
  { id: 'att-hata',
    category: 'Verb', swedish: {
      main: 'att hata',
      forms: { present1sg: 'hatar', past3sg: 'hatade', perfectParticiple: 'hatat' }
    },
    finnish: { main: 'vihata', synonyms: [] },
    forms: {
      present1sg: 'vihaan',
      past3sg: 'vihasi',
      perfectParticiple: 'vihannut'
    },
    multipleChoice: ['rakastaa', 'valittaa', 'pelätä', 'vältellä', 'suuttua'] },
  { id: 'att-fortsatta',
    category: 'Verb', swedish: {
      main: 'att fortsätta',
      forms: { present1sg: 'fortsätter', past3sg: 'fortsatte', perfectParticiple: 'fortsatt' }
    },
    finnish: { main: 'jatkaa', synonyms: [] },
    forms: {
      present1sg: 'jatkan',
      past3sg: 'jatkoi',
      perfectParticiple: 'jatkanut'
    },
    multipleChoice: ['aloittaa', 'lopettaa', 'edetä', 'odottaa', 'toistaa'] },
  { id: 'att-sluta',
    category: 'Verb', swedish: {
      main: 'att sluta',
      forms: { present1sg: 'slutar', past3sg: 'slutade', perfectParticiple: 'slutat' }
    },
    finnish: { main: 'lopettaa', synonyms: ['päättää'] },
    forms: {
      present1sg: ['lopetan', 'päätän'],
      past3sg: ['lopetti', 'päätti'],
      perfectParticiple: ['lopettanut', 'päättänyt']
    },
    multipleChoice: ['jatkaa', 'aloittaa', 'luopua', 'sulkea', 'päätyä'] },
  { id: 'att-flytta',
    category: 'Verb', swedish: {
      main: 'att flytta',
      forms: { present1sg: 'flyttar', past3sg: 'flyttade', perfectParticiple: 'flyttat' }
    },
    finnish: { main: 'muuttaa', synonyms: ['siirtää'] },
    forms: {
      present1sg: ['muutan', 'siirrän'],
      past3sg: ['muutti', 'siirsi'],
      perfectParticiple: ['muuttanut', 'siirtänyt']
    },
    multipleChoice: ['matkustaa', 'asua', 'siirtyä', 'vaihtaa', 'kuljettaa'] },
  { id: 'att-regna',
    category: 'Verb', impersonal: true, swedish: {
      main: 'att regna',
      forms: { present1sg: 'regnar', past3sg: 'regnade', perfectParticiple: 'regnat' }
    },
    finnish: { main: 'sataa', synonyms: [] },
    forms: {
      present1sg: 'sataa',
      past3sg: 'satoi',
      perfectParticiple: 'satanut'
    },
    multipleChoice: ['tuulla', 'lumeta', 'paistaa', 'kastella', 'myrskytä'] },
  { id: 'att-vakna',
    category: 'Verb', swedish: {
      main: 'att vakna',
      forms: { present1sg: 'vaknar', past3sg: 'vaknade', perfectParticiple: 'vaknat' }
    },
    finnish: { main: 'herätä', synonyms: [] },
    forms: {
      present1sg: 'herään',
      past3sg: 'heräsi',
      perfectParticiple: 'herännyt'
    },
    multipleChoice: ['nukkua', 'nousta', 'nukahtaa', 'levätä', 'uneksia'] },
  // Rörelse och position
  { id: 'att-lamna',
    category: 'Verb', swedish: {
      main: 'att lämna',
      forms: { present1sg: 'lämnar', past3sg: 'lämnade', perfectParticiple: 'lämnat' }
    },
    finnish: { main: 'jättää', synonyms: [] },
    forms: {
      present1sg: 'jätän',
      past3sg: 'jätti',
      perfectParticiple: 'jättänyt'
    },
    multipleChoice: ['saapua', 'palata', 'lähestyä', 'mennä', 'luopua'] },
  { id: 'att-atervanda',
    category: 'Verb', swedish: {
      main: 'att återvända',
      forms: { present1sg: 'återvänder', past3sg: 'återvände', perfectParticiple: 'återvänt' }
    },
    finnish: { main: 'palata', synonyms: ['tulla takaisin'] },
    forms: {
      present1sg: ['palaan', 'tulen takaisin'],
      past3sg: ['palasi', 'tuli takaisin'],
      perfectParticiple: ['palannut', 'tullut takaisin']
    },
    multipleChoice: ['lähteä', 'saapua', 'palauttaa', 'matkustaa', 'kiertää'] },
  { id: 'att-anlanda',
    category: 'Verb', swedish: {
      main: 'att anlända',
      forms: { present1sg: 'anländer', past3sg: 'anlände', perfectParticiple: 'anlänt' }
    },
    finnish: { main: 'saapua', synonyms: ['tulla perille'] },
    forms: {
      present1sg: ['saavun', 'tulen perille'],
      past3sg: ['saapui', 'tuli perille'],
      perfectParticiple: ['saapunut', 'tullut perille']
    },
    multipleChoice: ['lähteä', 'palata', 'saattaa', 'sataa', 'matkustaa'] },
  { id: 'att-falla-omkull',
    category: 'Verb', swedish: {
      main: 'att falla omkull',
      forms: { present1sg: 'faller omkull', past3sg: 'föll omkull', perfectParticiple: 'fallit omkull' }
    },
    finnish: { main: 'kaatua', synonyms: [] },
    forms: {
      present1sg: 'kaadun',
      past3sg: 'kaatui',
      perfectParticiple: 'kaatunut'
    },
    multipleChoice: ['kompastua', 'pudota', 'liukastua', 'katua', 'laskeutua'] },
  { id: 'att-hoppa',
    category: 'Verb', swedish: {
      main: 'att hoppa',
      forms: { present1sg: 'hoppar', past3sg: 'hoppade', perfectParticiple: 'hoppat' }
    },
    finnish: { main: 'hypätä', synonyms: [] },
    forms: {
      present1sg: 'hyppään',
      past3sg: 'hyppäsi',
      perfectParticiple: 'hypännyt'
    },
    multipleChoice: ['juosta', 'hyppiä', 'sukeltaa', 'kävellä', 'lentää'] },
  { id: 'att-klattra-upp',
    category: 'Verb', swedish: {
      main: 'att klättra (upp)',
      forms: { present1sg: 'klättrar (upp)', past3sg: 'klättrade (upp)', perfectParticiple: 'klättrat (upp)' }
    },
    finnish: { main: 'kiivetä', synonyms: [] },
    forms: {
      present1sg: 'kiipeän',
      past3sg: 'kiipesi',
      perfectParticiple: 'kiivennyt'
    },
    multipleChoice: ['laskeutua', 'kiirehtiä', 'kaatua', 'hypätä', 'ryömiä'] },
  // Kommunikation och relationer
  { id: 'att-beratta',
    category: 'Verb', swedish: {
      main: 'att berätta',
      forms: { present1sg: 'berättar', past3sg: 'berättade', perfectParticiple: 'berättat' }
    },
    finnish: { main: 'kertoa', synonyms: [] },
    forms: {
      present1sg: 'kerron',
      past3sg: 'kertoi',
      perfectParticiple: 'kertonut'
    },
    multipleChoice: ['sanoa', 'kysyä', 'selittää', 'kerätä', 'kuulla'] },
  { id: 'att-forklara',
    category: 'Verb', swedish: {
      main: 'att förklara',
      forms: { present1sg: 'förklarar', past3sg: 'förklarade', perfectParticiple: 'förklarat' }
    },
    finnish: { main: 'selittää', synonyms: [] },
    forms: {
      present1sg: 'selitän',
      past3sg: 'selitti',
      perfectParticiple: 'selittänyt'
    },
    multipleChoice: ['selvittää', 'kertoa', 'ymmärtää', 'epäillä', 'väittää'] },
  { id: 'att-be-om',
    category: 'Verb', swedish: {
      main: 'att be om',
      forms: { present1sg: 'ber om', past3sg: 'bad om', perfectParticiple: 'bett om' }
    },
    finnish: { main: 'pyytää', synonyms: ['anoa'] },
    forms: {
      present1sg: ['pyydän', 'anon'],
      past3sg: ['pyysi', 'anoi'],
      perfectParticiple: ['pyytänyt', 'anonut']
    },
    multipleChoice: ['kysyä', 'vastata', 'antaa', 'myydä', 'vaatia'] },
  { id: 'att-lova',
    category: 'Verb', swedish: {
      main: 'att lova',
      forms: { present1sg: 'lovar', past3sg: 'lovade', perfectParticiple: 'lovat' }
    },
    finnish: { main: 'luvata', synonyms: [] },
    forms: {
      present1sg: 'lupaan',
      past3sg: 'lupasi',
      perfectParticiple: 'luvannut'
    },
    multipleChoice: ['luottaa', 'uhata', 'väittää', 'valehdella', 'arvata'] },
  { id: 'att-tacka',
    category: 'Verb', swedish: {
      main: 'att tacka',
      forms: { present1sg: 'tackar', past3sg: 'tackade', perfectParticiple: 'tackat' }
    },
    finnish: { main: 'kiittää', synonyms: [] },
    forms: {
      present1sg: 'kiitän',
      past3sg: 'kiitti',
      perfectParticiple: 'kiittänyt'
    },
    multipleChoice: ['kiirehtiä', 'pyytää', 'anteeksi', 'onnitella', 'kehua'] },
  { id: 'att-bjuda-in',
    category: 'Verb', swedish: {
      main: 'att bjuda in',
      forms: { present1sg: 'bjuder in', past3sg: 'bjöd in', perfectParticiple: 'bjudit in' }
    },
    finnish: { main: 'kutsua', synonyms: [] },
    forms: {
      present1sg: 'kutsun',
      past3sg: 'kutsui',
      perfectParticiple: 'kutsunut'
    },
    multipleChoice: ['kieltäytyä', 'tavata', 'saapua', 'kuljettaa', 'viedä'] },
  // Handlingar och arbete
  { id: 'att-skicka',
    category: 'Verb', swedish: {
      main: 'att skicka',
      forms: { present1sg: 'skickar', past3sg: 'skickade', perfectParticiple: 'skickat' }
    },
    finnish: { main: 'lähettää', synonyms: ['postittaa'] },
    forms: {
      present1sg: ['lähetän', 'postitan'],
      past3sg: ['lähetti', 'postitti'],
      perfectParticiple: ['lähettänyt', 'postittanut']
    },
    multipleChoice: ['vastaanottaa', 'tuoda', 'löytää', 'lähestyä', 'soittaa'] },
  { id: 'att-lana',
    category: 'Verb', swedish: {
      main: 'att låna',
      forms: { present1sg: 'lånar', past3sg: 'lånade', perfectParticiple: 'lånat' }
    },
    finnish: { main: 'lainata', synonyms: [] },
    forms: {
      present1sg: 'lainaan',
      past3sg: 'lainasi',
      perfectParticiple: 'lainannut'
    },
    multipleChoice: ['omistaa', 'antaa', 'maksaa', 'laatia', 'vuokrata'] },
  { id: 'att-hyra',
    category: 'Verb', swedish: {
      main: 'att hyra',
      forms: { present1sg: 'hyr', past3sg: 'hyrde', perfectParticiple: 'hyrt' }
    },
    finnish: { main: 'vuokrata', synonyms: [] },
    forms: {
      present1sg: 'vuokraan',
      past3sg: 'vuokrasi',
      perfectParticiple: 'vuokrannut'
    },
    multipleChoice: ['ostaa', 'myydä', 'lainata', 'omistaa', 'maksaa'] },
  { id: 'att-bygga',
    category: 'Verb', swedish: {
      main: 'att bygga',
      forms: { present1sg: 'bygger', past3sg: 'byggde', perfectParticiple: 'byggt' }
    },
    finnish: { main: 'rakentaa', synonyms: [] },
    forms: {
      present1sg: 'rakennan',
      past3sg: 'rakensi',
      perfectParticiple: 'rakentanut'
    },
    multipleChoice: ['korjata', 'rikkoa', 'purkaa', 'valmistaa', 'suunnitella'] },
  { id: 'att-sondra',
    category: 'Verb', swedish: {
      main: 'att söndra',
      forms: { present1sg: 'söndrar', past3sg: 'söndrade', perfectParticiple: 'söndrat' }
    },
    finnish: { main: 'rikkoa', synonyms: ['särkeä'] },
    forms: {
      present1sg: ['rikon', 'särjen'],
      past3sg: ['rikkoi', 'särki'],
      perfectParticiple: ['rikkonut', 'särkenyt']
    },
    multipleChoice: ['korjata', 'rakentaa', 'riidellä', 'sulkea', 'avata'] },
  { id: 'att-spara',
    category: 'Verb', swedish: {
      main: 'att spara (pengar)',
      forms: { present1sg: 'sparar', past3sg: 'sparade', perfectParticiple: 'sparat' }
    },
    finnish: { main: 'säästää', synonyms: [] },
    forms: {
      present1sg: 'säästän',
      past3sg: 'säästi',
      perfectParticiple: 'säästänyt'
    },
    multipleChoice: ['tuhlata', 'maksaa', 'ansaita', 'säädellä', 'lainata'] },
  { id: 'att-tjana',
    category: 'Verb', swedish: {
      main: 'att tjäna (pengar)',
      forms: { present1sg: 'tjänar', past3sg: 'tjänade', perfectParticiple: 'tjänat' }
    },
    finnish: { main: 'ansaita', synonyms: ['tienata'] },
    forms: {
      present1sg: ['ansaitsen', 'tienaan'],
      past3sg: ['ansaitsi', 'tienasi'],
      perfectParticiple: ['ansainnut', 'tienannut']
    },
    multipleChoice: ['maksaa', 'säästää', 'tuhlata', 'lainata', 'myydä'] },
  { id: 'att-planera',
    category: 'Verb', swedish: {
      main: 'att planera',
      forms: { present1sg: 'planerar', past3sg: 'planerade', perfectParticiple: 'planerat' }
    },
    finnish: { main: 'suunnitella', synonyms: [] },
    forms: {
      present1sg: 'suunnittelen',
      past3sg: 'suunnitteli',
      perfectParticiple: 'suunnitellut'
    },
    multipleChoice: ['päättää', 'järjestää', 'unohtaa', 'suoriutua', 'yrittää'] },
  // Tanke, beslut och känslor
  { id: 'att-bestamma',
    category: 'Verb', swedish: {
      main: 'att bestämma',
      forms: { present1sg: 'bestämmer', past3sg: 'bestämde', perfectParticiple: 'bestämt' }
    },
    finnish: { main: 'päättää', synonyms: [] },
    forms: {
      present1sg: 'päätän',
      past3sg: 'päätti',
      perfectParticiple: 'päättänyt'
    },
    multipleChoice: ['valita', 'epäillä', 'suunnitella', 'lopettaa', 'muistaa'] },
  { id: 'att-hoppas',
    category: 'Verb', swedish: {
      main: 'att hoppas',
      forms: { present1sg: 'hoppas', past3sg: 'hoppades', perfectParticiple: 'hoppats' }
    },
    finnish: { main: 'toivoa', synonyms: [] },
    forms: {
      present1sg: 'toivon',
      past3sg: 'toivoi',
      perfectParticiple: 'toivonut'
    },
    multipleChoice: ['haluta', 'pelätä', 'uskoa', 'odottaa', 'toimia'] },
  { id: 'att-vara-radd',
    category: 'Verb', swedish: {
      main: 'att vara rädd',
      forms: { present1sg: 'är rädd', past3sg: 'var rädd', perfectParticiple: 'varit rädd' }
    },
    finnish: { main: 'pelätä', synonyms: [] },
    forms: {
      present1sg: ['pelkään'],
      past3sg: ['pelkäsi'],
      perfectParticiple: ['pelännyt']
    },
    multipleChoice: ['huolehtia', 'vihata', 'rohkaista', 'hävetä', 'ihmetellä'] },
  { id: 'att-tro',
    category: 'Verb', swedish: {
      main: 'att tro',
      forms: { present1sg: 'tror', past3sg: 'trodde', perfectParticiple: 'trott' }
    },
    finnish: { main: 'uskoa', synonyms: ['luulla'] },
    forms: {
      present1sg: ['uskon', 'luulen'],
      past3sg: ['uskoi', 'luuli'],
      perfectParticiple: ['uskonut', 'luullut']
    },
    multipleChoice: ['tietää', 'epäillä', 'toivoa', 'uneksia', 'kuulla'] },
  { id: 'att-tvivla',
    category: 'Verb', swedish: {
      main: 'att tvivla',
      forms: { present1sg: 'tvivlar', past3sg: 'tvivlade', perfectParticiple: 'tvivlat' }
    },
    finnish: { main: 'epäillä', synonyms: [] },
    forms: {
      present1sg: 'epäilen',
      past3sg: 'epäili',
      perfectParticiple: 'epäillyt'
    },
    multipleChoice: ['uskoa', 'ymmärtää', 'luottaa', 'tietää', 'kyseenalaistaa'] },
  // Vardag och natur
  { id: 'att-studera',
    category: 'Verb', swedish: {
      main: 'att studera',
      forms: { present1sg: 'studerar', past3sg: 'studerade', perfectParticiple: 'studerat' }
    },
    finnish: { main: 'opiskella', synonyms: [] },
    forms: {
      present1sg: 'opiskelen',
      past3sg: 'opiskeli',
      perfectParticiple: 'opiskellut'
    },
    multipleChoice: ['oppia', 'opettaa', 'työskennellä', 'lukea', 'harjoitella'] },
  { id: 'att-trana',
    category: 'Verb', swedish: {
      main: 'att träna',
      forms: { present1sg: 'tränar', past3sg: 'tränade', perfectParticiple: 'tränat' }
    },
    finnish: { main: 'harjoitella', synonyms: ['kuntoilla'] },
    forms: {
      present1sg: ['harjoittelen', 'kuntoilen'],
      past3sg: ['harjoitteli', 'kuntoili'],
      perfectParticiple: ['harjoitellut', 'kuntoillut']
    },
    multipleChoice: ['opiskella', 'levätä', 'juosta', 'yrittää', 'onnistua'] },
  { id: 'att-vila',
    category: 'Verb', swedish: {
      main: 'att vila',
      forms: { present1sg: 'vilar', past3sg: 'vilade', perfectParticiple: 'vilat' }
    },
    finnish: { main: 'levätä', synonyms: [] },
    forms: {
      present1sg: 'lepään',
      past3sg: 'lepäsi',
      perfectParticiple: 'levännyt'
    },
    multipleChoice: ['nukkua', 'herätä', 'työskennellä', 'istua', 'rentoutua'] },
  { id: 'att-snoa',
    category: 'Verb', impersonal: true, swedish: {
      main: 'att snöa',
      forms: { present1sg: 'snöar', past3sg: 'snöade', perfectParticiple: 'snöat' }
    },
    finnish: { main: 'sataa lunta', synonyms: [] },
    forms: {
      present1sg: 'sataa lunta',
      past3sg: 'satoi lunta',
      perfectParticiple: 'satanut lunta'
    },
    multipleChoice: ['lumia', 'tuulla', 'paistaa', 'jäätyä', 'sulaa'] },
  { id: 'att-blasa',
    category: 'Verb', impersonal: true, swedish: {
      main: 'att blåsa (vind)',
      forms: { present1sg: 'blåser', past3sg: 'blåste', perfectParticiple: 'blåst' }
    },
    finnish: { main: 'tuulla', synonyms: ['puhaltaa'] },
    forms: {
      present1sg: ['tuulee', 'puhaltaa'],
      past3sg: ['tuuli', 'puhalsi'],
      perfectParticiple: ['tuullut', 'puhaltanut']
    },
    multipleChoice: ['sataa', 'lumeta', 'puhua', 'paistaa', 'huutaa'] },
  { id: 'att-kladda-pa-sig',
    category: 'Verb', swedish: {
      main: 'att klä på sig',
      forms: { present1sg: 'klär på mig', past3sg: 'klädde på sig', perfectParticiple: 'klätt på mig' }
    },
    finnish: { main: 'pukeutua', synonyms: ['laittaa vaatteet päälle'] },
    forms: {
      present1sg: ['pukeudun', 'laitan vaatteet päälle'],
      past3sg: ['pukeutui', 'laittoi vaatteet päälle'],
      perfectParticiple: ['pukeutunut', 'laittanut vaatteet päälle']
    },
    multipleChoice: ['riisuutua', 'peseytyä', 'pakata', 'kääriytyä', 'valmistautua'] },
  // Fler verb
  { id: 'att-klattra-allmant',
    category: 'Verb', swedish: {
      main: 'att klättra (allmänt)',
      forms: { present1sg: 'klättrar (allmänt)', past3sg: 'klättrade (allmänt)', perfectParticiple: 'klättrat (allmänt)' }
    },
    finnish: { main: 'kiipeillä', synonyms: [] },
    forms: {
      present1sg: 'kiipeilen',
      past3sg: 'kiipeili',
      perfectParticiple: 'kiipeillyt'
    },
    multipleChoice: ['kiirehtiä', 'pyöriä', 'keinua', 'roikkua', 'ryömiä'] },
  { id: 'att-sakra',
    category: 'Verb', swedish: {
      main: 'att säkra',
      forms: { present1sg: 'säkrar', past3sg: 'säkrade', perfectParticiple: 'säkrat' }
    },
    finnish: { main: 'varmistaa', synonyms: [] },
    forms: {
      present1sg: 'varmistan',
      past3sg: 'varmisti',
      perfectParticiple: 'varmistanut'
    },
    multipleChoice: ['varastaa', 'varustaa', 'varoittaa', 'vahvistaa', 'valmistaa'] },
  { id: 'att-falla-ner',
    category: 'Verb', swedish: {
      main: 'att falla ner',
      forms: { present1sg: 'faller ner', past3sg: 'föll ner', perfectParticiple: 'fallit ner' }
    },
    finnish: { main: 'pudota', synonyms: ['tippua'] },
    forms: {
      present1sg: ['putoan', 'tipun'],
      past3sg: ['putosi', 'tippui'],
      perfectParticiple: ['pudonnut', 'tippunut']
    },
    multipleChoice: ['pudottaa', 'kaatua', 'pudistaa', 'laskeutua', 'puhdistaa'] },
  { id: 'att-dansa',
    category: 'Verb', swedish: {
      main: 'att dansa',
      forms: { present1sg: 'dansar', past3sg: 'dansade', perfectParticiple: 'dansat' }
    },
    finnish: { main: 'tanssia', synonyms: [] },
    forms: {
      present1sg: 'tanssin',
      past3sg: 'tanssi',
      perfectParticiple: 'tanssinut'
    },
    multipleChoice: ['tanssittaa', 'laulaa', 'hyppiä', 'taistella', 'keinua'] },
  { id: 'att-sjunga',
    category: 'Verb', swedish: {
      main: 'att sjunga',
      forms: { present1sg: 'sjunger', past3sg: 'sjöng', perfectParticiple: 'sjungit' }
    },
    finnish: { main: 'laulaa', synonyms: [] },
    forms: {
      present1sg: 'laulan',
      past3sg: 'lauloi',
      perfectParticiple: 'laulanut'
    },
    multipleChoice: ['lausua', 'soittaa', 'huutaa', 'hyräillä', 'laueta'] },
  { id: 'att-cykla',
    category: 'Verb', swedish: {
      main: 'att cykla',
      forms: { present1sg: 'cyklar', past3sg: 'cyklade', perfectParticiple: 'cyklat' }
    },
    finnish: { main: 'pyöräillä', synonyms: ['ajaa pyörällä'] },
    forms: {
      present1sg: ['pyöräilen', 'ajan pyörällä'],
      past3sg: ['pyöräili', 'ajoi pyörällä'],
      perfectParticiple: ['pyöräillyt', 'ajanut pyörällä']
    },
    multipleChoice: ['pyöriä', 'pyörittää', 'hiihtää', 'luistella', 'pyörtyä'] },
  { id: 'att-vinna',
    category: 'Verb', swedish: {
      main: 'att vinna',
      forms: { present1sg: 'vinner', past3sg: 'vann', perfectParticiple: 'vunnit' }
    },
    finnish: { main: 'voittaa', synonyms: [] },
    forms: {
      present1sg: 'voitan',
      past3sg: 'voitti',
      perfectParticiple: 'voittanut'
    },
    multipleChoice: ['voidella', 'soittaa', 'hävitä', 'onnistua', 'vaihtaa'] },
  { id: 'att-forlora',
    category: 'Verb', swedish: {
      main: 'att förlora (en match)',
      forms: { present1sg: 'förlorar', past3sg: 'förlorade', perfectParticiple: 'förlorat' }
    },
    finnish: { main: 'hävitä', synonyms: [] },
    forms: {
      present1sg: 'häviän',
      past3sg: 'hävisi',
      perfectParticiple: 'hävinnyt'
    },
    multipleChoice: ['hävetä', 'hävittää', 'voittaa', 'kadottaa', 'häiritä'] },
  { id: 'att-flyga',
    category: 'Verb', swedish: {
      main: 'att flyga',
      forms: { present1sg: 'flyger', past3sg: 'flög', perfectParticiple: 'flugit' }
    },
    finnish: { main: 'lentää', synonyms: [] },
    forms: {
      present1sg: 'lennän',
      past3sg: 'lensi',
      perfectParticiple: 'lentänyt'
    },
    multipleChoice: ['lennättää', 'leijua', 'liitää', 'lentopalloilla', 'lähteä'] },
  { id: 'att-titta-pa',
    category: 'Verb', swedish: {
      main: 'att titta på',
      forms: { present1sg: 'tittar på', past3sg: 'tittade på', perfectParticiple: 'tittat på' }
    },
    finnish: { main: 'katsoa', synonyms: ['katsella'] },
    forms: {
      present1sg: ['katson', 'katselen'],
      past3sg: ['katsoi', 'katseli'],
      perfectParticiple: ['katsonut', 'katsellut']
    },
    multipleChoice: ['katsastaa', 'katsoutua', 'kuunnella', 'kadota', 'huomata'] },
  // Fler verb, del 2
  { id: 'att-ga',
    category: 'Verb', swedish: {
      main: 'att gå',
      forms: { present1sg: 'går', past3sg: 'gick', perfectParticiple: 'gått' }
    },
    finnish: { main: 'mennä', synonyms: [] },
    forms: {
      present1sg: 'menen',
      past3sg: 'meni',
      perfectParticiple: 'mennyt'
    },
    multipleChoice: ['tulla', 'meinata', 'juosta', 'myydä', 'seistä'] },
  { id: 'att-ligga',
    category: 'Verb', swedish: {
      main: 'att ligga',
      forms: { present1sg: 'ligger', past3sg: 'låg', perfectParticiple: 'legat' }
    },
    finnish: { main: 'maata', synonyms: [] },
    forms: {
      present1sg: 'makaan',
      past3sg: 'makasi',
      perfectParticiple: 'maannut'
    },
    multipleChoice: ['maistaa', 'maksaa', 'istua', 'seisoa', 'nukkua'] },
  { id: 'att-lyssna',
    category: 'Verb', swedish: {
      main: 'att lyssna',
      forms: { present1sg: 'lyssnar', past3sg: 'lyssnade', perfectParticiple: 'lyssnat' }
    },
    finnish: { main: 'kuunnella', synonyms: [] },
    forms: {
      present1sg: 'kuuntelen',
      past3sg: 'kuunteli',
      perfectParticiple: 'kuunnellut'
    },
    multipleChoice: ['kuulla', 'kuulua', 'kuiskata', 'kuvitella', 'katsella'] },
  { id: 'att-hamta',
    category: 'Verb', swedish: {
      main: 'att hämta',
      forms: { present1sg: 'hämtar', past3sg: 'hämtade', perfectParticiple: 'hämtat' }
    },
    finnish: { main: 'hakea', synonyms: ['noutaa'] },
    forms: {
      present1sg: ['haen', 'noudan'],
      past3sg: ['haki', 'nouti'],
      perfectParticiple: ['hakenut', 'noutanut']
    },
    multipleChoice: ['hakata', 'tuoda', 'viedä', 'etsiä', 'halata'] },
  { id: 'att-bara',
    category: 'Verb', swedish: {
      main: 'att bära (en kasse)',
      forms: { present1sg: 'bär', past3sg: 'bar', perfectParticiple: 'burit' }
    },
    finnish: { main: 'kantaa', synonyms: [] },
    forms: {
      present1sg: 'kannan',
      past3sg: 'kantoi',
      perfectParticiple: 'kantanut'
    },
    multipleChoice: ['kannattaa', 'kaataa', 'vetää', 'työntää', 'antaa'] },
  { id: 'att-kasta',
    category: 'Verb', swedish: {
      main: 'att kasta',
      forms: { present1sg: 'kastar', past3sg: 'kastade', perfectParticiple: 'kastat' }
    },
    finnish: { main: 'heittää', synonyms: ['viskata'] },
    forms: {
      present1sg: ['heitän', 'viskaan'],
      past3sg: ['heitti', 'viskasi'],
      perfectParticiple: ['heittänyt', 'viskannut']
    },
    multipleChoice: ['heilua', 'herättää', 'potkaista', 'heiluttaa', 'työntää'] },
  { id: 'att-grata',
    category: 'Verb', swedish: {
      main: 'att gråta',
      forms: { present1sg: 'gråter', past3sg: 'grät', perfectParticiple: 'gråtit' }
    },
    finnish: { main: 'itkeä', synonyms: [] },
    forms: {
      present1sg: 'itken',
      past3sg: 'itki',
      perfectParticiple: 'itkenyt'
    },
    multipleChoice: ['nauraa', 'itää', 'huutaa', 'surra', 'kitkeä'] },
  { id: 'att-do',
    category: 'Verb', swedish: {
      main: 'att dö',
      forms: { present1sg: 'dör', past3sg: 'dog', perfectParticiple: 'dött' }
    },
    finnish: { main: 'kuolla', synonyms: [] },
    forms: {
      present1sg: 'kuolen',
      past3sg: 'kuoli',
      perfectParticiple: 'kuollut'
    },
    multipleChoice: ['kuulla', 'elää', 'tappaa', 'kuluttaa', 'kadota'] },
  { id: 'att-stiga-upp',
    category: 'Verb', swedish: {
      main: 'att stiga upp',
      forms: { present1sg: 'stiger upp', past3sg: 'steg upp', perfectParticiple: 'stigit upp' }
    },
    finnish: { main: 'nousta ylös', synonyms: ['nousta'] },
    forms: {
      present1sg: ['nousen ylös', 'nousen'],
      past3sg: ['nousi ylös', 'nousi'],
      perfectParticiple: ['noussut ylös', 'noussut']
    },
    multipleChoice: ['nostaa', 'herätä', 'laskeutua', 'noutaa', 'istuutua'] },
  { id: 'att-visa',
    category: 'Verb', swedish: {
      main: 'att visa',
      forms: { present1sg: 'visar', past3sg: 'visade', perfectParticiple: 'visat' }
    },
    finnish: { main: 'näyttää', synonyms: [] },
    forms: {
      present1sg: 'näytän',
      past3sg: 'näytti',
      perfectParticiple: 'näyttänyt'
    },
    multipleChoice: ['nähdä', 'näytellä', 'näkyä', 'neuvoa', 'katsoa'] },
  // Fler verb, del 3
  { id: 'att-kyssa',
    category: 'Verb', swedish: {
      main: 'att kyssa',
      forms: { present1sg: 'kysser', past3sg: 'kysste', perfectParticiple: 'kysst' }
    },
    finnish: { main: 'suudella', synonyms: [] },
    forms: { present1sg: 'suutelen', past3sg: 'suuteli', perfectParticiple: 'suudellut' },
    multipleChoice: ['suositella', 'suuttua', 'halata', 'suudelma', 'hymyillä'] },
  { id: 'att-krama',
    category: 'Verb', swedish: {
      main: 'att krama',
      forms: { present1sg: 'kramar', past3sg: 'kramade', perfectParticiple: 'kramat' }
    },
    finnish: { main: 'halata', synonyms: [] },
    forms: { present1sg: 'halaan', past3sg: 'halasi', perfectParticiple: 'halannut' },
    multipleChoice: ['haluta', 'hakata', 'suudella', 'taputtaa', 'halkaista'] },
  { id: 'att-dra',
    category: 'Verb', swedish: {
      main: 'att dra',
      forms: { present1sg: 'drar', past3sg: 'drog', perfectParticiple: 'dragit' }
    },
    finnish: { main: 'vetää', synonyms: [] },
    forms: { present1sg: 'vedän', past3sg: 'veti', perfectParticiple: 'vetänyt' },
    multipleChoice: ['viedä', 'vetäytyä', 'työntää', 'vettyä', 'nostaa'] },
  { id: 'att-knuffa',
    category: 'Verb', swedish: {
      main: 'att knuffa',
      forms: { present1sg: 'knuffar', past3sg: 'knuffade', perfectParticiple: 'knuffat' }
    },
    finnish: { main: 'työntää', synonyms: [] },
    forms: { present1sg: 'työnnän', past3sg: 'työnsi', perfectParticiple: 'työntänyt' },
    multipleChoice: ['työllistää', 'vetää', 'tyytyä', 'potkaista', 'tönäistä'] },
  { id: 'att-sparka',
    category: 'Verb', swedish: {
      main: 'att sparka',
      forms: { present1sg: 'sparkar', past3sg: 'sparkade', perfectParticiple: 'sparkat' }
    },
    finnish: { main: 'potkaista', synonyms: [] },
    forms: { present1sg: 'potkaisen', past3sg: 'potkaisi', perfectParticiple: 'potkaissut' },
    multipleChoice: ['potkia', 'heittää', 'lyödä', 'poiketa', 'astua'] },
  { id: 'att-skara',
    category: 'Verb', swedish: {
      main: 'att skära',
      forms: { present1sg: 'skär', past3sg: 'skar', perfectParticiple: 'skurit' }
    },
    finnish: { main: 'leikata', synonyms: [] },
    forms: { present1sg: 'leikkaan', past3sg: 'leikkasi', perfectParticiple: 'leikannut' },
    multipleChoice: ['leikkiä', 'pilkkoa', 'repiä', 'liikata', 'sahata'] },
  { id: 'att-baka',
    category: 'Verb', swedish: {
      main: 'att baka',
      forms: { present1sg: 'bakar', past3sg: 'bakade', perfectParticiple: 'bakat' }
    },
    finnish: { main: 'leipoa', synonyms: [] },
    forms: { present1sg: 'leivon', past3sg: 'leipoi', perfectParticiple: 'leiponut' },
    multipleChoice: ['leikata', 'keittää', 'paistaa', 'levittää', 'leipoutua'] },
  { id: 'att-mala',
    category: 'Verb', swedish: {
      main: 'att måla',
      forms: { present1sg: 'målar', past3sg: 'målade', perfectParticiple: 'målat' }
    },
    finnish: { main: 'maalata', synonyms: [] },
    forms: { present1sg: 'maalaan', past3sg: 'maalasi', perfectParticiple: 'maalannut' },
    multipleChoice: ['piirtää', 'maalailla', 'maksaa', 'maistaa', 'värjätä'] },
  { id: 'att-rita',
    category: 'Verb', swedish: {
      main: 'att rita',
      forms: { present1sg: 'ritar', past3sg: 'ritade', perfectParticiple: 'ritat' }
    },
    finnish: { main: 'piirtää', synonyms: [] },
    forms: { present1sg: 'piirrän', past3sg: 'piirsi', perfectParticiple: 'piirtänyt' },
    multipleChoice: ['piirittää', 'kirjoittaa', 'maalata', 'siirtää', 'piirtyä'] },
  { id: 'att-stjala',
    category: 'Verb', swedish: {
      main: 'att stjäla',
      forms: { present1sg: 'stjäl', past3sg: 'stal', perfectParticiple: 'stulit' }
    },
    finnish: { main: 'varastaa', synonyms: [] },
    forms: { present1sg: 'varastan', past3sg: 'varasti', perfectParticiple: 'varastanut' },
    multipleChoice: ['varmistaa', 'varata', 'varastoida', 'varustaa', 'ryöstää'] },
  { id: 'att-gomma',
    category: 'Verb', swedish: {
      main: 'att gömma',
      forms: { present1sg: 'gömmer', past3sg: 'gömde', perfectParticiple: 'gömt' }
    },
    finnish: { main: 'piilottaa', synonyms: [] },
    forms: { present1sg: 'piilotan', past3sg: 'piilotti', perfectParticiple: 'piilottanut' },
    multipleChoice: ['piiloutua', 'peittää', 'unohtaa', 'pilata', 'säilyttää'] },
  { id: 'att-tappa-bort',
    category: 'Verb', swedish: {
      main: 'att tappa bort',
      forms: { present1sg: 'tappar bort', past3sg: 'tappade bort', perfectParticiple: 'tappat bort' }
    },
    finnish: { main: 'kadottaa', synonyms: [] },
    forms: { present1sg: 'kadotan', past3sg: 'kadotti', perfectParticiple: 'kadottanut' },
    multipleChoice: ['kadota', 'kaataa', 'löytää', 'kaduttaa', 'unohtaa'] },
  { id: 'att-byta',
    category: 'Verb', swedish: {
      main: 'att byta',
      forms: { present1sg: 'byter', past3sg: 'bytte', perfectParticiple: 'bytt' }
    },
    finnish: { main: 'vaihtaa', synonyms: [] },
    forms: { present1sg: 'vaihdan', past3sg: 'vaihtoi', perfectParticiple: 'vaihtanut' },
    multipleChoice: ['vaihtua', 'vaatia', 'muuttaa', 'vaieta', 'vaihdella'] },
  { id: 'att-mata',
    category: 'Verb', swedish: {
      main: 'att mäta',
      forms: { present1sg: 'mäter', past3sg: 'mätte', perfectParticiple: 'mätt' }
    },
    finnish: { main: 'mitata', synonyms: [] },
    forms: { present1sg: 'mittaan', past3sg: 'mittasi', perfectParticiple: 'mitannut' },
    multipleChoice: ['mitätöidä', 'punnita', 'laskea', 'miettiä', 'mahtua'] },
  { id: 'att-rakna',
    category: 'Verb', swedish: {
      main: 'att räkna',
      forms: { present1sg: 'räknar', past3sg: 'räknade', perfectParticiple: 'räknat' }
    },
    finnish: { main: 'laskea', synonyms: [] },
    forms: { present1sg: 'lasken', past3sg: 'laski', perfectParticiple: 'laskenut' },
    multipleChoice: ['laskeutua', 'lukea', 'laskettaa', 'laskuttaa', 'mitata'] },
  { id: 'att-sy',
    category: 'Verb', swedish: {
      main: 'att sy',
      forms: { present1sg: 'syr', past3sg: 'sydde', perfectParticiple: 'sytt' }
    },
    finnish: { main: 'ommella', synonyms: [] },
    forms: { present1sg: 'ompelen', past3sg: 'ompeli', perfectParticiple: 'ommellut' },
    multipleChoice: ['omistaa', 'neuloa', 'virkata', 'omaksua', 'korjata'] },
  { id: 'att-andas',
    category: 'Verb', swedish: {
      main: 'att andas',
      forms: { present1sg: 'andas', past3sg: 'andades', perfectParticiple: 'andats' }
    },
    finnish: { main: 'hengittää', synonyms: [] },
    forms: { present1sg: 'hengitän', past3sg: 'hengitti', perfectParticiple: 'hengittänyt' },
    multipleChoice: ['hengailla', 'henkiä', 'huokaista', 'haistaa', 'puhaltaa'] },
  { id: 'att-viska',
    category: 'Verb', swedish: {
      main: 'att viska',
      forms: { present1sg: 'viskar', past3sg: 'viskade', perfectParticiple: 'viskat' }
    },
    finnish: { main: 'kuiskata', synonyms: [] },
    forms: { present1sg: 'kuiskaan', past3sg: 'kuiskasi', perfectParticiple: 'kuiskannut' },
    multipleChoice: ['huutaa', 'viskata', 'kuivata', 'kuiskuttaa', 'mumista'] },
  { id: 'att-skrika',
    category: 'Verb', swedish: {
      main: 'att skrika',
      forms: { present1sg: 'skriker', past3sg: 'skrek', perfectParticiple: 'skrikit' }
    },
    finnish: { main: 'huutaa', synonyms: [] },
    forms: { present1sg: 'huudan', past3sg: 'huusi', perfectParticiple: 'huutanut' },
    multipleChoice: ['huuhtoa', 'kuiskata', 'huitoa', 'huokaista', 'laulaa'] },
  { id: 'att-dyka',
    category: 'Verb', swedish: {
      main: 'att dyka',
      forms: { present1sg: 'dyker', past3sg: 'dök', perfectParticiple: 'dykt' }
    },
    finnish: { main: 'sukeltaa', synonyms: [] },
    forms: { present1sg: 'sukellan', past3sg: 'sukelsi', perfectParticiple: 'sukeltanut' },
    multipleChoice: ['sulkea', 'uida', 'sujahtaa', 'soutaa', 'upottaa'] },
  // Fler verb, del 4
  { id: 'att-hanga-upp',
    category: 'Verb', swedish: {
      main: 'att hänga upp',
      forms: { present1sg: 'hänger upp', past3sg: 'hängde upp', perfectParticiple: 'hängt upp' }
    },
    finnish: { main: 'ripustaa', synonyms: [] },
    forms: { present1sg: 'ripustan', past3sg: 'ripusti', perfectParticiple: 'ripustanut' },
    multipleChoice: ['riippua', 'roikkua', 'rapsuttaa', 'asentaa', 'riisua'] },
  { id: 'att-fylla',
    category: 'Verb', swedish: {
      main: 'att fylla',
      forms: { present1sg: 'fyller', past3sg: 'fyllde', perfectParticiple: 'fyllt' }
    },
    finnish: { main: 'täyttää', synonyms: [] },
    forms: { present1sg: 'täytän', past3sg: 'täytti', perfectParticiple: 'täyttänyt' },
    multipleChoice: ['täytyä', 'tyhjentää', 'täydentää', 'kaataa', 'töytäistä'] },
  { id: 'att-tomma',
    category: 'Verb', swedish: {
      main: 'att tömma',
      forms: { present1sg: 'tömmer', past3sg: 'tömde', perfectParticiple: 'tömt' }
    },
    finnish: { main: 'tyhjentää', synonyms: [] },
    forms: { present1sg: 'tyhjennän', past3sg: 'tyhjensi', perfectParticiple: 'tyhjentänyt' },
    multipleChoice: ['täyttää', 'tyhjetä', 'tyhmentää', 'siivota', 'kaataa'] },
  { id: 'att-lyfta',
    category: 'Verb', swedish: {
      main: 'att lyfta',
      forms: { present1sg: 'lyfter', past3sg: 'lyfte', perfectParticiple: 'lyft' }
    },
    finnish: { main: 'nostaa', synonyms: [] },
    forms: { present1sg: 'nostan', past3sg: 'nosti', perfectParticiple: 'nostanut' },
    multipleChoice: ['nousta', 'noutaa', 'kantaa', 'laskea', 'nostattaa'] },
  { id: 'att-grava',
    category: 'Verb', swedish: {
      main: 'att gräva',
      forms: { present1sg: 'gräver', past3sg: 'grävde', perfectParticiple: 'grävt' }
    },
    finnish: { main: 'kaivaa', synonyms: [] },
    forms: { present1sg: 'kaivan', past3sg: 'kaivoi', perfectParticiple: 'kaivanut' },
    multipleChoice: ['kaivata', 'kaataa', 'haudata', 'kaikua', 'kuopia'] },
  { id: 'att-fiska',
    category: 'Verb', swedish: {
      main: 'att fiska',
      forms: { present1sg: 'fiskar', past3sg: 'fiskade', perfectParticiple: 'fiskat' }
    },
    finnish: { main: 'kalastaa', synonyms: [] },
    forms: { present1sg: 'kalastan', past3sg: 'kalasti', perfectParticiple: 'kalastanut' },
    multipleChoice: ['kalistaa', 'metsästää', 'sukeltaa', 'soutaa', 'kalastella'] },
  { id: 'att-jaga',
    category: 'Verb', swedish: {
      main: 'att jaga',
      forms: { present1sg: 'jagar', past3sg: 'jagade', perfectParticiple: 'jagat' }
    },
    finnish: { main: 'metsästää', synonyms: [] },
    forms: { present1sg: 'metsästän', past3sg: 'metsästi', perfectParticiple: 'metsästänyt' },
    multipleChoice: ['kalastaa', 'menestyä', 'ampua', 'jahdata', 'metelöidä'] },
  { id: 'att-gissa',
    category: 'Verb', swedish: {
      main: 'att gissa',
      forms: { present1sg: 'gissar', past3sg: 'gissade', perfectParticiple: 'gissat' }
    },
    finnish: { main: 'arvata', synonyms: [] },
    forms: { present1sg: 'arvaan', past3sg: 'arvasi', perfectParticiple: 'arvannut' },
    multipleChoice: ['arvioida', 'arvostaa', 'luulla', 'tietää', 'arpoa'] },
  { id: 'att-lasa-dorr',
    category: 'Verb', swedish: {
      main: 'att låsa (en dörr)',
      forms: { present1sg: 'låser', past3sg: 'låste', perfectParticiple: 'låst' }
    },
    finnish: { main: 'lukita', synonyms: [] },
    forms: { present1sg: 'lukitsen', past3sg: 'lukitsi', perfectParticiple: 'lukinnut' },
    multipleChoice: ['lukea', 'sulkea', 'avata', 'lukkiutua', 'liittää'] },
  { id: 'att-tanda',
    category: 'Verb', swedish: {
      main: 'att tända',
      forms: { present1sg: 'tänder', past3sg: 'tände', perfectParticiple: 'tänt' }
    },
    finnish: { main: 'sytyttää', synonyms: [] },
    forms: { present1sg: 'sytytän', past3sg: 'sytytti', perfectParticiple: 'sytyttänyt' },
    multipleChoice: ['syttyä', 'sammuttaa', 'synnyttää', 'polttaa', 'syyttää'] },
];
