export const vocabulary = [
  // Använd svenskt slug-ID "att-vara"
  // Använd infinitiv på svenska i grundformen ("att...")
  // Lägg till ett ord om betydelsen blir tvetydig på svenska (t.ex. "att sänka" -> "att sänka priset")
  // Lägg till eventuella vanliga synonymer på finska
  // Varje ord ska ha 5 multiple choice (varav appen väljer 2), som ska vara liknande ordet antingen i semantik eller stavning
  // impersonal: true på verb som "att regna" så böjs det till "det regnar" istället för "han regnar"
  // transitive: true om det finska verbet (main) kan ta ett direkt objekt
  // partitive: true om objektet normalt alltid står i partitiv (t.ex. "rakastan sinua")
  // subjects: ID på 0–3 substantiv i ordlistan som naturligt kan utföra verbet (för fraser som "läraren undervisar"). Tom lista om inget passar bra
  // objects: ID på substantiv i ordlistan som naturligt kan vara objekt. 1–3 st, tom lista om verbet inte är transitivt
  // Grundverb
  { id: 'att-vara',
    category: 'Verb', swedish: {
      main: 'att vara',
      forms: { present1sg: 'är', past3sg: 'var', perfectParticiple: 'varit' }
    },
    finnish: { main: 'olla', synonyms: [] },
    forms: { present1sg: 'olen', past3sg: 'oli', perfectParticiple: 'ollut' },
    multipleChoice: ['ottaa', 'olettaa', 'elää', 'odottaa', 'pysyä'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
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
    multipleChoice: ['onnistua', 'ostaa', 'omaksua', 'lainata', 'saada'],
    transitive: true,
    partitive: false,
    subjects: ['en-bonde', 'ett-foretag', 'en-familj'],
    objects: ['en-bil', 'ett-hus', 'en-hund'] },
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
    multipleChoice: ['nähdä', 'tietää', 'käydä', 'tuoda', 'yrittää'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-arbetare', 'en-elev'],
    objects: ['ett-misstag', 'ett-arbete', 'en-uppgift'] },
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
    multipleChoice: ['saattaa', 'saapua', 'antaa', 'soittaa', 'sataa'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-student', 'en-patient'],
    objects: ['en-present', 'ett-brev', 'ett-jobb'] },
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
    multipleChoice: ['aloittaa', 'unohtaa', 'myöhästyä', 'tuntua', 'jäähdyttää'],
    transitive: false,
    partitive: false,
    subjects: ['en-student', 'en-elev'],
    objects: [] },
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
    multipleChoice: ['voittaa', 'voidella', 'vaatia', 'täytyä', 'yrittää'],
    transitive: false,
    partitive: false,
    subjects: ['en-patient', 'en-mormor', 'en-pensionar'],
    objects: [] },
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
    multipleChoice: ['halata', 'hakata', 'toivoa', 'tarvita', 'harkita'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-kund', 'en-hund'],
    objects: ['kaffe', 'en-paus', 'en-glass'] },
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
    multipleChoice: ['juosta', 'kääntää', 'kävästä', 'seistä', 'ryömiä'],
    transitive: false,
    partitive: false,
    subjects: ['en-pensionar', 'en-familj', 'en-mormor'],
    objects: [] },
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
    multipleChoice: ['tuoda', 'tuulla', 'mennä', 'palata', 'lähteä'],
    transitive: false,
    partitive: false,
    subjects: ['en-gast', 'en-buss', 'ett-tag'],
    objects: [] },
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
    multipleChoice: ['juoda', 'juontaa', 'hypätä', 'kävellä', 'juhlia'],
    transitive: true,
    partitive: false,
    subjects: ['en-lopare', 'en-hund', 'en-hast'],
    objects: [] },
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
    multipleChoice: ['näyttää', 'nauttia', 'kuulla', 'tehdä', 'huomata'],
    transitive: true,
    partitive: false,
    subjects: ['en-uggla', 'en-forare'],
    objects: ['en-film', 'ett-berg', 'en-solnedgang'] },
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
    multipleChoice: ['kuunnella', 'kuulua', 'kuolla', 'kuluttaa', 'huutaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-hund', 'en-hare'],
    objects: ['ett-skamt', 'en-rost', 'musik'] },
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
    multipleChoice: ['tuntea', 'taitaa', 'kysyä', 'tiedustella', 'unohtaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare', 'en-mamma', 'en-chef'],
    objects: ['ett-svar', 'en-adress', 'ett-namn'] },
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
    multipleChoice: ['aloittaa', 'ajaa', 'aavistaa', 'uneksia', 'uskoa'],
    transitive: true,
    partitive: true,
    subjects: ['en-student', 'en-manniska'],
    objects: ['en-ide', 'en-framtid', 'ett-problem'] },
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
    multipleChoice: ['sanella', 'soittaa', 'kysyä', 'kuulla', 'sataa'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-chef', 'en-larare'],
    objects: ['ett-ord', 'en-mening', 'ett-namn'] },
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
    multipleChoice: ['puhaltaa', 'puhdistaa', 'kertoa', 'kuiskata', 'huutaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-talare', 'en-larare', 'ett-barn'],
    objects: ['ett-sprak'] },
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
    multipleChoice: ['vastata', 'pyytää', 'kylpeä', 'kyetä', 'kertoa'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'en-student', 'en-polis'],
    objects: ['ett-pris', 'ett-rad', 'en-adress'] },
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
    multipleChoice: ['lukita', 'kirjoittaa', 'laskea', 'lukeutua', 'puhua'],
    transitive: true,
    partitive: false,
    subjects: ['en-student', 'ett-barn', 'en-mormor'],
    objects: ['en-bok', 'en-dagstidning', 'ett-brev'] },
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
    multipleChoice: ['kirjautua', 'lukea', 'piirtää', 'kirjailla', 'kertoa'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'en-student'],
    objects: ['ett-brev', 'en-text', 'en-mening'] },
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
    multipleChoice: ['syöttää', 'juoda', 'syöstä', 'lyödä', 'syttyä'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-hast', 'en-gris'],
    objects: ['ett-apple', 'en-soppa', 'en-smorgas'] },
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
    multipleChoice: ['juosta', 'syödä', 'juottaa', 'juontaa', 'uida'],
    transitive: true,
    partitive: false,
    subjects: ['en-katt', 'en-hund', 'en-gast'],
    objects: ['vatten', 'kaffe', 'mjolk'] },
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
    multipleChoice: ['nukahtaa', 'levätä', 'nousta', 'nauraa', 'uneksia'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-katt', 'en-bjorn'],
    objects: [] },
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
    multipleChoice: ['kuolla', 'herätä', 'asua', 'erota', 'eläköityä'],
    transitive: false,
    partitive: false,
    subjects: ['en-manniska', 'ett-djur', 'ett-trad'],
    objects: [] },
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
    multipleChoice: ['työntää', 'tyytyä', 'harjoitella', 'opiskella', 'levätä'],
    transitive: false,
    partitive: false,
    subjects: ['en-arbetare', 'en-lakare', 'en-bonde'],
    objects: [] },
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
    multipleChoice: ['antaa', 'odottaa', 'ostaa', 'otella', 'tuoda'],
    transitive: true,
    partitive: false,
    subjects: ['en-gast', 'ett-barn', 'en-kund'],
    objects: ['en-buss', 'en-paus', 'en-taxi'] },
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
    multipleChoice: ['ottaa', 'ajaa', 'auttaa', 'ansaita', 'lainata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mormor', 'en-pappa', 'en-larare'],
    objects: ['en-present', 'ett-rad', 'ett-besked'] },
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
    multipleChoice: ['myydä', 'ottaa', 'osata', 'osoittaa', 'maksaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-familj', 'en-mamma'],
    objects: ['en-biljett', 'ett-brod', 'en-bil'] },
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
    multipleChoice: ['lyödä', 'etsiä', 'löysätä', 'kadottaa', 'lähettää'],
    transitive: true,
    partitive: false,
    subjects: ['en-polis', 'en-hund', 'ett-barn'],
    objects: ['en-nyckel', 'en-planbok', 'en-svamp'] },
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
    multipleChoice: ['antaa', 'aueta', 'ajaa', 'pelastaa', 'neuvoa'],
    transitive: true,
    partitive: true,
    subjects: ['en-granne', 'en-brandman', 'en-sjukskoterska'],
    objects: ['en-granne', 'ett-barn', 'en-van'] },
  { id: 'att-borja',
    category: 'Verb', swedish: {
      main: 'att börja',
      forms: { present1sg: 'börjar', past3sg: 'började', perfectParticiple: 'börjat' }
    },
    finnish: { main: 'aloittaa', synonyms: [] },
    forms: {
      present1sg: 'aloitan',
      past3sg: 'aloitti',
      perfectParticiple: 'aloittanut'
    },
    multipleChoice: ['lopettaa', 'avata', 'jatkaa', 'alittaa', 'aiheuttaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-film', 'en-kurs', 'en-lektion'],
    objects: ['ett-jobb', 'en-kurs', 'en-lektion'] },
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
    multipleChoice: ['astua', 'asettua', 'elää', 'muuttaa', 'istua'],
    transitive: false,
    partitive: false,
    subjects: ['en-familj', 'en-student', 'en-pensionar'],
    objects: [] },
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
    multipleChoice: ['leipoa', 'syödä', 'kattaa', 'laittaa pöytää', 'tiskata'],
    transitive: false,
    partitive: false,
    subjects: ['en-kock', 'en-pappa', 'en-mormor'],
    objects: [] },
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
    multipleChoice: ['siirtää', 'pestä', 'järjestää', 'siivilöidä', 'lakata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-pappa', 'en-student'],
    objects: ['ett-rum', 'ett-kok', 'en-lagenhet'] },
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
    multipleChoice: ['pyyhkiä', 'pyykätä', 'pestautua', 'päästä', 'kuivata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-pappa'],
    objects: ['en-bil', 'en-skjorta', 'har'] },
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
    multipleChoice: ['kylpeä', 'uida', 'pestä hampaat', 'käydä saunassa', 'suihkuttaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-lopare', 'en-pojke', 'en-flicka'],
    objects: [] },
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
    multipleChoice: ['istuttaa', 'istuutua', 'seistä', 'maata', 'asua'],
    transitive: false,
    partitive: false,
    subjects: ['en-katt', 'en-gast', 'en-fagel'],
    objects: [] },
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
    multipleChoice: ['nousta', 'istua', 'pysäyttää', 'seisauttaa', 'siistiä'],
    transitive: false,
    partitive: false,
    subjects: ['en-soldat', 'en-buss', 'ett-hus'],
    objects: [] },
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
    multipleChoice: ['matkia', 'muuttaa', 'lentää', 'lähteä', 'maksaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-familj', 'en-pensionar', 'en-student'],
    objects: [] },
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
    multipleChoice: ['ajatella', 'ajautua', 'juosta', 'kuluttaa', 'ajoittaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-forare', 'en-pappa', 'en-mamma'],
    objects: ['en-bil', 'en-lastbil', 'en-motorcykel'] },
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
    multipleChoice: ['soutaa', 'sukeltaa', 'kylpeä', 'uittaa', 'imeä'],
    transitive: false,
    partitive: false,
    subjects: ['en-fisk', 'en-anka', 'en-val'],
    objects: [] },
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
    multipleChoice: ['vastustaa', 'vaatia', 'kysyä', 'vastaanottaa', 'varata'],
    transitive: false,
    partitive: false,
    subjects: ['en-elev', 'en-larare', 'en-student'],
    objects: [] },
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
    multipleChoice: ['soitattaa', 'sanoa', 'soutaa', 'lähettää', 'soveltaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-mamma', 'en-chef', 'en-kund'],
    objects: [] },
  { id: 'att-spela-instrument',
    category: 'Verb',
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
    multipleChoice: ['soitattaa', 'laulaa', 'kuunnella', 'harjoitella', 'säestää'],
    transitive: true,
    partitive: true,
    subjects: ['en-larare', 'ett-barn', 'en-elev'],
    objects: ['ett-piano', 'en-gitarr'] },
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
    multipleChoice: ['nauraa', 'hyräillä', 'hymistä', 'itkeä', 'virnistellä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-brud', 'en-forsaljare'],
    objects: [] },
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
    multipleChoice: ['nauhoittaa', 'hymyillä', 'itkeä', 'naurattaa', 'nauttia'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-flicka', 'en-pojke'],
    objects: [] },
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
    multipleChoice: ['avautua', 'sulkea', 'auttaa', 'arvata', 'aloittaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-butik', 'en-forsaljare', 'ett-museum'],
    objects: ['en-dorr', 'ett-fonster', 'en-flaska'] },
  { id: 'att-stanga',
    category: 'Verb', swedish: {
      main: 'att stänga',
      forms: { present1sg: 'stänger', past3sg: 'stängde', perfectParticiple: 'stängt' }
    },
    finnish: { main: 'sulkea', synonyms: [] },
    forms: {
      present1sg: ['suljen'],
      past3sg: ['sulki'],
      perfectParticiple: ['sulkenut']
    },
    multipleChoice: ['sulaa', 'solmia', 'avata', 'lukea', 'särkeä'],
    transitive: true,
    partitive: false,
    subjects: ['en-butik', 'ett-bibliotek', 'en-restaurang'],
    objects: ['en-dorr', 'ett-fonster', 'en-butik'] },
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
    multipleChoice: ['esitellä', 'löytää', 'estää', 'kysellä', 'itkeä'],
    transitive: true,
    partitive: true,
    subjects: ['en-polis', 'en-hund', 'en-mamma'],
    objects: ['en-nyckel', 'ett-jobb', 'en-losning'] },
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
    multipleChoice: ['odotuttaa', 'ottaa', 'unohtaa', 'ehdottaa', 'viipyä'],
    transitive: true,
    partitive: true,
    subjects: ['en-patient', 'en-kund', 'en-taxi'],
    objects: ['en-buss', 'ett-tag', 'en-gast'] },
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
    multipleChoice: ['unelmoida', 'muistaa', 'ujostella', 'kadottaa', 'uhrata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mormor', 'en-elev', 'en-student'],
    objects: ['en-nyckel', 'ett-paraply', 'en-fodelsedag'] },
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
    multipleChoice: ['muistuttaa', 'mainita', 'unohtaa', 'muistuttua', 'mustaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-mormor', 'en-mamma', 'en-elefant'],
    objects: ['ett-namn', 'en-adress', 'ett-nummer'] },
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
    multipleChoice: ['hyväksyä', 'epäillä', 'muistaa', 'oppia', 'yrittää'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'en-larare', 'ett-barn'],
    objects: ['en-fraga', 'en-instruktion', 'ett-sprak'] },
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
    multipleChoice: ['opettaa', 'harjoitella', 'osata', 'lukea', 'opiskella'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-elev', 'en-student'],
    objects: ['ett-sprak', 'ett-yrke', 'ett-ord'] },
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
    multipleChoice: ['oppia', 'ohjata', 'neuvoa', 'opiskella', 'harjoittaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare'],
    objects: ['en-elev', 'en-student', 'ett-barn'] },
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
    multipleChoice: ['haluta', 'vaatia', 'täytyä', 'tarjota', 'tarkoittaa'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-patient', 'en-vaxt'],
    objects: ['pengar', 'en-paus', 'en-karta'] },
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
    multipleChoice: ['onnistua', 'harjoitella', 'vaatia', 'erehtyä', 'aloittaa'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-student', 'en-lopare'],
    objects: [] },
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
    multipleChoice: ['yrittää', 'epäonnistua', 'onnitella', 'selvitä', 'saavuttaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-student', 'en-klattrare', 'ett-foretag'],
    objects: [] },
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
    multipleChoice: ['vaihtaa', 'hylätä', 'päättää', 'varata', 'haluta'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-chef', 'en-student'],
    objects: ['en-farg', 'en-bok', 'en-klanning'] },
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
    multipleChoice: ['ansaita', 'ostaa', 'myydä', 'lainata', 'säästää'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-gast', 'en-pappa'],
    objects: ['en-rakning', 'en-faktura', 'ett-pris'] },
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
    multipleChoice: ['ostaa', 'maksaa', 'vaihtaa', 'lahjoittaa', 'vuokrata'],
    transitive: true,
    partitive: false,
    subjects: ['en-forsaljare', 'en-butik', 'en-bonde'],
    objects: ['en-bil', 'en-biljett', 'en-lagenhet'] },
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
    multipleChoice: ['rakentaa', 'rikkoa', 'huoltaa', 'muuttaa', 'parantaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'en-pappa', 'en-granne'],
    objects: ['en-cykel', 'en-bil', 'en-tvattmaskin'] },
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
    multipleChoice: ['pelätä', 'toivoa', 'ihmetellä', 'välittää', 'valittaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-mamma', 'en-foralder', 'en-mormor'],
    objects: [] },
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
    multipleChoice: ['tietää', 'tunnistaa', 'koskea', 'haistaa', 'muistaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-patient', 'en-manniska'],
    objects: ['en-doft', 'en-granne', 'en-person'] },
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
    multipleChoice: ['vihata', 'haluta', 'ihastua', 'kaivata', 'pitää'],
    transitive: true,
    partitive: true,
    subjects: ['en-mamma', 'en-pappa', 'en-mormor'],
    objects: ['en-familj', 'en-mamma', 'musik'] },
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
    multipleChoice: ['rakastaa', 'valittaa', 'pelätä', 'vältellä', 'suuttua'],
    transitive: true,
    partitive: true,
    subjects: ['en-katt', 'en-tonaring'],
    objects: ['regn', 'en-mygga', 'vinter'] },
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
    multipleChoice: ['aloittaa', 'lopettaa', 'edetä', 'odottaa', 'toistaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-resa', 'ett-mote', 'en-fest'],
    objects: ['ett-arbete', 'en-resa', 'en-promenad'] },
  { id: 'att-sluta-transitiv',
    category: 'Verb', swedish: {
      main: 'att sluta (något)',
      forms: { present1sg: 'slutar', past3sg: 'slutade', perfectParticiple: 'slutat' }
    },
    finnish: { main: 'lopettaa', synonyms: ['päättää'] },
    forms: {
      present1sg: ['lopetan', 'päätän'],
      past3sg: ['lopetti', 'päätti'],
      perfectParticiple: ['lopettanut', 'päättänyt']
    },
    multipleChoice: ['jatkaa', 'aloittaa', 'luopua', 'sulkea', 'päätyä'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare'],
    objects: ['en-lektion', 'ett-arbete', 'ett-mote'] },
    {
    id: 'att-sluta-intransitiv',
    category: 'Verb',
    swedish: {
      main: 'att sluta',
      forms: { present1sg: 'slutar', past3sg: 'slutade', perfectParticiple: 'slutat' }
    },
    finnish: { main: 'loppua', synonyms: ['päättyä'] },
    forms: {
      present1sg: ['lopun', 'päätyn'],
      past3sg: ['loppui', 'päättyi'],
      perfectParticiple: ['loppunut', 'päättynyt']
    },
    multipleChoice: ['jatkua', 'alkaa', 'luopua', 'sulkeutua', 'päätyä'],
    transitive: false,
    partitive: false,
    subjects: ['en-lektion', 'en-film', 'en-sang-musik'],
    objects: []
  },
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
    multipleChoice: ['matkustaa', 'asua', 'siirtyä', 'vaihtaa', 'kuljettaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-familj', 'en-student', 'en-granne'],
    objects: ['en-stol', 'ett-bord', 'en-soffa'] },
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
    multipleChoice: ['tuulla', 'lumeta', 'paistaa', 'kastella', 'myrskytä'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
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
    multipleChoice: ['nukkua', 'nousta', 'nukahtaa', 'levätä', 'uneksia'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-bjorn', 'en-tonaring'],
    objects: [] },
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
    multipleChoice: ['saapua', 'palata', 'lähestyä', 'mennä', 'luopua'],
    transitive: true,
    partitive: false,
    subjects: ['ett-tag', 'en-buss', 'en-gast'],
    objects: ['ett-meddelande', 'en-vaska', 'ett-hem'] },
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
    multipleChoice: ['lähteä', 'saapua', 'palauttaa', 'matkustaa', 'kiertää'],
    transitive: false,
    partitive: false,
    subjects: ['en-soldat', 'en-fagel', 'en-familj'],
    objects: [] },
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
    multipleChoice: ['lähteä', 'palata', 'saattaa', 'sataa', 'matkustaa'],
    transitive: false,
    partitive: false,
    subjects: ['ett-tag', 'ett-flygplan', 'en-gast'],
    objects: [] },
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
    multipleChoice: ['kompastua', 'pudota', 'liukastua', 'katua', 'laskeutua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-cykel', 'ett-trad'],
    objects: [] },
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
    multipleChoice: ['juosta', 'hyppiä', 'sukeltaa', 'kävellä', 'lentää'],
    transitive: false,
    partitive: false,
    subjects: ['en-hare', 'en-groda', 'en-katt'],
    objects: [] },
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
    multipleChoice: ['laskeutua', 'kiirehtiä', 'kaatua', 'hypätä', 'ryömiä'],
    transitive: false,
    partitive: false,
    subjects: ['en-katt', 'en-ekorre', 'en-klattrare'],
    objects: [] },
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
    multipleChoice: ['sanoa', 'kysyä', 'selittää', 'kerätä', 'kuulla'],
    transitive: true,
    partitive: false,
    subjects: ['en-mormor', 'en-larare', 'en-pappa'],
    objects: ['ett-skamt', 'en-nyhet', 'ett-minne'] },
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
    multipleChoice: ['selvittää', 'kertoa', 'ymmärtää', 'epäillä', 'väittää'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare', 'en-lakare', 'en-polis'],
    objects: ['en-ekvation', 'ett-problem', 'en-situation'] },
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
    multipleChoice: ['kysyä', 'vastata', 'antaa', 'myydä', 'vaatia'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-kund', 'en-granne'],
    objects: ['ett-rad', 'en-paus', 'pengar'] },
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
    multipleChoice: ['luottaa', 'uhata', 'väittää', 'valehdella', 'arvata'],
    transitive: true,
    partitive: false,
    subjects: ['en-pappa', 'en-mamma', 'en-chef'],
    objects: ['en-present', 'en-glass'] },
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
    multipleChoice: ['kiirehtiä', 'pyytää', 'anteeksi', 'onnitella', 'kehua'],
    transitive: true,
    partitive: true,
    subjects: ['en-gast', 'en-kund', 'en-brud'],
    objects: ['en-lakare', 'en-granne', 'en-talare'] },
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
    multipleChoice: ['kieltäytyä', 'tavata', 'saapua', 'kuljettaa', 'viedä'],
    transitive: true,
    partitive: false,
    subjects: ['en-granne', 'en-familj', 'en-brud'],
    objects: ['en-gast', 'en-kusin', 'en-kollega'] },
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
    multipleChoice: ['vastaanottaa', 'tuoda', 'löytää', 'lähestyä', 'soittaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'ett-foretag', 'en-mormor'],
    objects: ['ett-brev', 'ett-paket', 'ett-meddelande'] },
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
    multipleChoice: ['omistaa', 'antaa', 'maksaa', 'laatia', 'vuokrata'],
    transitive: true,
    partitive: false,
    subjects: ['en-student', 'ett-bibliotek', 'en-granne'],
    objects: ['en-bok', 'pengar', 'en-penna'] },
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
    multipleChoice: ['ostaa', 'myydä', 'lainata', 'omistaa', 'maksaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-student', 'en-familj', 'ett-foretag'],
    objects: ['en-lagenhet', 'en-stuga', 'en-cykel'] },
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
    multipleChoice: ['korjata', 'rikkoa', 'purkaa', 'valmistaa', 'suunnitella'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'en-fagel', 'en-pappa'],
    objects: ['ett-hus', 'en-bro', 'en-mur'] },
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
    multipleChoice: ['korjata', 'rakentaa', 'riidellä', 'sulkea', 'avata'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-valp'],
    objects: ['ett-fonster', 'ett-glas', 'en-leksak'] },
  { id: 'att-spara',
    category: 'Verb', swedish: {
      main: 'att spara',
      forms: { present1sg: 'sparar', past3sg: 'sparade', perfectParticiple: 'sparat' }
    },
    finnish: { main: 'säästää', synonyms: [] },
    forms: {
      present1sg: 'säästän',
      past3sg: 'säästi',
      perfectParticiple: 'säästänyt'
    },
    multipleChoice: ['tuhlata', 'maksaa', 'ansaita', 'säädellä', 'lainata'],
    transitive: true,
    partitive: false,
    subjects: ['en-familj', 'en-student', 'en-pensionar'],
    objects: ['pengar'] },
  { id: 'att-tjana',
    category: 'Verb', swedish: {
      main: 'att tjäna',
      forms: { present1sg: 'tjänar', past3sg: 'tjänade', perfectParticiple: 'tjänat' }
    },
    finnish: { main: 'ansaita', synonyms: ['tienata'] },
    forms: {
      present1sg: ['ansaitsen', 'tienaan'],
      past3sg: ['ansaitsi', 'tienasi'],
      perfectParticiple: ['ansainnut', 'tienannut']
    },
    multipleChoice: ['maksaa', 'säästää', 'tuhlata', 'lainata', 'myydä'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'en-forsaljare', 'ett-foretag'],
    objects: ['pengar'] },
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
    multipleChoice: ['päättää', 'järjestää', 'unohtaa', 'suoriutua', 'yrittää'],
    transitive: true,
    partitive: false,
    subjects: ['en-chef', 'en-familj', 'en-brud'],
    objects: ['en-resa', 'en-fest', 'en-framtid'] },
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
    multipleChoice: ['valita', 'epäillä', 'suunnitella', 'lopettaa', 'muistaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-chef', 'en-foralder', 'en-kung'],
    objects: ['en-tidpunkt', 'ett-pris', 'en-plats'] },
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
    multipleChoice: ['haluta', 'pelätä', 'uskoa', 'odottaa', 'toimia'],
    transitive: true,
    partitive: true,
    subjects: ['en-patient', 'en-familj', 'en-student'],
    objects: ['en-losning', 'en-present', 'sommar'] },
  { id: 'att-vara-radd',
    category: 'Verb', swedish: {
      main: 'att vara rädd för',
      forms: { present1sg: 'är rädd för', past3sg: 'var rädd för', perfectParticiple: 'varit rädd för' }
    },
    finnish: { main: 'pelätä', synonyms: [] },
    forms: {
      present1sg: ['pelkään'],
      past3sg: ['pelkäsi'],
      perfectParticiple: ['pelännyt']
    },
    multipleChoice: ['huolehtia', 'vihata', 'rohkaista', 'hävetä', 'ihmetellä'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-hare', 'en-mus'],
    objects: ['en-spindel', 'en-orm', 'en-varg'] },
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
    multipleChoice: ['tietää', 'epäillä', 'toivoa', 'uneksia', 'kuulla'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-polis'],
    objects: ['ett-besked', 'en-forklaring', 'en-nyhet'] },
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
    multipleChoice: ['uskoa', 'ymmärtää', 'luottaa', 'tietää', 'kyseenalaistaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-polis', 'en-chef'],
    objects: ['ett-svar', 'en-slutsats', 'en-forklaring'] },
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
    multipleChoice: ['oppia', 'opettaa', 'työskennellä', 'lukea', 'harjoitella'],
    transitive: true,
    partitive: true,
    subjects: ['en-student'],
    objects: ['ett-sprak', 'en-karta', 'en-text'] },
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
    multipleChoice: ['opiskella', 'levätä', 'juosta', 'yrittää', 'onnistua'],
    transitive: true,
    partitive: true,
    subjects: ['en-lopare', 'en-soldat', 'en-klattrare'],
    objects: ['en-muskel', 'en-hund', 'klattring'] },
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
    multipleChoice: ['nukkua', 'herätä', 'työskennellä', 'istua', 'rentoutua'],
    transitive: false,
    partitive: false,
    subjects: ['en-patient', 'en-arbetare', 'en-pensionar'],
    objects: [] },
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
    multipleChoice: ['lumia', 'tuulla', 'paistaa', 'jäätyä', 'sulaa'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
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
    multipleChoice: ['sataa', 'lumeta', 'puhua', 'paistaa', 'huutaa'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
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
    multipleChoice: ['riisuutua', 'peseytyä', 'pakata', 'kääriytyä', 'valmistautua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-brud', 'en-brandman'],
    objects: [] },
  // Fler verb
  { id: 'att-klattra-allmant',
    category: 'Verb', swedish: {
      main: 'att klättra',
      forms: { present1sg: 'klättrar', past3sg: 'klättrade', perfectParticiple: 'klättrat' }
    },
    finnish: { main: 'kiipeillä', synonyms: [] },
    forms: {
      present1sg: 'kiipeilen',
      past3sg: 'kiipeili',
      perfectParticiple: 'kiipeillyt'
    },
    multipleChoice: ['kiirehtiä', 'pyöriä', 'keinua', 'roikkua', 'ryömiä'],
    transitive: false,
    partitive: false,
    subjects: ['en-man', 'ett-barn', 'en-ekorre'],
    objects: [] },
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
    multipleChoice: ['varastaa', 'varustaa', 'varoittaa', 'vahvistaa', 'valmistaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-klattrare'],
    objects: ['en-klattrare', 'ett-rep'] },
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
    multipleChoice: ['pudottaa', 'kaatua', 'pudistaa', 'laskeutua', 'puhdistaa'],
    transitive: false,
    partitive: false,
    subjects: ['ett-blad', 'ett-apple', 'en-sten'],
    objects: [] },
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
    multipleChoice: ['tanssittaa', 'laulaa', 'hyppiä', 'taistella', 'keinua'],
    transitive: true,
    partitive: false,
    subjects: ['en-brud', 'en-flicka', 'ett-par'],
    objects: [] },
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
    multipleChoice: ['lausua', 'soittaa', 'huutaa', 'hyräillä', 'laueta'],
    transitive: true,
    partitive: false,
    subjects: ['en-fagel', 'ett-barn', 'en-pappa'],
    objects: ['en-sang-musik', 'en-lat'] },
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
    multipleChoice: ['pyöriä', 'pyörittää', 'hiihtää', 'luistella', 'pyörtyä'],
    transitive: false,
    partitive: false,
    subjects: ['en-pojke', 'en-flicka', 'en-student'],
    objects: [] },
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
    multipleChoice: ['voidella', 'soittaa', 'hävitä', 'onnistua', 'vaihtaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-lopare', 'en-klattrare'],
    objects: ['en-tavling', 'ett-val', 'ett-spel'] },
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
    multipleChoice: ['hävetä', 'hävittää', 'voittaa', 'kadottaa', 'häiritä'],
    transitive: true,
    partitive: false,
    subjects: ['en-lopare', 'en-kung'],
    objects: ['ett-spel', 'en-tavling', 'ett-val'] },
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
    multipleChoice: ['lennättää', 'leijua', 'liitää', 'lentopalloilla', 'lähteä'],
    transitive: false,
    partitive: false,
    subjects: ['en-fagel', 'ett-flygplan', 'ett-bi'],
    objects: [] },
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
    multipleChoice: ['katsastaa', 'katsoutua', 'kuunnella', 'kadota', 'huomata'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-familj', 'en-gast'],
    objects: ['en-film', 'en-tavla', 'ett-foto'] },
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
    multipleChoice: ['tulla', 'meinata', 'juosta', 'myydä', 'seistä'],
    transitive: false,
    partitive: false,
    subjects: ['en-elev', 'ett-barn', 'en-man'],
    objects: [] },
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
    multipleChoice: ['maistaa', 'maksaa', 'istua', 'seisoa', 'nukkua'],
    transitive: false,
    partitive: false,
    subjects: ['en-katt', 'en-patient', 'en-hund'],
    objects: [] },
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
    multipleChoice: ['kuulla', 'kuulua', 'kuiskata', 'kuvitella', 'katsella'],
    transitive: true,
    partitive: true,
    subjects: ['en-elev', 'ett-barn', 'en-patient'],
    objects: ['musik', 'en-lat', 'en-talare'] },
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
    multipleChoice: ['hakata', 'tuoda', 'viedä', 'etsiä', 'halata'],
    transitive: true,
    partitive: false,
    subjects: ['en-pappa', 'en-mamma', 'en-taxi'],
    objects: ['en-vaska', 'ett-paket', 'ett-barn'] },
  { id: 'att-bara',
    category: 'Verb', swedish: {
      main: 'att bära',
      forms: { present1sg: 'bär', past3sg: 'bar', perfectParticiple: 'burit' }
    },
    finnish: { main: 'kantaa', synonyms: [] },
    forms: {
      present1sg: 'kannan',
      past3sg: 'kantoi',
      perfectParticiple: 'kantanut'
    },
    multipleChoice: ['kannattaa', 'kaataa', 'vetää', 'työntää', 'antaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-arbetare', 'en-asna'],
    objects: ['en-vaska', 'en-korg', 'en-resvaska'] },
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
    multipleChoice: ['heilua', 'herättää', 'potkaista', 'heiluttaa', 'työntää'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-pojke', 'en-flicka'],
    objects: ['en-boll', 'en-sten', 'en-pinne'] },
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
    multipleChoice: ['nauraa', 'itää', 'huutaa', 'surra', 'kitkeä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-flicka', 'en-pojke'],
    objects: [] },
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
    multipleChoice: ['kuulla', 'elää', 'tappaa', 'kuluttaa', 'kadota'],
    transitive: false,
    partitive: false,
    subjects: ['en-blomma', 'ett-trad', 'en-fisk'],
    objects: [] },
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
    multipleChoice: ['nostaa', 'herätä', 'laskeutua', 'noutaa', 'istuutua'],
    transitive: false,
    partitive: false,
    subjects: ['en-bonde', 'en-pensionar', 'en-elev'],
    objects: [] },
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
    multipleChoice: ['nähdä', 'näytellä', 'näkyä', 'neuvoa', 'katsoa'],
    transitive: true,
    partitive: false,
    subjects: ['en-forsaljare', 'en-larare', 'en-karta'],
    objects: ['en-bild', 'en-karta', 'ett-pass'] },
  // Fler verb, del 3
  { id: 'att-kyssa',
    category: 'Verb', swedish: {
      main: 'att kyssa',
      forms: { present1sg: 'kysser', past3sg: 'kysste', perfectParticiple: 'kysst' }
    },
    finnish: { main: 'suudella', synonyms: [] },
    forms: { present1sg: 'suutelen', past3sg: 'suuteli', perfectParticiple: 'suudellut' },
    multipleChoice: ['suositella', 'suuttua', 'halata', 'suudelma', 'hymyillä'],
    transitive: true,
    partitive: true,
    subjects: ['en-brud', 'en-mamma'],
    objects: ['en-brud', 'en-kvinna', 'en-man'] },
  { id: 'att-krama',
    category: 'Verb', swedish: {
      main: 'att krama',
      forms: { present1sg: 'kramar', past3sg: 'kramade', perfectParticiple: 'kramat' }
    },
    finnish: { main: 'halata', synonyms: [] },
    forms: { present1sg: 'halaan', past3sg: 'halasi', perfectParticiple: 'halannut' },
    multipleChoice: ['haluta', 'hakata', 'suudella', 'taputtaa', 'halkaista'],
    transitive: true,
    partitive: true,
    subjects: ['en-mormor', 'en-mamma', 'ett-barn'],
    objects: ['en-mormor', 'ett-barn', 'en-van'] },
  { id: 'att-dra',
    category: 'Verb', swedish: {
      main: 'att dra',
      forms: { present1sg: 'drar', past3sg: 'drog', perfectParticiple: 'dragit' }
    },
    finnish: { main: 'vetää', synonyms: [] },
    forms: { present1sg: 'vedän', past3sg: 'veti', perfectParticiple: 'vetänyt' },
    multipleChoice: ['viedä', 'vetäytyä', 'työntää', 'vettyä', 'nostaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-hast', 'en-hund', 'en-asna'],
    objects: ['en-resvaska', 'en-gardin', 'ett-rep'] },
  { id: 'att-knuffa',
    category: 'Verb', swedish: {
      main: 'att knuffa',
      forms: { present1sg: 'knuffar', past3sg: 'knuffade', perfectParticiple: 'knuffat' }
    },
    finnish: { main: 'työntää', synonyms: [] },
    forms: { present1sg: 'työnnän', past3sg: 'työnsi', perfectParticiple: 'työntänyt' },
    multipleChoice: ['työllistää', 'vetää', 'tyytyä', 'potkaista', 'tönäistä'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-pojke'],
    objects: ['en-bil', 'en-dorr', 'en-person'] },
  { id: 'att-sparka',
    category: 'Verb', swedish: {
      main: 'att sparka',
      forms: { present1sg: 'sparkar', past3sg: 'sparkade', perfectParticiple: 'sparkat' }
    },
    finnish: { main: 'potkaista', synonyms: [] },
    forms: { present1sg: 'potkaisen', past3sg: 'potkaisi', perfectParticiple: 'potkaissut' },
    multipleChoice: ['potkia', 'heittää', 'lyödä', 'poiketa', 'astua'],
    transitive: true,
    partitive: false,
    subjects: ['en-hast', 'en-asna', 'en-pojke'],
    objects: ['en-boll', 'en-sten', 'en-dorr'] },
  { id: 'att-skara',
    category: 'Verb', swedish: {
      main: 'att skära',
      forms: { present1sg: 'skär', past3sg: 'skar', perfectParticiple: 'skurit' }
    },
    finnish: { main: 'leikata', synonyms: [] },
    forms: { present1sg: 'leikkaan', past3sg: 'leikkasi', perfectParticiple: 'leikannut' },
    multipleChoice: ['leikkiä', 'pilkkoa', 'repiä', 'liikata', 'sahata'],
    transitive: true,
    partitive: false,
    subjects: ['en-kock', 'en-kniv', 'en-lakare'],
    objects: ['ett-brod', 'en-lok', 'ost'] },
  { id: 'att-baka',
    category: 'Verb', swedish: {
      main: 'att baka',
      forms: { present1sg: 'bakar', past3sg: 'bakade', perfectParticiple: 'bakat' }
    },
    finnish: { main: 'leipoa', synonyms: [] },
    forms: { present1sg: 'leivon', past3sg: 'leipoi', perfectParticiple: 'leiponut' },
    multipleChoice: ['leikata', 'keittää', 'paistaa', 'levittää', 'leipoutua'],
    transitive: true,
    partitive: false,
    subjects: ['en-mormor', 'en-kock', 'en-pappa'],
    objects: ['en-tarta', 'en-kaka', 'en-bulle'] },
  { id: 'att-mala',
    category: 'Verb', swedish: {
      main: 'att måla',
      forms: { present1sg: 'målar', past3sg: 'målade', perfectParticiple: 'målat' }
    },
    finnish: { main: 'maalata', synonyms: [] },
    forms: { present1sg: 'maalaan', past3sg: 'maalasi', perfectParticiple: 'maalannut' },
    multipleChoice: ['piirtää', 'maalailla', 'maksaa', 'maistaa', 'värjätä'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'ett-barn'],
    objects: ['en-vagg', 'en-tavla', 'ett-hus'] },
  { id: 'att-rita',
    category: 'Verb', swedish: {
      main: 'att rita',
      forms: { present1sg: 'ritar', past3sg: 'ritade', perfectParticiple: 'ritat' }
    },
    finnish: { main: 'piirtää', synonyms: [] },
    forms: { present1sg: 'piirrän', past3sg: 'piirsi', perfectParticiple: 'piirtänyt' },
    multipleChoice: ['piirittää', 'kirjoittaa', 'maalata', 'siirtää', 'piirtyä'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-elev', 'en-flicka'],
    objects: ['en-bild', 'en-karta', 'en-blomma'] },
  { id: 'att-stjala',
    category: 'Verb', swedish: {
      main: 'att stjäla',
      forms: { present1sg: 'stjäl', past3sg: 'stal', perfectParticiple: 'stulit' }
    },
    finnish: { main: 'varastaa', synonyms: [] },
    forms: { present1sg: 'varastan', past3sg: 'varasti', perfectParticiple: 'varastanut' },
    multipleChoice: ['varmistaa', 'varata', 'varastoida', 'varustaa', 'ryöstää'],
    transitive: true,
    partitive: false,
    subjects: ['en-rav', 'en-kraka', 'en-ekorre'],
    objects: ['en-planbok', 'en-cykel', 'pengar'] },
  { id: 'att-gomma',
    category: 'Verb', swedish: {
      main: 'att gömma',
      forms: { present1sg: 'gömmer', past3sg: 'gömde', perfectParticiple: 'gömt' }
    },
    finnish: { main: 'piilottaa', synonyms: [] },
    forms: { present1sg: 'piilotan', past3sg: 'piilotti', perfectParticiple: 'piilottanut' },
    multipleChoice: ['piiloutua', 'peittää', 'unohtaa', 'pilata', 'säilyttää'],
    transitive: true,
    partitive: false,
    subjects: ['en-ekorre', 'ett-barn', 'en-hund'],
    objects: ['en-nyckel', 'en-present', 'ett-godis'] },
  { id: 'att-tappa-bort',
    category: 'Verb', swedish: {
      main: 'att tappa bort',
      forms: { present1sg: 'tappar bort', past3sg: 'tappade bort', perfectParticiple: 'tappat bort' }
    },
    finnish: { main: 'kadottaa', synonyms: [] },
    forms: { present1sg: 'kadotan', past3sg: 'kadotti', perfectParticiple: 'kadottanut' },
    multipleChoice: ['kadota', 'kaataa', 'löytää', 'kaduttaa', 'unohtaa'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-mormor', 'en-student'],
    objects: ['en-nyckel', 'en-handske', 'en-telefon'] },
  { id: 'att-byta',
    category: 'Verb', swedish: {
      main: 'att byta',
      forms: { present1sg: 'byter', past3sg: 'bytte', perfectParticiple: 'bytt' }
    },
    finnish: { main: 'vaihtaa', synonyms: [] },
    forms: { present1sg: 'vaihdan', past3sg: 'vaihtoi', perfectParticiple: 'vaihtanut' },
    multipleChoice: ['vaihtua', 'vaatia', 'muuttaa', 'vaieta', 'vaihdella'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-arbetare'],
    objects: ['en-skjorta', 'ett-jobb', 'en-plats'] },
  { id: 'att-mata',
    category: 'Verb', swedish: {
      main: 'att mäta',
      forms: { present1sg: 'mäter', past3sg: 'mätte', perfectParticiple: 'mätt' }
    },
    finnish: { main: 'mitata', synonyms: [] },
    forms: { present1sg: 'mittaan', past3sg: 'mittasi', perfectParticiple: 'mitannut' },
    multipleChoice: ['mitätöidä', 'punnita', 'laskea', 'miettiä', 'mahtua'],
    transitive: true,
    partitive: false,
    subjects: ['en-sjukskoterska', 'en-arbetare', 'en-lakare'],
    objects: ['en-langd', 'en-temperatur', 'ett-avstand'] },
  { id: 'att-rakna',
    category: 'Verb', swedish: {
      main: 'att räkna',
      forms: { present1sg: 'räknar', past3sg: 'räknade', perfectParticiple: 'räknat' }
    },
    finnish: { main: 'laskea', synonyms: [] },
    forms: { present1sg: 'lasken', past3sg: 'laski', perfectParticiple: 'laskenut' },
    multipleChoice: ['laskeutua', 'lukea', 'laskettaa', 'laskuttaa', 'mitata'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'en-forsaljare', 'ett-barn'],
    objects: ['pengar', 'en-stjarna', 'ett-far'] },
  { id: 'att-sy',
    category: 'Verb', swedish: {
      main: 'att sy',
      forms: { present1sg: 'syr', past3sg: 'sydde', perfectParticiple: 'sytt' }
    },
    finnish: { main: 'ommella', synonyms: [] },
    forms: { present1sg: 'ompelen', past3sg: 'ompeli', perfectParticiple: 'ommellut' },
    multipleChoice: ['omistaa', 'neuloa', 'virkata', 'omaksua', 'korjata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mormor', 'en-mamma'],
    objects: ['en-klanning', 'en-kjol', 'en-gardin'] },
  { id: 'att-andas',
    category: 'Verb', swedish: {
      main: 'att andas',
      forms: { present1sg: 'andas', past3sg: 'andades', perfectParticiple: 'andats' }
    },
    finnish: { main: 'hengittää', synonyms: [] },
    forms: { present1sg: 'hengitän', past3sg: 'hengitti', perfectParticiple: 'hengittänyt' },
    multipleChoice: ['hengailla', 'henkiä', 'huokaista', 'haistaa', 'puhaltaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-patient', 'ett-djur', 'en-manniska'],
    objects: ['luft'] },
  { id: 'att-viska',
    category: 'Verb', swedish: {
      main: 'att viska',
      forms: { present1sg: 'viskar', past3sg: 'viskade', perfectParticiple: 'viskat' }
    },
    finnish: { main: 'kuiskata', synonyms: [] },
    forms: { present1sg: 'kuiskaan', past3sg: 'kuiskasi', perfectParticiple: 'kuiskannut' },
    multipleChoice: ['huutaa', 'viskata', 'kuivata', 'kuiskuttaa', 'mumista'],
    transitive: true,
    partitive: false,
    subjects: ['en-flicka', 'en-pojke', 'en-elev'],
    objects: ['ett-ord', 'ett-namn'] },
  { id: 'att-skrika',
    category: 'Verb', swedish: {
      main: 'att skrika',
      forms: { present1sg: 'skriker', past3sg: 'skrek', perfectParticiple: 'skrikit' }
    },
    finnish: { main: 'huutaa', synonyms: [] },
    forms: { present1sg: 'huudan', past3sg: 'huusi', perfectParticiple: 'huutanut' },
    multipleChoice: ['huuhtoa', 'kuiskata', 'huitoa', 'huokaista', 'laulaa'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-chef', 'en-kraka'],
    objects: ['ett-namn', 'ett-ord'] },
  { id: 'att-dyka',
    category: 'Verb', swedish: {
      main: 'att dyka',
      forms: { present1sg: 'dyker', past3sg: 'dök', perfectParticiple: 'dykt' }
    },
    finnish: { main: 'sukeltaa', synonyms: [] },
    forms: { present1sg: 'sukellan', past3sg: 'sukelsi', perfectParticiple: 'sukeltanut' },
    multipleChoice: ['sulkea', 'uida', 'sujahtaa', 'soutaa', 'upottaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-val', 'en-anka', 'en-haj'],
    objects: [] },
  // Fler verb, del 4
  { id: 'att-hanga-upp',
    category: 'Verb', swedish: {
      main: 'att hänga upp',
      forms: { present1sg: 'hänger upp', past3sg: 'hängde upp', perfectParticiple: 'hängt upp' }
    },
    finnish: { main: 'ripustaa', synonyms: [] },
    forms: { present1sg: 'ripustan', past3sg: 'ripusti', perfectParticiple: 'ripustanut' },
    multipleChoice: ['riippua', 'roikkua', 'rapsuttaa', 'asentaa', 'riisua'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-pappa'],
    objects: ['en-jacka', 'en-tavla', 'en-handduk'] },
  { id: 'att-fylla',
    category: 'Verb', swedish: {
      main: 'att fylla',
      forms: { present1sg: 'fyller', past3sg: 'fyllde', perfectParticiple: 'fyllt' }
    },
    finnish: { main: 'täyttää', synonyms: [] },
    forms: { present1sg: 'täytän', past3sg: 'täytti', perfectParticiple: 'täyttänyt' },
    multipleChoice: ['täytyä', 'tyhjentää', 'täydentää', 'kaataa', 'töytäistä'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-arbetare'],
    objects: ['en-flaska', 'ett-glas', 'en-korg'] },
  { id: 'att-tomma',
    category: 'Verb', swedish: {
      main: 'att tömma',
      forms: { present1sg: 'tömmer', past3sg: 'tömde', perfectParticiple: 'tömt' }
    },
    finnish: { main: 'tyhjentää', synonyms: [] },
    forms: { present1sg: 'tyhjennän', past3sg: 'tyhjensi', perfectParticiple: 'tyhjentänyt' },
    multipleChoice: ['täyttää', 'tyhjetä', 'tyhmentää', 'siivota', 'kaataa'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'en-pappa'],
    objects: ['en-burk', 'en-lada', 'en-ryggsack'] },
  { id: 'att-lyfta',
    category: 'Verb', swedish: {
      main: 'att lyfta',
      forms: { present1sg: 'lyfter', past3sg: 'lyfte', perfectParticiple: 'lyft' }
    },
    finnish: { main: 'nostaa', synonyms: [] },
    forms: { present1sg: 'nostan', past3sg: 'nosti', perfectParticiple: 'nostanut' },
    multipleChoice: ['nousta', 'noutaa', 'kantaa', 'laskea', 'nostattaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-pappa', 'en-arbetare', 'en-brandman'],
    objects: ['en-lada', 'en-sten', 'en-arm'] },
  { id: 'att-grava',
    category: 'Verb', swedish: {
      main: 'att gräva',
      forms: { present1sg: 'gräver', past3sg: 'grävde', perfectParticiple: 'grävt' }
    },
    finnish: { main: 'kaivaa', synonyms: [] },
    forms: { present1sg: 'kaivan', past3sg: 'kaivoi', perfectParticiple: 'kaivanut' },
    multipleChoice: ['kaivata', 'kaataa', 'haudata', 'kaikua', 'kuopia'],
    transitive: true,
    partitive: false,
    subjects: ['en-hund', 'en-arbetare', 'en-bonde'],
    objects: ['en-potatis', 'jord', 'sand'] },
  { id: 'att-fiska',
    category: 'Verb', swedish: {
      main: 'att fiska',
      forms: { present1sg: 'fiskar', past3sg: 'fiskade', perfectParticiple: 'fiskat' }
    },
    finnish: { main: 'kalastaa', synonyms: [] },
    forms: { present1sg: 'kalastan', past3sg: 'kalasti', perfectParticiple: 'kalastanut' },
    multipleChoice: ['kalistaa', 'metsästää', 'sukeltaa', 'soutaa', 'kalastella'],
    transitive: true,
    partitive: true,
    subjects: ['en-sal', 'en-bjorn', 'en-pensionar'],
    objects: ['en-fisk'] },
  { id: 'att-jaga',
    category: 'Verb', swedish: {
      main: 'att jaga',
      forms: { present1sg: 'jagar', past3sg: 'jagade', perfectParticiple: 'jagat' }
    },
    finnish: { main: 'metsästää', synonyms: [] },
    forms: { present1sg: 'metsästän', past3sg: 'metsästi', perfectParticiple: 'metsästänyt' },
    multipleChoice: ['kalastaa', 'menestyä', 'ampua', 'jahdata', 'metelöidä'],
    transitive: true,
    partitive: true,
    subjects: ['en-varg', 'en-katt', 'en-rav'],
    objects: ['en-alg', 'en-hare', 'en-rav'] },
  { id: 'att-gissa',
    category: 'Verb', swedish: {
      main: 'att gissa',
      forms: { present1sg: 'gissar', past3sg: 'gissade', perfectParticiple: 'gissat' }
    },
    finnish: { main: 'arvata', synonyms: [] },
    forms: { present1sg: 'arvaan', past3sg: 'arvasi', perfectParticiple: 'arvannut' },
    multipleChoice: ['arvioida', 'arvostaa', 'luulla', 'tietää', 'arpoa'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'ett-barn', 'en-student'],
    objects: ['ett-svar', 'ett-nummer', 'en-alder'] },
  { id: 'att-lasa-dorr',
    category: 'Verb', swedish: {
      main: 'att låsa',
      forms: { present1sg: 'låser', past3sg: 'låste', perfectParticiple: 'låst' }
    },
    finnish: { main: 'lukita', synonyms: [] },
    forms: { present1sg: 'lukitsen', past3sg: 'lukitsi', perfectParticiple: 'lukinnut' },
    multipleChoice: ['lukea', 'sulkea', 'avata', 'lukkiutua', 'liittää'],
    transitive: true,
    partitive: false,
    subjects: ['en-granne', 'en-forsaljare', 'en-pappa'],
    objects: ['en-dorr'] },
  { id: 'att-tanda',
    category: 'Verb', swedish: {
      main: 'att tända',
      forms: { present1sg: 'tänder', past3sg: 'tände', perfectParticiple: 'tänt' }
    },
    finnish: { main: 'sytyttää', synonyms: [] },
    forms: { present1sg: 'sytytän', past3sg: 'sytytti', perfectParticiple: 'sytyttänyt' },
    multipleChoice: ['syttyä', 'sammuttaa', 'synnyttää', 'polttaa', 'syyttää'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-pappa', 'en-gast'],
    objects: ['en-lampa', 'ett-ljus', 'eld'] },
    { id: 'att-anvanda',
    category: 'Verb', swedish: {
      main: 'att använda',
      forms: { present1sg: 'använder', past3sg: 'använde', perfectParticiple: 'använt' }
    },
    finnish: { main: 'käyttää', synonyms: ['hyödyntää'] },
    forms: { present1sg: ['käytän', 'hyödynnän'], past3sg: ['käytti', 'hyödynsi'], perfectParticiple: ['käyttänyt', 'hyödyntänyt'] },
    multipleChoice: ['käyttäytyä', 'käydä', 'käsitellä', 'kääntää', 'kuluttaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'en-arbetare', 'en-larare'],
    objects: ['en-dator', 'en-telefon', 'en-hammare'] },
 
  // 2) Ljud
  { id: 'att-surra',
    category: 'Verb', swedish: {
      main: 'att surra',
      forms: { present1sg: 'surrar', past3sg: 'surrade', perfectParticiple: 'surrat' }
    },
    finnish: { main: 'surista', synonyms: ['hurista'] },
    forms: { present1sg: ['surisen', 'hurisen'], past3sg: ['surisi', 'hurisi'], perfectParticiple: ['surissut', 'hurissut'] },
    multipleChoice: ['surra', 'suhista', 'sorista', 'purista', 'humista'],
    transitive: false,
    partitive: false,
    subjects: ['ett-bi', 'en-fluga', 'en-mygga'],
    objects: [] },
  { id: 'att-pipa',
    category: 'Verb', swedish: {
      main: 'att pipa',
      forms: { present1sg: 'piper', past3sg: 'pep', perfectParticiple: 'pipit' }
    },
    finnish: { main: 'piipata', synonyms: ['piipittää'] },
    forms: { present1sg: ['piippaan', 'piipitän'], past3sg: ['piippasi', 'piipitti'], perfectParticiple: ['piipannut', 'piipittänyt'] },
    multipleChoice: ['viheltää', 'piirtää', 'kiljua', 'sirkuttaa', 'piiskata'],
    transitive: false,
    partitive: false,
    subjects: ['en-mus', 'en-fagel', 'en-telefon'],
    objects: [] },
  { id: 'att-knarra',
    category: 'Verb', swedish: {
      main: 'att knarra',
      forms: { present1sg: 'knarrar', past3sg: 'knarrade', perfectParticiple: 'knarrat' }
    },
    finnish: { main: 'narista', synonyms: ['natista'] },
    forms: { present1sg: ['narisen', 'natisen'], past3sg: ['narisi', 'natisi'], perfectParticiple: ['narissut', 'natissut'] },
    multipleChoice: ['nauraa', 'rahista', 'murista', 'napista', 'rapista'],
    transitive: false,
    partitive: false,
    subjects: ['en-dorr', 'ett-golv', 'en-sang'],
    objects: [] },
  { id: 'att-skramla',
    category: 'Verb', swedish: {
      main: 'att skramla',
      forms: { present1sg: 'skramlar', past3sg: 'skramlade', perfectParticiple: 'skramlat' }
    },
    finnish: { main: 'kolista', synonyms: ['rämistä'] },
    forms: { present1sg: ['kolisen', 'rämisen'], past3sg: ['kolisi', 'rämisi'], perfectParticiple: ['kolissut', 'rämissyt'] },
    multipleChoice: ['kolhia', 'jyristä', 'kahista', 'kaatua', 'koputtaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-nyckel', 'ett-tag'],
    objects: [] },
  { id: 'att-frasa',
    category: 'Verb', swedish: {
      main: 'att fräsa',
      forms: { present1sg: 'fräser', past3sg: 'fräste', perfectParticiple: 'fräst' }
    },
    finnish: { main: 'sihistä', synonyms: ['tiristä'] },
    forms: { present1sg: ['sihisen', 'tirisen'], past3sg: ['sihisi', 'tirisi'], perfectParticiple: ['sihissyt', 'tirissyt'] },
    multipleChoice: ['sihdata', 'kihistä', 'supista', 'kiehua', 'viheltää'],
    transitive: false,
    partitive: false,
    subjects: ['en-katt', 'en-orm'],
    objects: [] },
  { id: 'att-brusa',
    category: 'Verb', swedish: {
      main: 'att brusa',
      forms: { present1sg: 'brusar', past3sg: 'brusade', perfectParticiple: 'brusat' }
    },
    finnish: { main: 'kohista', synonyms: ['humista'] },
    forms: { present1sg: ['kohisen', 'humisen'], past3sg: ['kohisi', 'humisi'], perfectParticiple: ['kohissut', 'humissut'] },
    multipleChoice: ['kohota', 'kuiskata', 'pauhata', 'kahista', 'lorista'],
    transitive: false,
    partitive: false,
    subjects: ['ett-hav', 'en-skog', 'en-flod'],
    objects: [] },
 
  // 3) Rörelse
  { id: 'att-skaka',
    category: 'Verb', swedish: {
      main: 'att skaka (darra)',
      forms: { present1sg: 'skakar', past3sg: 'skakade', perfectParticiple: 'skakat' }
    },
    finnish: { main: 'täristä', synonyms: ['vapista'] },
    forms: { present1sg: ['tärisen', 'vapisen'], past3sg: ['tärisi', 'vapisi'], perfectParticiple: ['tärissyt', 'vapissut'] },
    multipleChoice: ['törmätä', 'täyttyä', 'huojua', 'järkyttyä', 'heilua'],
    transitive: false,
    partitive: false,
    subjects: ['en-hund', 'ett-hus', 'ett-barn'],
    objects: [] },
  { id: 'att-vibrera',
    category: 'Verb', swedish: {
      main: 'att vibrera',
      forms: { present1sg: 'vibrerar', past3sg: 'vibrerade', perfectParticiple: 'vibrerat' }
    },
    finnish: { main: 'väristä', synonyms: ['värähdellä'] },
    forms: { present1sg: ['värisen', 'värähtelen'], past3sg: ['värisi', 'värähteli'], perfectParticiple: ['värissyt', 'värähdellyt'] },
    multipleChoice: ['värjätä', 'väittää', 'väistää', 'väsyä', 'vääntyä'],
    transitive: false,
    partitive: false,
    subjects: ['en-telefon'],
    objects: [] },
  { id: 'att-snurra',
    category: 'Verb', swedish: {
      main: 'att snurra',
      forms: { present1sg: 'snurrar', past3sg: 'snurrade', perfectParticiple: 'snurrat' }
    },
    finnish: { main: 'pyöriä', synonyms: [] },
    forms: { present1sg: 'pyörin', past3sg: 'pyöri', perfectParticiple: 'pyörinyt' },
    multipleChoice: ['pyrkiä', 'pyytää', 'pyyhkiä', 'kääntyä', 'pyörtyä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-hjul', 'ett-barn'],
    objects: [] },
  { id: 'att-svaja',
    category: 'Verb', swedish: {
      main: 'att svaja',
      forms: { present1sg: 'svajar', past3sg: 'svajade', perfectParticiple: 'svajat' }
    },
    finnish: { main: 'huojua', synonyms: ['keinua', 'heilua'] },
    forms: { present1sg: ['huojun', 'keinun', 'heilun'], past3sg: ['huojui', 'keinui', 'heilui'], perfectParticiple: ['huojunut', 'keinunut', 'heilunut'] },
    multipleChoice: ['huokua', 'huokaista', 'leijua', 'horjahtaa', 'huojentua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-trad', 'en-bat', 'en-bro'],
    objects: [] },
  { id: 'att-studsa',
    category: 'Verb', swedish: {
      main: 'att studsa',
      forms: { present1sg: 'studsar', past3sg: 'studsade', perfectParticiple: 'studsat' }
    },
    finnish: { main: 'pomppia', synonyms: ['kimmota'] },
    forms: { present1sg: ['pompin', 'kimpoan'], past3sg: ['pomppi', 'kimposi'], perfectParticiple: ['pomppinut', 'kimmonnut'] },
    multipleChoice: ['hyppiä', 'poimia', 'pompottaa', 'loikkia', 'potkia'],
    transitive: false,
    partitive: false,
    subjects: ['en-boll'],
    objects: [] },
  { id: 'att-glida',
    category: 'Verb', swedish: {
      main: 'att glida',
      forms: { present1sg: 'glider', past3sg: 'gled', perfectParticiple: 'glidit' }
    },
    finnish: { main: 'liukua', synonyms: [] },
    forms: { present1sg: "liu'un", past3sg: 'liukui', perfectParticiple: 'liukunut' },
    multipleChoice: ['liukastua', 'liikkua', 'liueta', 'lipua', 'luistella'],
    transitive: false,
    partitive: false,
    subjects: ['en-bat', 'ett-barn'],
    objects: [] },
  { id: 'att-rulla',
    category: 'Verb', swedish: {
      main: 'att rulla',
      forms: { present1sg: 'rullar', past3sg: 'rullade', perfectParticiple: 'rullat' }
    },
    finnish: { main: 'vieriä', synonyms: ['rullata'] },
    forms: { present1sg: ['vierin', 'rullaan'], past3sg: ['vieri', 'rullasi'], perfectParticiple: ['vierinyt', 'rullannut'] },
    multipleChoice: ['vierailla', 'viedä', 'kieriskellä', 'viiltää', 'ryömiä'],
    transitive: false,
    partitive: false,
    subjects: ['en-boll', 'en-sten', 'ett-hjul'],
    objects: [] },
  { id: 'att-sjunka',
    category: 'Verb', swedish: {
      main: 'att sjunka',
      forms: { present1sg: 'sjunker', past3sg: 'sjönk', perfectParticiple: 'sjunkit' }
    },
    finnish: { main: 'upota', synonyms: ['vajota'] },
    forms: { present1sg: ['uppoan', 'vajoan'], past3sg: ['upposi', 'vajosi'], perfectParticiple: ['uponnut', 'vajonnut'] },
    multipleChoice: ['upottaa', 'uhota', 'sukeltaa', 'hukuttaa', 'uinua'],
    transitive: false,
    partitive: false,
    subjects: ['en-bat', 'en-sten'],
    objects: [] },
  { id: 'att-fladdra',
    category: 'Verb', swedish: {
      main: 'att fladdra',
      forms: { present1sg: 'fladdrar', past3sg: 'fladdrade', perfectParticiple: 'fladdrat' }
    },
    finnish: { main: 'lepattaa', synonyms: ['liehua'] },
    forms: { present1sg: ['lepatan', 'liehun'], past3sg: ['lepatti', 'liehui'], perfectParticiple: ['lepattanut', 'liehunut'] },
    multipleChoice: ['lepäillä', 'leijailla', 'lennättää', 'leiskua', 'läpättää'],
    transitive: false,
    partitive: false,
    subjects: ['en-flagga', 'en-fjaril'],
    objects: [] },
 
  // 4) Ljus, värme och knaster
  { id: 'att-blinka',
    category: 'Verb', swedish: {
      main: 'att blinka (om ljus)',
      forms: { present1sg: 'blinkar', past3sg: 'blinkade', perfectParticiple: 'blinkat' }
    },
    finnish: { main: 'vilkkua', synonyms: [] },
    forms: { present1sg: 'vilkun', past3sg: 'vilkkui', perfectParticiple: 'vilkkunut' },
    multipleChoice: ['vilkuttaa', 'vilkaista', 'vilistä', 'välkehtiä', 'viskata'],
    transitive: false,
    partitive: false,
    subjects: ['en-lampa', 'en-stjarna'],
    objects: [] },
  { id: 'att-gloda',
    category: 'Verb', swedish: {
      main: 'att glöda',
      forms: { present1sg: 'glöder', past3sg: 'glödde', perfectParticiple: 'glött' }
    },
    finnish: { main: 'hehkua', synonyms: [] },
    forms: { present1sg: 'hehkun', past3sg: 'hehkui', perfectParticiple: 'hehkunut' },
    multipleChoice: ['hehkuttaa', 'loistaa', 'palaa', 'hohtaa', 'helliä'],
    transitive: false,
    partitive: false,
    subjects: ['eld'],
    objects: [] },
  { id: 'att-gnistra',
    category: 'Verb', swedish: {
      main: 'att gnistra',
      forms: { present1sg: 'gnistrar', past3sg: 'gnistrade', perfectParticiple: 'gnistrat' }
    },
    finnish: { main: 'kimaltaa', synonyms: ['säihkyä', 'kipinöidä'] },
    forms: { present1sg: ['kimallan', 'säihkyn', 'kipinöin'], past3sg: ['kimalsi', 'säihkyi', 'kipinöi'], perfectParticiple: ['kimaltanut', 'säihkynyt', 'kipinöinyt'] },
    multipleChoice: ['kimittää', 'kiillottaa', 'kiristää', 'kiiltää', 'kilistä'],
    transitive: false,
    partitive: false,
    subjects: ['en-stjarna', 'sno'],
    objects: [] },
  { id: 'att-koka',
    category: 'Verb', swedish: {
      main: 'att koka (om vatten)',
      forms: { present1sg: 'kokar', past3sg: 'kokade', perfectParticiple: 'kokat' }
    },
    finnish: { main: 'kiehua', synonyms: [] },
    forms: { present1sg: 'kiehun', past3sg: 'kiehui', perfectParticiple: 'kiehunut' },
    multipleChoice: ['keittää', 'kiehtoa', 'kiehnätä', 'kuohua', 'kuumeta'],
    transitive: false,
    partitive: false,
    subjects: ['vatten'],
    objects: [] },
  { id: 'att-spraka',
    category: 'Verb', swedish: {
      main: 'att spraka',
      forms: { present1sg: 'sprakar', past3sg: 'sprakade', perfectParticiple: 'sprakat' }
    },
    finnish: { main: 'rätistä', synonyms: ['räiskyä'] },
    forms: { present1sg: ['rätisen', 'räiskyn'], past3sg: ['rätisi', 'räiskyi'], perfectParticiple: ['rätissyt', 'räiskynyt'] },
    multipleChoice: ['rähistä', 'ratketa', 'räpytellä', 'rapista', 'poksahtaa'],
    transitive: false,
    partitive: false,
    subjects: ['eld'],
    objects: [] },
 
  // 5) Formförändring
  { id: 'att-spricka',
    category: 'Verb', swedish: {
      main: 'att spricka',
      forms: { present1sg: 'spricker', past3sg: 'sprack', perfectParticiple: 'spruckit' }
    },
    finnish: { main: 'haljeta', synonyms: ['revetä'] },
    forms: { present1sg: ['halkean', 'repeän'], past3sg: ['halkesi', 'repesi'], perfectParticiple: ['haljennut', 'revennyt'] },
    multipleChoice: ['halkaista', 'halata', 'hajota', 'murtua', 'haihtua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-glas', 'en-vagg'],
    objects: [] },
  { id: 'att-svalla',
    category: 'Verb', swedish: {
      main: 'att svälla',
      forms: { present1sg: 'sväller', past3sg: 'svällde', perfectParticiple: 'svällt' }
    },
    finnish: { main: 'turvota', synonyms: ['paisua'] },
    forms: { present1sg: ['turpoan', 'paisun'], past3sg: ['turposi', 'paisui'], perfectParticiple: ['turvonnut', 'paisunut'] },
    multipleChoice: ['turmella', 'turvata', 'laajentua', 'kohota', 'paistua'],
    transitive: false,
    partitive: false,
    subjects: ['en-fot', 'en-deg'],
    objects: [] },
  { id: 'att-krympa',
    category: 'Verb', swedish: {
      main: 'att krympa',
      forms: { present1sg: 'krymper', past3sg: 'krympte', perfectParticiple: 'krympt' }
    },
    finnish: { main: 'kutistua', synonyms: [] },
    forms: { present1sg: 'kutistun', past3sg: 'kutistui', perfectParticiple: 'kutistunut' },
    multipleChoice: ['kutittaa', 'kutsua', 'pienentää', 'kurtistua', 'kuihtua'],
    transitive: false,
    partitive: false,
    subjects: ['en-troja'],
    objects: [] },
  { id: 'att-bojas',
    category: 'Verb', swedish: {
      main: 'att böjas',
      forms: { present1sg: 'böjs', past3sg: 'böjdes', perfectParticiple: 'böjts' }
    },
    finnish: { main: 'taipua', synonyms: [] },
    forms: { present1sg: 'taivun', past3sg: 'taipui', perfectParticiple: 'taipunut' },
    multipleChoice: ['taivuttaa', 'taittaa', 'tarttua', 'taantua', 'vääntää'],
    transitive: false,
    partitive: false,
    subjects: ['ett-trad', 'en-gren'],
    objects: [] },
  { id: 'att-rosta',
    category: 'Verb', swedish: {
      main: 'att rosta (bli rostig)',
      forms: { present1sg: 'rostar', past3sg: 'rostade', perfectParticiple: 'rostat' }
    },
    finnish: { main: 'ruostua', synonyms: [] },
    forms: { present1sg: 'ruostun', past3sg: 'ruostui', perfectParticiple: 'ruostunut' },
    multipleChoice: ['roskata', 'ruskistua', 'paahtaa', 'rohkaistua', 'ruokkia'],
    transitive: false,
    partitive: false,
    subjects: ['en-bil', 'en-cykel'],
    objects: [] },
  { id: 'att-flagna',
    category: 'Verb', swedish: {
      main: 'att flagna',
      forms: { present1sg: 'flagnar', past3sg: 'flagnade', perfectParticiple: 'flagnat' }
    },
    finnish: { main: 'hilseillä', synonyms: ['lohkeilla'] },
    forms: { present1sg: ['hilseilen', 'lohkeilen'], past3sg: ['hilseili', 'lohkeili'], perfectParticiple: ['hilseillyt', 'lohkeillut'] },
    multipleChoice: ['hilata', 'haalistua', 'kuoria', 'karista', 'halkeilla'],
    transitive: false,
    partitive: false,
    subjects: ['en-vagg'],
    objects: [] },
 
  // 6) Vätska
  { id: 'att-droppa',
    category: 'Verb', swedish: {
      main: 'att droppa',
      forms: { present1sg: 'droppar', past3sg: 'droppade', perfectParticiple: 'droppat' }
    },
    finnish: { main: 'tippua', synonyms: ['tiputtaa'] },
    forms: { present1sg: ['tipun', 'tiputan'], past3sg: ['tippui', 'tiputti'], perfectParticiple: ['tippunut', 'tiputtanut'] },
    multipleChoice: ['tipahtaa', 'pudottaa', 'tihkua', 'tiivistyä', 'tiskata'],
    transitive: false,
    partitive: false,
    subjects: ['vatten'],
    objects: [] },
  { id: 'att-lacka',
    category: 'Verb', swedish: {
      main: 'att läcka',
      forms: { present1sg: 'läcker', past3sg: 'läckte', perfectParticiple: 'läckt' }
    },
    finnish: { main: 'vuotaa', synonyms: [] },
    forms: { present1sg: 'vuodan', past3sg: 'vuoti', perfectParticiple: 'vuotanut' },
    multipleChoice: ['vuolla', 'vuokrata', 'voittaa', 'valuttaa', 'tihkua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-tak', 'en-bat'],
    objects: [] },
  { id: 'att-rinna',
    category: 'Verb', swedish: {
      main: 'att rinna',
      forms: { present1sg: 'rinner', past3sg: 'rann', perfectParticiple: 'runnit' }
    },
    finnish: { main: 'valua', synonyms: ['virrata'] },
    forms: { present1sg: ['valun', 'virtaan'], past3sg: ['valui', 'virtasi'], perfectParticiple: ['valunut', 'virrannut'] },
    multipleChoice: ['valuttaa', 'valvoa', 'valaa', 'solista', 'vilistä'],
    transitive: false,
    partitive: false,
    subjects: ['vatten', 'en-flod'],
    objects: [] },
  { id: 'att-stanka',
    category: 'Verb', swedish: {
      main: 'att stänka',
      forms: { present1sg: 'stänker', past3sg: 'stänkte', perfectParticiple: 'stänkt' }
    },
    finnish: { main: 'roiskua', synonyms: ['roiskuttaa'] },
    forms: { present1sg: ['roiskun', 'roiskutan'], past3sg: ['roiskui', 'roiskutti'], perfectParticiple: ['roiskunut', 'roiskuttanut'] },
    multipleChoice: ['roikkua', 'ruiskuttaa', 'pärskiä', 'loiskia', 'raaputtaa'],
    transitive: false,
    partitive: false,
    subjects: ['vatten'],
    objects: [] },
  // Nya verb (nya_verb.csv)
  { id: 'att-maste',
    category: 'Verb', swedish: { main: 'jag måste' },
    finnish: { main: 'minun täytyy', synonyms: [] },
    multipleChoice: ['minä täytyy', 'minulla täytyy', 'minulle täytyy', 'minulta täytyy', 'minun täyttyy'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-kunna',
    category: 'Verb', swedish: {
      main: 'att kunna',
      forms: { present1sg: 'kan', past3sg: 'kunde', perfectParticiple: 'kunnat' }
    },
    finnish: { main: 'osata', synonyms: [] },
    forms: { present1sg: 'osaan', past3sg: 'osasi', perfectParticiple: 'osannut' },
    multipleChoice: ['ostaa', 'osua', 'voida', 'oppia', 'osoittaa'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-student', 'en-kock'],
    objects: ['ett-sprak', 'en-lat'] },
  { id: 'att-orka',
    category: 'Verb', swedish: {
      main: 'att orka',
      forms: { present1sg: 'orkar', past3sg: 'orkade', perfectParticiple: 'orkat' }
    },
    finnish: { main: 'jaksaa', synonyms: [] },
    forms: { present1sg: 'jaksan', past3sg: 'jaksoi', perfectParticiple: 'jaksanut' },
    multipleChoice: ['jakaa', 'jatkaa', 'joutaa', 'viitsiä', 'kestää'],
    transitive: false,
    partitive: false,
    subjects: ['en-pensionar', 'en-lopare', 'en-patient'],
    objects: [] },
  { id: 'att-fa-lov',
    category: 'Verb', swedish: {
      main: 'att få (lov)',
      forms: { present1sg: 'får (lov)', past3sg: 'fick (lov)', perfectParticiple: 'fått (lov)' }
    },
    finnish: { main: 'saada lupa', synonyms: [] },
    forms: { present1sg: 'saan luvan', past3sg: 'sai luvan', perfectParticiple: 'saanut luvan' },
    multipleChoice: ['antaa lupa', 'saada apua', 'luvata', 'saada lippu', 'sallia'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-elev', 'en-tonaring'],
    objects: [] },
  { id: 'att-tycka-om',
    category: 'Verb', swedish: { main: 'jag tycker om det' },
    finnish: { main: 'minä pidän siitä', synonyms: [] },
    multipleChoice: ['minä pidän sitä', 'minä pidän sen', 'minä pidän sille', 'minä pidän siihen', 'minä pyydän siitä'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-gilla',
    category: 'Verb', swedish: { main: 'jag gillar det' },
    finnish: { main: 'minä tykkään siitä', synonyms: [] },
    multipleChoice: ['minä tykkään sitä', 'minä tykkään sen', 'minä tykkään sille', 'minä tykkään siihen', 'minä tykytän siitä'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-traffa',
    category: 'Verb', swedish: {
      main: 'att träffa',
      forms: { present1sg: 'träffar', past3sg: 'träffade', perfectParticiple: 'träffat' }
    },
    finnish: { main: 'tavata', synonyms: [] },
    forms: { present1sg: 'tapaan', past3sg: 'tapasi', perfectParticiple: 'tavannut' },
    multipleChoice: ['tavoitella', 'taputtaa', 'tavoittaa', 'tapella', 'tapahtua'],
    transitive: true,
    partitive: false,
    subjects: ['en-student', 'en-chef', 'en-mormor'],
    objects: ['en-van', 'en-kollega', 'en-kusin'] },
  { id: 'att-mota',
    category: 'Verb', swedish: {
      main: 'att möta (slumpvis)',
      forms: { present1sg: 'möter', past3sg: 'mötte', perfectParticiple: 'mött' }
    },
    finnish: { main: 'kohdata', synonyms: [] },
    forms: { present1sg: 'kohtaan', past3sg: 'kohtasi', perfectParticiple: 'kohdannut' },
    multipleChoice: ['kohdistaa', 'kohota', 'kohentaa', 'odottaa', 'törmätä'],
    transitive: true,
    partitive: false,
    subjects: ['en-granne', 'en-manniska'],
    objects: ['en-granne', 'en-alg', 'en-man'] },
  { id: 'att-besoka',
    category: 'Verb', swedish: {
      main: 'att besöka',
      forms: { present1sg: 'besöker', past3sg: 'besökte', perfectParticiple: 'besökt' }
    },
    finnish: { main: 'vierailla', synonyms: [] },
    forms: { present1sg: 'vierailen', past3sg: 'vieraili', perfectParticiple: 'vieraillut' },
    multipleChoice: ['vieriä', 'vieroittaa', 'vierittää', 'matkailla', 'vierastaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-gast', 'en-familj', 'en-mormor'],
    objects: [] },
  { id: 'att-ge-sig-ivag',
    category: 'Verb', swedish: {
      main: 'att ge sig iväg',
      forms: { present1sg: 'ger mig iväg', past3sg: 'gav sig iväg', perfectParticiple: 'gett mig iväg' }
    },
    finnish: { main: 'lähteä', synonyms: [] },
    forms: { present1sg: 'lähden', past3sg: 'lähti', perfectParticiple: 'lähtenyt' },
    multipleChoice: ['lähettää', 'lähestyä', 'lohjeta', 'lähennellä', 'jättää'],
    transitive: false,
    partitive: false,
    subjects: ['ett-tag', 'en-buss', 'en-gast'],
    objects: [] },
  { id: 'att-stanna',
    category: 'Verb', swedish: {
      main: 'att stanna',
      forms: { present1sg: 'stannar', past3sg: 'stannade', perfectParticiple: 'stannat' }
    },
    finnish: { main: 'pysähtyä', synonyms: [] },
    forms: { present1sg: 'pysähdyn', past3sg: 'pysähtyi', perfectParticiple: 'pysähtynyt' },
    multipleChoice: ['pysäyttää', 'pysyä', 'pysäköidä', 'pystyä', 'pyrähtää'],
    transitive: false,
    partitive: false,
    subjects: ['en-buss', 'en-bil', 'en-taxi'],
    objects: [] },
  { id: 'att-stanna-kvar',
    category: 'Verb', swedish: {
      main: 'att stanna kvar',
      forms: { present1sg: 'stannar kvar', past3sg: 'stannade kvar', perfectParticiple: 'stannat kvar' }
    },
    finnish: { main: 'jäädä', synonyms: [] },
    forms: { present1sg: 'jään', past3sg: 'jäi', perfectParticiple: 'jäänyt' },
    multipleChoice: ['jättää', 'jäätyä', 'jäädyttää', 'juuttua', 'pysäyttää'],
    transitive: false,
    partitive: false,
    subjects: ['en-gast', 'en-elev', 'en-katt'],
    objects: [] },
  { id: 'att-folja',
    category: 'Verb', swedish: {
      main: 'att följa',
      forms: { present1sg: 'följer', past3sg: 'följde', perfectParticiple: 'följt' }
    },
    finnish: { main: 'seurata', synonyms: [] },
    forms: { present1sg: 'seuraan', past3sg: 'seurasi', perfectParticiple: 'seurannut' },
    multipleChoice: ['seurustella', 'seuloa', 'seurailla', 'johtaa', 'saattaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-hund', 'en-polis', 'en-valp'],
    objects: ['en-stig', 'en-instruktion', 'en-film'] },
  { id: 'att-fora',
    category: 'Verb', swedish: {
      main: 'att föra/ta med sig',
      forms: { present1sg: 'tar med mig', past3sg: 'tog med sig', perfectParticiple: 'tagit med mig' }
    },
    finnish: { main: 'viedä', synonyms: [] },
    forms: { present1sg: 'vien', past3sg: 'vei', perfectParticiple: 'vienyt' },
    multipleChoice: ['vetää', 'viettää', 'vihjata', 'tuoda', 'vierittää'],
    transitive: true,
    partitive: false,
    subjects: ['en-pappa', 'en-mamma', 'en-taxi'],
    objects: ['ett-barn', 'en-hund', 'en-ryggsack'] },
  { id: 'att-hamta-med-sig',
    category: 'Verb', swedish: {
      main: 'att hämta med sig/ta hit',
      forms: { present1sg: 'tar hit', past3sg: 'tog hit', perfectParticiple: 'tagit hit' }
    },
    finnish: { main: 'tuoda', synonyms: [] },
    forms: { present1sg: 'tuon', past3sg: 'toi', perfectParticiple: 'tuonut' },
    multipleChoice: ['tuottaa', 'tuoksua', 'viedä', 'tuomita', 'tuijottaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-gast', 'en-pappa', 'en-mormor'],
    objects: ['en-present', 'en-kaka', 'en-blomma'] },
  { id: 'att-satta',
    category: 'Verb', swedish: {
      main: 'att sätta/lägga',
      forms: { present1sg: 'lägger', past3sg: 'lade', perfectParticiple: 'lagt' }
    },
    finnish: { main: 'laittaa', synonyms: [] },
    forms: { present1sg: 'laitan', past3sg: 'laittoi', perfectParticiple: 'laittanut' },
    multipleChoice: ['lainata', 'laatia', 'laihtua', 'laskea', 'lastata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-kock', 'en-arbetare'],
    objects: ['en-tallrik', 'en-bok', 'en-nyckel'] },
  { id: 'att-stalla',
    category: 'Verb', swedish: {
      main: 'att ställa',
      forms: { present1sg: 'ställer', past3sg: 'ställde', perfectParticiple: 'ställt' }
    },
    finnish: { main: 'panna', synonyms: [] },
    forms: { present1sg: 'panen', past3sg: 'pani', perfectParticiple: 'pannut' },
    multipleChoice: ['painaa', 'paneutua', 'pantata', 'pestä', 'punnita'],
    transitive: true,
    partitive: false,
    subjects: ['en-forsaljare', 'en-mamma', 'en-pappa'],
    objects: ['en-kopp', 'en-flaska', 'en-stol'] },
  { id: 'att-halla-fast',
    category: 'Verb', swedish: { main: 'jag håller fast i det' },
    finnish: { main: 'minä pidän kiinni siitä', synonyms: [] },
    multipleChoice: ['minä pidän kiinni sitä', 'minä pidän kiinni sen', 'minä pidän kiinni sille', 'minä pidän kiinni siinä', 'minä pidän huolta siitä'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-kla-av-sig',
    category: 'Verb', swedish: {
      main: 'att klä av sig',
      forms: { present1sg: 'klär av mig', past3sg: 'klädde av sig', perfectParticiple: 'klätt av mig' }
    },
    finnish: { main: 'riisuutua', synonyms: [] },
    forms: { present1sg: 'riisuudun', past3sg: 'riisuutui', perfectParticiple: 'riisuutunut' },
    multipleChoice: ['riisua', 'pukeutua', 'riisuttaa', 'riippua', 'ryhdistäytyä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-patient', 'en-pojke'],
    objects: [] },
  { id: 'att-tvatta-sig',
    category: 'Verb', swedish: {
      main: 'att tvätta sig',
      forms: { present1sg: 'tvättar mig', past3sg: 'tvättade sig', perfectParticiple: 'tvättat mig' }
    },
    finnish: { main: 'peseytyä', synonyms: [] },
    forms: { present1sg: 'peseydyn', past3sg: 'peseytyi', perfectParticiple: 'peseytynyt' },
    multipleChoice: ['pestä', 'pesiytyä', 'pukeutua', 'pysähtyä', 'peittyä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-katt', 'en-arbetare'],
    objects: [] },
  { id: 'att-borsta',
    category: 'Verb', swedish: {
      main: 'att borsta',
      forms: { present1sg: 'borstar', past3sg: 'borstade', perfectParticiple: 'borstat' }
    },
    finnish: { main: 'harjata', synonyms: [] },
    forms: { present1sg: 'harjaan', past3sg: 'harjasi', perfectParticiple: 'harjannut' },
    multipleChoice: ['harjoitella', 'harjoittaa', 'kammata', 'harventaa', 'hangata'],
    transitive: true,
    partitive: true,
    subjects: ['en-mamma', 'en-flicka', 'en-tandlakare'],
    objects: ['har', 'en-tand', 'en-hund'] },
  { id: 'att-kamma',
    category: 'Verb', swedish: {
      main: 'att kamma',
      forms: { present1sg: 'kammar', past3sg: 'kammade', perfectParticiple: 'kammat' }
    },
    finnish: { main: 'kammata', synonyms: [] },
    forms: { present1sg: 'kampaan', past3sg: 'kampasi', perfectParticiple: 'kammannut' },
    multipleChoice: ['kammota', 'harjata', 'kaventaa', 'kampittaa', 'kannattaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-flicka', 'en-mamma', 'en-mormor'],
    objects: ['har', 'en-pals'] },
  { id: 'att-satta-sig',
    category: 'Verb', swedish: {
      main: 'att sätta sig',
      forms: { present1sg: 'sätter mig', past3sg: 'satte sig', perfectParticiple: 'satt mig' }
    },
    finnish: { main: 'istuutua', synonyms: [] },
    forms: { present1sg: 'istuudun', past3sg: 'istuutui', perfectParticiple: 'istuutunut' },
    multipleChoice: ['istua', 'istuttaa', 'asettua', 'istuskella', 'irtautua'],
    transitive: false,
    partitive: false,
    subjects: ['en-gast', 'en-elev', 'en-katt'],
    objects: [] },
  { id: 'att-somna',
    category: 'Verb', swedish: {
      main: 'att somna',
      forms: { present1sg: 'somnar', past3sg: 'somnade', perfectParticiple: 'somnat' }
    },
    finnish: { main: 'nukahtaa', synonyms: [] },
    forms: { present1sg: 'nukahdan', past3sg: 'nukahti', perfectParticiple: 'nukahtanut' },
    multipleChoice: ['nukkua', 'nukuttaa', 'naurahtaa', 'nuokkua', 'niiata'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-patient', 'en-mormor'],
    objects: [] },
  { id: 'att-vacka',
    category: 'Verb', swedish: {
      main: 'att väcka',
      forms: { present1sg: 'väcker', past3sg: 'väckte', perfectParticiple: 'väckt' }
    },
    finnish: { main: 'herättää', synonyms: [] },
    forms: { present1sg: 'herätän', past3sg: 'herätti', perfectParticiple: 'herättänyt' },
    multipleChoice: ['herätä', 'heristää', 'herkuttaa', 'hermostua', 'heittää'],
    transitive: true,
    partitive: true,
    subjects: ['en-mamma', 'en-klocka', 'en-tupp'],
    objects: ['ett-barn', 'en-tonaring', 'en-pappa'] },
  { id: 'att-dromma',
    category: 'Verb', swedish: {
      main: 'att drömma',
      forms: { present1sg: 'drömmer', past3sg: 'drömde', perfectParticiple: 'drömt' }
    },
    finnish: { main: 'uneksia', synonyms: [] },
    forms: { present1sg: 'uneksin', past3sg: 'uneksi', perfectParticiple: 'uneksinut' },
    multipleChoice: ['unohtaa', 'uinua', 'nukkua', 'unettaa', 'haaveilla'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-student', 'en-manniska'],
    objects: [] },
  { id: 'att-ta-en-tupplur',
    category: 'Verb', swedish: {
      main: 'att ta en tupplur',
      forms: { present1sg: 'tar en tupplur', past3sg: 'tog en tupplur', perfectParticiple: 'tagit en tupplur' }
    },
    finnish: { main: 'torkahtaa', synonyms: [] },
    forms: { present1sg: 'torkahdan', past3sg: 'torkahti', perfectParticiple: 'torkahtanut' },
    multipleChoice: ['tokaista', 'torjua', 'nukahtaa', 'horjahtaa', 'torkuttaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-pensionar', 'en-katt', 'en-morfar'],
    objects: [] },
  { id: 'att-diska',
    category: 'Verb', swedish: {
      main: 'att diska',
      forms: { present1sg: 'diskar', past3sg: 'diskade', perfectParticiple: 'diskat' }
    },
    finnish: { main: 'tiskata', synonyms: [] },
    forms: { present1sg: 'tiskaan', past3sg: 'tiskasi', perfectParticiple: 'tiskannut' },
    multipleChoice: ['tihkua', 'tiskautua', 'siivota', 'pyyhkiä', 'tislata'],
    transitive: true,
    partitive: false,
    subjects: ['en-pappa', 'en-student', 'en-mamma'],
    objects: ['en-tallrik', 'ett-glas', 'en-kastrull'] },
  { id: 'att-dammsuga',
    category: 'Verb', swedish: {
      main: 'att dammsuga',
      forms: { present1sg: 'dammsuger', past3sg: 'dammsög', perfectParticiple: 'dammsugit' }
    },
    finnish: { main: 'imuroida', synonyms: [] },
    forms: { present1sg: 'imuroin', past3sg: 'imuroi', perfectParticiple: 'imuroinut' },
    multipleChoice: ['imeä', 'imettää', 'siivota', 'lakaista', 'imarrella'],
    transitive: true,
    partitive: false,
    subjects: ['en-pappa', 'en-mamma', 'en-student'],
    objects: ['en-matta', 'ett-golv', 'ett-rum'] },
  { id: 'att-stryka',
    category: 'Verb', swedish: {
      main: 'att stryka',
      forms: { present1sg: 'stryker', past3sg: 'strök', perfectParticiple: 'strukit' }
    },
    finnish: { main: 'silittää', synonyms: [] },
    forms: { present1sg: 'silitän', past3sg: 'silitti', perfectParticiple: 'silittänyt' },
    multipleChoice: ['siirtää', 'silmäillä', 'siivilöidä', 'sivellä', 'selittää'],
    transitive: true,
    partitive: true,
    subjects: ['en-mamma', 'en-pappa'],
    objects: ['en-skjorta', 'ett-lakan', 'en-katt'] },
  { id: 'att-laga',
    category: 'Verb', swedish: {
      main: 'att laga (tillreda)',
      forms: { present1sg: 'tillreder', past3sg: 'tillredde', perfectParticiple: 'tillrett' }
    },
    finnish: { main: 'valmistaa', synonyms: [] },
    forms: { present1sg: 'valmistan', past3sg: 'valmisti', perfectParticiple: 'valmistanut' },
    multipleChoice: ['valmistua', 'valmentaa', 'varmistaa', 'valmistella', 'valvoa'],
    transitive: true,
    partitive: false,
    subjects: ['en-kock', 'en-mormor', 'en-pappa'],
    objects: ['en-middag', 'en-soppa', 'mat'] },
  { id: 'att-steka',
    category: 'Verb', swedish: {
      main: 'att steka',
      forms: { present1sg: 'steker', past3sg: 'stekte', perfectParticiple: 'stekt' }
    },
    finnish: { main: 'paistaa', synonyms: [] },
    forms: { present1sg: 'paistan', past3sg: 'paistoi', perfectParticiple: 'paistanut' },
    multipleChoice: ['paistua', 'keittää', 'paisua', 'paljastaa', 'paahtaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-kock', 'en-pappa', 'en-mormor'],
    objects: ['ett-agg', 'en-korv', 'en-potatis'] },
  { id: 'att-koka-nagot',
    category: 'Verb', swedish: {
      main: 'att koka (något)',
      forms: { present1sg: 'kokar', past3sg: 'kokade', perfectParticiple: 'kokat' }
    },
    finnish: { main: 'keittää', synonyms: [] },
    forms: { present1sg: 'keitän', past3sg: 'keitti', perfectParticiple: 'keittänyt' },
    multipleChoice: ['kiehua', 'keittiö', 'kehittää', 'keittyä', 'heittää'],
    transitive: true,
    partitive: false,
    subjects: ['en-kock', 'en-mamma', 'en-mormor'],
    objects: ['kaffe', 'en-potatis', 'en-grot'] },
  { id: 'att-smaka',
    category: 'Verb', swedish: {
      main: 'att smaka',
      forms: { present1sg: 'smakar', past3sg: 'smakade', perfectParticiple: 'smakat' }
    },
    finnish: { main: 'maistaa', synonyms: [] },
    forms: { present1sg: 'maistan', past3sg: 'maistoi', perfectParticiple: 'maistanut' },
    multipleChoice: ['maistua', 'mahtaa', 'haistaa', 'maksaa', 'maistraatti'],
    transitive: true,
    partitive: true,
    subjects: ['en-kock', 'ett-barn', 'en-gast'],
    objects: ['en-soppa', 'ett-vin', 'en-sas'] },
  { id: 'att-dofta',
    category: 'Verb', swedish: {
      main: 'att dofta',
      forms: { present1sg: 'doftar', past3sg: 'doftade', perfectParticiple: 'doftat' }
    },
    finnish: { main: 'tuoksua', synonyms: [] },
    forms: { present1sg: 'tuoksun', past3sg: 'tuoksui', perfectParticiple: 'tuoksunut' },
    multipleChoice: ['haista', 'tuoda', 'tuoksahtaa', 'tuoksuttaa', 'tuulla'],
    transitive: false,
    partitive: false,
    subjects: ['en-blomma', 'en-ros', 'kaffe'],
    objects: [] },
  { id: 'att-lukta',
    category: 'Verb', swedish: {
      main: 'att lukta',
      forms: { present1sg: 'luktar', past3sg: 'luktade', perfectParticiple: 'luktat' }
    },
    finnish: { main: 'haista', synonyms: [] },
    forms: { present1sg: 'haisen', past3sg: 'haisi', perfectParticiple: 'haissut' },
    multipleChoice: ['haistaa', 'haihtua', 'haistella', 'maistua', 'hajustaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-fisk', 'en-gris', 'en-get'],
    objects: [] },
  { id: 'att-halla',
    category: 'Verb', swedish: {
      main: 'att hälla',
      forms: { present1sg: 'häller', past3sg: 'hällde', perfectParticiple: 'hällt' }
    },
    finnish: { main: 'kaataa', synonyms: [] },
    forms: { present1sg: 'kaadan', past3sg: 'kaatoi', perfectParticiple: 'kaatanut' },
    multipleChoice: ['kaatua', 'kattaa', 'kantaa', 'kaivaa', 'valaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-kock', 'en-gast', 'en-mamma'],
    objects: ['mjolk', 'kaffe', 'vatten'] },
  { id: 'att-blanda',
    category: 'Verb', swedish: {
      main: 'att blanda',
      forms: { present1sg: 'blandar', past3sg: 'blandade', perfectParticiple: 'blandat' }
    },
    finnish: { main: 'sekoittaa', synonyms: [] },
    forms: { present1sg: 'sekoitan', past3sg: 'sekoitti', perfectParticiple: 'sekoittanut' },
    multipleChoice: ['sekoittua', 'sekaantua', 'selittää', 'vatkata', 'seuloa'],
    transitive: true,
    partitive: true,
    subjects: ['en-kock', 'en-mormor'],
    objects: ['en-sas', 'en-deg', 'en-sallad'] },
  { id: 'att-skala',
    category: 'Verb', swedish: {
      main: 'att skala',
      forms: { present1sg: 'skalar', past3sg: 'skalade', perfectParticiple: 'skalat' }
    },
    finnish: { main: 'kuoria', synonyms: [] },
    forms: { present1sg: 'kuorin', past3sg: 'kuori', perfectParticiple: 'kuorinut' },
    multipleChoice: ['kuorsata', 'kuoria kerma', 'kuoriutua', 'kuluttaa', 'kuivata'],
    transitive: true,
    partitive: false,
    subjects: ['en-kock', 'en-pappa', 'ett-barn'],
    objects: ['en-potatis', 'en-apelsin', 'en-banan'] },
  { id: 'att-bita',
    category: 'Verb', swedish: {
      main: 'att bita',
      forms: { present1sg: 'biter', past3sg: 'bet', perfectParticiple: 'bitit' }
    },
    finnish: { main: 'purra', synonyms: [] },
    forms: { present1sg: 'puren', past3sg: 'puri', perfectParticiple: 'purrut' },
    multipleChoice: ['purkaa', 'pureskella', 'puristaa', 'puhua', 'surra'],
    transitive: true,
    partitive: true,
    subjects: ['en-hund', 'en-katt', 'en-mygga'],
    objects: ['ett-apple', 'en-pinne', 'ett-ben-skelett'] },
  { id: 'att-tugga',
    category: 'Verb', swedish: {
      main: 'att tugga',
      forms: { present1sg: 'tuggar', past3sg: 'tuggade', perfectParticiple: 'tuggat' }
    },
    finnish: { main: 'pureskella', synonyms: [] },
    forms: { present1sg: 'pureskelen', past3sg: 'pureskeli', perfectParticiple: 'pureskellut' },
    multipleChoice: ['purra', 'purskahtaa', 'puristella', 'purkautua', 'niellä'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-ko', 'en-hund'],
    objects: ['mat', 'en-smorgas', 'kott'] },
  { id: 'att-svalja',
    category: 'Verb', swedish: {
      main: 'att svälja',
      forms: { present1sg: 'sväljer', past3sg: 'svalde', perfectParticiple: 'svalt' }
    },
    finnish: { main: 'niellä', synonyms: [] },
    forms: { present1sg: 'nielen', past3sg: 'nieli', perfectParticiple: 'niellyt' },
    multipleChoice: ['niellä väärin', 'niiata', 'pureskella', 'neuloa', 'nielaista'],
    transitive: true,
    partitive: false,
    subjects: ['en-patient', 'en-orm', 'ett-barn'],
    objects: ['en-medicin', 'vatten', 'mat'] },
  { id: 'att-handla',
    category: 'Verb', swedish: {
      main: 'att handla (shoppa)',
      forms: { present1sg: 'handlar', past3sg: 'handlade', perfectParticiple: 'handlat' }
    },
    finnish: { main: 'käydä ostoksilla', synonyms: [] },
    forms: { present1sg: 'käyn ostoksilla', past3sg: 'kävi ostoksilla', perfectParticiple: 'käynyt ostoksilla' },
    multipleChoice: ['käydä kylässä', 'käydä töissä', 'ostaa', 'käydä kaupaksi', 'käydä kävelyllä'],
    transitive: false,
    partitive: false,
    subjects: ['en-familj', 'en-kund', 'en-pensionar'],
    objects: [] },
  { id: 'att-ge-rad',
    category: 'Verb', swedish: {
      main: 'att ge råd',
      forms: { present1sg: 'ger råd', past3sg: 'gav råd', perfectParticiple: 'gett råd' }
    },
    finnish: { main: 'neuvoa', synonyms: [] },
    forms: { present1sg: 'neuvon', past3sg: 'neuvoi', perfectParticiple: 'neuvonut' },
    multipleChoice: ['neuvotella', 'neuloa', 'ohjata', 'nuijia', 'neuvottaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-mormor', 'en-lakare', 'en-larare'],
    objects: ['en-student', 'en-kund', 'en-patient'] },
  { id: 'att-upprepa',
    category: 'Verb', swedish: {
      main: 'att upprepa',
      forms: { present1sg: 'upprepar', past3sg: 'upprepade', perfectParticiple: 'upprepat' }
    },
    finnish: { main: 'toistaa', synonyms: [] },
    forms: { present1sg: 'toistan', past3sg: 'toisti', perfectParticiple: 'toistanut' },
    multipleChoice: ['toistua', 'toivottaa', 'toimittaa', 'kertoa', 'toitottaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare', 'en-elev', 'en-talare'],
    objects: ['en-fraga', 'ett-ord', 'en-mening'] },
  { id: 'att-oversatta',
    category: 'Verb', swedish: {
      main: 'att översätta',
      forms: { present1sg: 'översätter', past3sg: 'översatte', perfectParticiple: 'översatt' }
    },
    finnish: { main: 'kääntää', synonyms: [] },
    forms: { present1sg: 'käännän', past3sg: 'käänsi', perfectParticiple: 'kääntänyt' },
    multipleChoice: ['kääntyä', 'käyttää', 'vääntää', 'käärittää', 'käännyttää'],
    transitive: true,
    partitive: false,
    subjects: ['en-student', 'en-larare'],
    objects: ['en-text', 'en-bok', 'en-mening'] },
  { id: 'att-vanda',
    category: 'Verb', swedish: {
      main: 'att vända',
      forms: { present1sg: 'vänder', past3sg: 'vände', perfectParticiple: 'vänt' }
    },
    finnish: { main: 'kääntyä', synonyms: [] },
    forms: { present1sg: 'käännyn', past3sg: 'kääntyi', perfectParticiple: 'kääntynyt' },
    multipleChoice: ['kääntää', 'kääriytyä', 'vääntyä', 'käyttäytyä', 'kaartaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-bil', 'en-buss', 'vind'],
    objects: [] },
  { id: 'att-betyda',
    category: 'Verb', swedish: {
      main: 'att betyda',
      forms: { present1sg: 'betyder', past3sg: 'betydde', perfectParticiple: 'betytt' }
    },
    finnish: { main: 'tarkoittaa', synonyms: [] },
    forms: { present1sg: 'tarkoitan', past3sg: 'tarkoitti', perfectParticiple: 'tarkoittanut' },
    multipleChoice: ['tarkistaa', 'tarkentaa', 'merkitä', 'tarkastaa', 'tarjota'],
    transitive: true,
    partitive: false,
    subjects: ['ett-ord', 'en-mening'],
    objects: ['en-sak'] },
  { id: 'att-uttala',
    category: 'Verb', swedish: {
      main: 'att uttala',
      forms: { present1sg: 'uttalar', past3sg: 'uttalade', perfectParticiple: 'uttalat' }
    },
    finnish: { main: 'ääntää', synonyms: [] },
    forms: { present1sg: 'äännän', past3sg: 'äänsi', perfectParticiple: 'ääntänyt' },
    multipleChoice: ['äänestää', 'äännellä', 'ääneen', 'ärsyttää', 'kääntää'],
    transitive: true,
    partitive: false,
    subjects: ['en-elev', 'en-student', 'en-talare'],
    objects: ['ett-ord', 'ett-namn', 'en-bokstav'] },
  { id: 'att-lasa-hogt',
    category: 'Verb', swedish: {
      main: 'att läsa högt',
      forms: { present1sg: 'läser högt', past3sg: 'läste högt', perfectParticiple: 'läst högt' }
    },
    finnish: { main: 'lukea ääneen', synonyms: [] },
    forms: { present1sg: 'luen ääneen', past3sg: 'luki ääneen', perfectParticiple: 'lukenut ääneen' },
    multipleChoice: ['lukea hiljaa', 'laulaa ääneen', 'sanoa ääneen', 'lukea läksyt', 'lukita ovi'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare', 'en-mormor', 'en-elev'],
    objects: ['en-saga', 'en-text', 'en-bok'] },
  { id: 'att-diskutera',
    category: 'Verb', swedish: {
      main: 'att diskutera',
      forms: { present1sg: 'diskuterar', past3sg: 'diskuterade', perfectParticiple: 'diskuterat' }
    },
    finnish: { main: 'keskustella', synonyms: [] },
    forms: { present1sg: 'keskustelen', past3sg: 'keskusteli', perfectParticiple: 'keskustellut' },
    multipleChoice: ['keskeyttää', 'keskittyä', 'jutella', 'kestää', 'väitellä'],
    transitive: false,
    partitive: false,
    subjects: ['en-kollega', 'en-student', 'en-regering'],
    objects: [] },
  { id: 'att-smaprata',
    category: 'Verb', swedish: {
      main: 'att småprata',
      forms: { present1sg: 'småpratar', past3sg: 'småpratade', perfectParticiple: 'småpratat' }
    },
    finnish: { main: 'jutella', synonyms: [] },
    forms: { present1sg: 'juttelen', past3sg: 'jutteli', perfectParticiple: 'jutellut' },
    multipleChoice: ['juttu', 'juhlia', 'juksata', 'keskustella', 'juoruta'],
    transitive: false,
    partitive: false,
    subjects: ['en-granne', 'en-van', 'en-kollega'],
    objects: [] },
  { id: 'att-pasta',
    category: 'Verb', swedish: {
      main: 'att påstå',
      forms: { present1sg: 'påstår', past3sg: 'påstod', perfectParticiple: 'påstått' }
    },
    finnish: { main: 'väittää', synonyms: [] },
    forms: { present1sg: 'väitän', past3sg: 'väitti', perfectParticiple: 'väittänyt' },
    multipleChoice: ['väistää', 'välittää', 'väittää vastaan', 'välttää', 'väitellä'],
    transitive: true,
    partitive: false,
    subjects: ['en-polis', 'en-talare', 'en-granne'],
    objects: ['en-sak'] },
  { id: 'att-halla-med',
    category: 'Verb', swedish: {
      main: 'att hålla med',
      forms: { present1sg: 'håller med', past3sg: 'höll med', perfectParticiple: 'hållit med' }
    },
    finnish: { main: 'olla samaa mieltä', synonyms: [] },
    forms: { present1sg: 'olen samaa mieltä', past3sg: 'oli samaa mieltä', perfectParticiple: 'ollut samaa mieltä' },
    multipleChoice: ['olla eri mieltä', 'olla hyvällä tuulella', 'olla samanlainen', 'olla mielissään', 'olla samassa'],
    transitive: false,
    partitive: false,
    subjects: ['en-kollega', 'en-van', 'en-chef'],
    objects: [] },
  { id: 'att-grala',
    category: 'Verb', swedish: {
      main: 'att gräla',
      forms: { present1sg: 'grälar', past3sg: 'grälade', perfectParticiple: 'grälat' }
    },
    finnish: { main: 'riidellä', synonyms: [] },
    forms: { present1sg: 'riitelen', past3sg: 'riiteli', perfectParticiple: 'riidellyt' },
    multipleChoice: ['riittää', 'riisua', 'tapella', 'riemuita', 'riidata'],
    transitive: false,
    partitive: false,
    subjects: ['en-bror', 'en-syster', 'en-granne'],
    objects: [] },
  { id: 'att-slass',
    category: 'Verb', swedish: {
      main: 'att slåss',
      forms: { present1sg: 'slåss', past3sg: 'slogs', perfectParticiple: 'slagits' }
    },
    finnish: { main: 'tapella', synonyms: [] },
    forms: { present1sg: 'tappelen', past3sg: 'tappeli', perfectParticiple: 'tapellut' },
    multipleChoice: ['tavata', 'tappaa', 'riidellä', 'taputtaa', 'taistella'],
    transitive: false,
    partitive: false,
    subjects: ['en-pojke', 'en-katt', 'en-tupp'],
    objects: [] },
  { id: 'att-be-om-ursakt',
    category: 'Verb', swedish: {
      main: 'att be om ursäkt',
      forms: { present1sg: 'ber om ursäkt', past3sg: 'bad om ursäkt', perfectParticiple: 'bett om ursäkt' }
    },
    finnish: { main: 'pyytää anteeksi', synonyms: [] },
    forms: { present1sg: 'pyydän anteeksi', past3sg: 'pyysi anteeksi', perfectParticiple: 'pyytänyt anteeksi' },
    multipleChoice: ['antaa anteeksi', 'pyytää apua', 'pyytää lupaa', 'anoa armoa', 'kiittää'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-pojke', 'en-chef'],
    objects: [] },
  { id: 'att-forlata',
    category: 'Verb', swedish: {
      main: 'att förlåta',
      forms: { present1sg: 'förlåter', past3sg: 'förlät', perfectParticiple: 'förlåtit' }
    },
    finnish: { main: 'antaa anteeksi', synonyms: [] },
    forms: { present1sg: 'annan anteeksi', past3sg: 'antoi anteeksi', perfectParticiple: 'antanut anteeksi' },
    multipleChoice: ['pyytää anteeksi', 'antaa lupa', 'antaa periksi', 'antaa apua', 'unohtaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-mamma', 'en-van', 'en-mormor'],
    objects: [] },
  { id: 'att-halsa',
    category: 'Verb', swedish: {
      main: 'att hälsa',
      forms: { present1sg: 'hälsar', past3sg: 'hälsade', perfectParticiple: 'hälsat' }
    },
    finnish: { main: 'tervehtiä', synonyms: [] },
    forms: { present1sg: 'tervehdin', past3sg: 'tervehti', perfectParticiple: 'tervehtinyt' },
    multipleChoice: ['terveys', 'tervehtyä', 'terästää', 'toivottaa', 'vilkuttaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-granne', 'en-gast', 'en-elev'],
    objects: ['en-granne', 'en-larare', 'en-gast'] },
  { id: 'att-gratulera',
    category: 'Verb', swedish: {
      main: 'att gratulera',
      forms: { present1sg: 'gratulerar', past3sg: 'gratulerade', perfectParticiple: 'gratulerat' }
    },
    finnish: { main: 'onnitella', synonyms: [] },
    forms: { present1sg: 'onnittelen', past3sg: 'onnitteli', perfectParticiple: 'onnitellut' },
    multipleChoice: ['onnistua', 'onnellistaa', 'kiittää', 'juhlia', 'onkia'],
    transitive: true,
    partitive: true,
    subjects: ['en-kollega', 'en-mormor', 'en-gast'],
    objects: ['en-brud', 'en-student', 'en-van'] },
  { id: 'att-rekommendera',
    category: 'Verb', swedish: {
      main: 'att rekommendera',
      forms: { present1sg: 'rekommenderar', past3sg: 'rekommenderade', perfectParticiple: 'rekommenderat' }
    },
    finnish: { main: 'suositella', synonyms: [] },
    forms: { present1sg: 'suosittelen', past3sg: 'suositteli', perfectParticiple: 'suositellut' },
    multipleChoice: ['suosia', 'suudella', 'suunnitella', 'suorittaa', 'ehdottaa'],
    transitive: true,
    partitive: true,
    subjects: ['en-lakare', 'en-forsaljare', 'en-van'],
    objects: ['en-bok', 'en-film', 'en-restaurang'] },
  { id: 'att-erbjuda',
    category: 'Verb', swedish: {
      main: 'att erbjuda',
      forms: { present1sg: 'erbjuder', past3sg: 'erbjöd', perfectParticiple: 'erbjudit' }
    },
    finnish: { main: 'tarjota', synonyms: [] },
    forms: { present1sg: 'tarjoan', past3sg: 'tarjosi', perfectParticiple: 'tarjonnut' },
    multipleChoice: ['tarjoilla', 'tarjoutua', 'tarvita', 'torjua', 'tarjeta'],
    transitive: true,
    partitive: false,
    subjects: ['ett-foretag', 'en-restaurang', 'en-granne'],
    objects: ['ett-jobb', 'kaffe', 'en-rabatt'] },
  { id: 'att-bestalla',
    category: 'Verb', swedish: {
      main: 'att beställa',
      forms: { present1sg: 'beställer', past3sg: 'beställde', perfectParticiple: 'beställt' }
    },
    finnish: { main: 'tilata', synonyms: [] },
    forms: { present1sg: 'tilaan', past3sg: 'tilasi', perfectParticiple: 'tilannut' },
    multipleChoice: ['tilittää', 'varata', 'tilastoida', 'tilkitä', 'ostaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-gast', 'en-kund', 'en-student'],
    objects: ['en-taxi', 'en-middag', 'ett-paket'] },
  { id: 'att-boka',
    category: 'Verb', swedish: {
      main: 'att boka',
      forms: { present1sg: 'bokar', past3sg: 'bokade', perfectParticiple: 'bokat' }
    },
    finnish: { main: 'varata', synonyms: [] },
    forms: { present1sg: 'varaan', past3sg: 'varasi', perfectParticiple: 'varannut' },
    multipleChoice: ['varastaa', 'varustaa', 'varoa', 'tilata', 'varastoida'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-familj', 'en-gast'],
    objects: ['en-biljett', 'ett-hotell', 'en-resa'] },
  { id: 'att-avboka',
    category: 'Verb', swedish: {
      main: 'att avboka',
      forms: { present1sg: 'avbokar', past3sg: 'avbokade', perfectParticiple: 'avbokat' }
    },
    finnish: { main: 'peruuttaa', synonyms: [] },
    forms: { present1sg: 'peruutan', past3sg: 'peruutti', perfectParticiple: 'peruuttanut' },
    multipleChoice: ['peruuntua', 'peruskorjata', 'varata', 'periytyä', 'perustaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-patient', 'en-gast'],
    objects: ['en-resa', 'ett-mote', 'en-biljett'] },
  { id: 'att-ta-emot',
    category: 'Verb', swedish: {
      main: 'att få (motta)',
      forms: { present1sg: 'mottar', past3sg: 'mottog', perfectParticiple: 'mottagit' }
    },
    finnish: { main: 'vastaanottaa', synonyms: [] },
    forms: { present1sg: 'vastaanotan', past3sg: 'vastaanotti', perfectParticiple: 'vastaanottanut' },
    multipleChoice: ['vastata', 'vastustaa', 'vastailla', 'ottaa', 'vastustella'],
    transitive: true,
    partitive: false,
    subjects: ['en-kund', 'en-student', 'en-brud'],
    objects: ['ett-paket', 'ett-brev', 'en-present'] },
  { id: 'att-donera',
    category: 'Verb', swedish: {
      main: 'att donera',
      forms: { present1sg: 'donerar', past3sg: 'donerade', perfectParticiple: 'donerat' }
    },
    finnish: { main: 'lahjoittaa', synonyms: [] },
    forms: { present1sg: 'lahjoitan', past3sg: 'lahjoitti', perfectParticiple: 'lahjoittanut' },
    multipleChoice: ['lahjoa', 'lahota', 'lohduttaa', 'lainata', 'lahdata'],
    transitive: true,
    partitive: false,
    subjects: ['ett-foretag', 'en-familj', 'en-pensionar'],
    objects: ['pengar', 'blod', 'klader'] },
  { id: 'att-samla',
    category: 'Verb', swedish: {
      main: 'att samla',
      forms: { present1sg: 'samlar', past3sg: 'samlade', perfectParticiple: 'samlat' }
    },
    finnish: { main: 'kerätä', synonyms: [] },
    forms: { present1sg: 'kerään', past3sg: 'keräsi', perfectParticiple: 'kerännyt' },
    multipleChoice: ['kerjätä', 'kertoa', 'kerrata', 'keräytyä', 'kierrättää'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-ekorre', 'en-pensionar'],
    objects: ['en-svamp', 'en-sten', 'ett-bar'] },
  { id: 'att-dela',
    category: 'Verb', swedish: {
      main: 'att dela',
      forms: { present1sg: 'delar', past3sg: 'delade', perfectParticiple: 'delat' }
    },
    finnish: { main: 'jakaa', synonyms: [] },
    forms: { present1sg: 'jaan', past3sg: 'jakoi', perfectParticiple: 'jakanut' },
    multipleChoice: ['jaksaa', 'jatkaa', 'jakautua', 'jauhaa', 'jahdata'],
    transitive: true,
    partitive: false,
    subjects: ['en-mamma', 'en-larare', 'en-van'],
    objects: ['en-kaka', 'ett-godis'] },
  { id: 'att-knyta',
    category: 'Verb', swedish: {
      main: 'att knyta',
      forms: { present1sg: 'knyter', past3sg: 'knöt', perfectParticiple: 'knutit' }
    },
    finnish: { main: 'sitoa', synonyms: [] },
    forms: { present1sg: 'sidon', past3sg: 'sitoi', perfectParticiple: 'sitonut' },
    multipleChoice: ['sitoutua', 'siirtää', 'sietää', 'solmia', 'siteerata'],
    transitive: true,
    partitive: false,
    subjects: ['ett-barn', 'en-pappa', 'en-sjukskoterska'],
    objects: ['ett-rep', 'en-halsduk', 'en-sko'] },
  { id: 'att-fasta',
    category: 'Verb', swedish: {
      main: 'att fästa',
      forms: { present1sg: 'fäster', past3sg: 'fäste', perfectParticiple: 'fäst' }
    },
    finnish: { main: 'kiinnittää', synonyms: [] },
    forms: { present1sg: 'kiinnitän', past3sg: 'kiinnitti', perfectParticiple: 'kiinnittänyt' },
    multipleChoice: ['kiinnittyä', 'kiinnostaa', 'kiihdyttää', 'kiristää', 'kiinnostua'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'en-klattrare', 'en-sjukskoterska'],
    objects: ['ett-rep', 'en-bild', 'en-flagga'] },
  { id: 'att-oka',
    category: 'Verb', swedish: {
      main: 'att öka',
      forms: { present1sg: 'ökar', past3sg: 'ökade', perfectParticiple: 'ökat' }
    },
    finnish: { main: 'lisätä', synonyms: [] },
    forms: { present1sg: 'lisään', past3sg: 'lisäsi', perfectParticiple: 'lisännyt' },
    multipleChoice: ['lisääntyä', 'liittää', 'liioitella', 'kasvaa', 'lisensoida'],
    transitive: true,
    partitive: false,
    subjects: ['ett-foretag', 'en-kock', 'en-regering'],
    objects: ['en-vikt', 'en-lon', 'salt'] },
  { id: 'att-minska',
    category: 'Verb', swedish: {
      main: 'att minska',
      forms: { present1sg: 'minskar', past3sg: 'minskade', perfectParticiple: 'minskat' }
    },
    finnish: { main: 'vähentää', synonyms: [] },
    forms: { present1sg: 'vähennän', past3sg: 'vähensi', perfectParticiple: 'vähentänyt' },
    multipleChoice: ['vähentyä', 'vähätellä', 'vahvistaa', 'pienentyä', 'väheksyä'],
    transitive: true,
    partitive: false,
    subjects: ['ett-foretag', 'en-regering'],
    objects: ['en-skatt', 'en-vikt', 'trafik'] },
  { id: 'att-vaxa',
    category: 'Verb', swedish: {
      main: 'att växa',
      forms: { present1sg: 'växer', past3sg: 'växte', perfectParticiple: 'vuxit' }
    },
    finnish: { main: 'kasvaa', synonyms: [] },
    forms: { present1sg: 'kasvan', past3sg: 'kasvoi', perfectParticiple: 'kasvanut' },
    multipleChoice: ['kasvattaa', 'kastaa', 'kasvot', 'kaivaa', 'kaatua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'ett-trad', 'en-vaxt'],
    objects: [] },
  { id: 'att-forandras',
    category: 'Verb', swedish: {
      main: 'att förändras',
      forms: { present1sg: 'förändras', past3sg: 'förändrades', perfectParticiple: 'förändrats' }
    },
    finnish: { main: 'muuttua', synonyms: [] },
    forms: { present1sg: 'muutun', past3sg: 'muuttui', perfectParticiple: 'muuttunut' },
    multipleChoice: ['muuttaa', 'muistua', 'muodostua', 'muunnella', 'muotoilla'],
    transitive: false,
    partitive: false,
    subjects: ['vader', 'en-stad', 'en-varld'],
    objects: [] },
  { id: 'att-handa',
    category: 'Verb', impersonal: true, swedish: {
      main: 'att hända',
      forms: { present1sg: 'händer', past3sg: 'hände', perfectParticiple: 'hänt' }
    },
    finnish: { main: 'tapahtua', synonyms: [] },
    forms: { present1sg: 'tapahtuu', past3sg: 'tapahtui', perfectParticiple: 'tapahtunut' },
    multipleChoice: ['tapahtuma', 'tapella', 'tavata', 'tapaaminen', 'sattumoisin'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-finnas',
    category: 'Verb', swedish: { main: 'det finns' },
    finnish: { main: 'on olemassa', synonyms: [] },
    multipleChoice: ['on olemaan', 'on olemassaan', 'ovat olemaan', 'on oleva', 'on olematta'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-racka',
    category: 'Verb', swedish: { main: 'det räcker för mig' },
    finnish: { main: 'minulle riittää', synonyms: [] },
    multipleChoice: ['minä riittää', 'minun riittää', 'minua riittää', 'minuun riittää', 'minulle riitelee'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-sakna',
    category: 'Verb', swedish: {
      main: 'att sakna',
      forms: { present1sg: 'saknar', past3sg: 'saknade', perfectParticiple: 'saknat' }
    },
    finnish: { main: 'kaivata', synonyms: [] },
    forms: { present1sg: 'kaipaan', past3sg: 'kaipasi', perfectParticiple: 'kaivannut' },
    multipleChoice: ['kaivaa', 'kaivella', 'kaikaa', 'puuttua', 'kaataa'],
    transitive: true,
    partitive: true,
    subjects: ['en-mormor', 'ett-barn', 'en-hund'],
    objects: ['en-van', 'en-mamma', 'en-familj'] },
  { id: 'att-fattas',
    category: 'Verb', swedish: { main: 'det fattas mig' },
    finnish: { main: 'minulta puuttuu', synonyms: [] },
    multipleChoice: ['minulle puuttuu', 'minun puuttuu', 'minä puuttuu', 'minua puuttuu', 'minulta puutuu'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-passa',
    category: 'Verb', swedish: {
      main: 'att passa',
      forms: { present1sg: 'passar', past3sg: 'passade', perfectParticiple: 'passat' }
    },
    finnish: { main: 'sopia', synonyms: [] },
    forms: { present1sg: 'sovin', past3sg: 'sopi', perfectParticiple: 'sopinut' },
    multipleChoice: ['sopeutua', 'soittaa', 'sovittaa', 'sotkea', 'soida'],
    transitive: false,
    partitive: false,
    subjects: ['en-klanning', 'en-farg', 'en-tidpunkt'],
    objects: [] },
  { id: 'att-se-ut',
    category: 'Verb', swedish: {
      main: 'att se ut',
      forms: { present1sg: 'ser ut', past3sg: 'såg ut', perfectParticiple: 'sett ut' }
    },
    finnish: { main: 'näyttää joltakin', synonyms: [] },
    forms: { present1sg: 'näytän joltakin', past3sg: 'näytti joltakin', perfectParticiple: 'näyttänyt joltakin' },
    multipleChoice: ['näyttää jollekin', 'näytellä jotakin', 'näkyä jossakin', 'nähdä jotakin', 'näyttäytyä jollekin'],
    transitive: false,
    partitive: false,
    subjects: ['en-kaka', 'ett-moln', 'en-byggnad'],
    objects: [] },
  { id: 'att-verka',
    category: 'Verb', swedish: {
      main: 'att verka',
      forms: { present1sg: 'verkar', past3sg: 'verkade', perfectParticiple: 'verkat' }
    },
    finnish: { main: 'vaikuttaa', synonyms: [] },
    forms: { present1sg: 'vaikutan', past3sg: 'vaikutti', perfectParticiple: 'vaikuttanut' },
    multipleChoice: ['vaikeutua', 'vaieta', 'valittaa', 'vaikuttua', 'vaivata'],
    transitive: false,
    partitive: false,
    subjects: ['en-man', 'en-losning', 'en-medicin'],
    objects: [] },
  { id: 'att-marka',
    category: 'Verb', swedish: {
      main: 'att märka',
      forms: { present1sg: 'märker', past3sg: 'märkte', perfectParticiple: 'märkt' }
    },
    finnish: { main: 'huomata', synonyms: [] },
    forms: { present1sg: 'huomaan', past3sg: 'huomasi', perfectParticiple: 'huomannut' },
    multipleChoice: ['huomauttaa', 'huomioida', 'huolata', 'huuhdella', 'huomenna'],
    transitive: true,
    partitive: false,
    subjects: ['en-larare', 'en-polis', 'en-mamma'],
    objects: ['ett-misstag', 'en-doft', 'en-utveckling'] },
  { id: 'att-kanna-igen',
    category: 'Verb', swedish: {
      main: 'att känna igen',
      forms: { present1sg: 'känner igen', past3sg: 'kände igen', perfectParticiple: 'känt igen' }
    },
    finnish: { main: 'tunnistaa', synonyms: [] },
    forms: { present1sg: 'tunnistan', past3sg: 'tunnisti', perfectParticiple: 'tunnistanut' },
    multipleChoice: ['tunnustaa', 'tuntea', 'tunnelmoida', 'tunkeutua', 'tunnustella'],
    transitive: true,
    partitive: false,
    subjects: ['en-polis', 'en-hund', 'ett-barn'],
    objects: ['en-rost', 'en-person', 'en-doft'] },
  { id: 'att-anta',
    category: 'Verb', swedish: {
      main: 'att anta',
      forms: { present1sg: 'antar', past3sg: 'antog', perfectParticiple: 'antagit' }
    },
    finnish: { main: 'olettaa', synonyms: [] },
    forms: { present1sg: 'oletan', past3sg: 'oletti', perfectParticiple: 'olettanut' },
    multipleChoice: ['odottaa', 'arvata', 'ohittaa', 'ojentaa', 'luulla'],
    transitive: true,
    partitive: false,
    subjects: ['en-polis', 'en-lakare'],
    objects: ['en-sak'] },
  { id: 'att-minnas-tillbaka',
    category: 'Verb', swedish: {
      main: 'att minnas tillbaka',
      forms: { present1sg: 'minns tillbaka', past3sg: 'mindes tillbaka', perfectParticiple: 'mints tillbaka' }
    },
    finnish: { main: 'muistella', synonyms: [] },
    forms: { present1sg: 'muistelen', past3sg: 'muisteli', perfectParticiple: 'muistellut' },
    multipleChoice: ['muistaa', 'muistuttaa', 'muistuttua', 'musteta', 'mutista'],
    transitive: true,
    partitive: true,
    subjects: ['en-mormor', 'en-pensionar', 'en-morfar'],
    objects: ['en-resa', 'en-sommarnatt', 'en-historia'] },
  { id: 'att-bestamma-sig',
    category: 'Verb', swedish: {
      main: 'att bestämma sig',
      forms: { present1sg: 'bestämmer mig', past3sg: 'bestämde sig', perfectParticiple: 'bestämt mig' }
    },
    finnish: { main: 'tehdä päätös', synonyms: [] },
    forms: { present1sg: 'teen päätöksen', past3sg: 'teki päätöksen', perfectParticiple: 'tehnyt päätöksen' },
    multipleChoice: ['tehdä päätelmä', 'päättää päivä', 'tehdä töitä', 'tehdä päätä', 'tehdä virhe'],
    transitive: false,
    partitive: false,
    subjects: ['en-chef', 'en-kund', 'en-regering'],
    objects: [] },
  { id: 'att-undra',
    category: 'Verb', swedish: {
      main: 'att undra',
      forms: { present1sg: 'undrar', past3sg: 'undrade', perfectParticiple: 'undrat' }
    },
    finnish: { main: 'ihmetellä', synonyms: [] },
    forms: { present1sg: 'ihmettelen', past3sg: 'ihmetteli', perfectParticiple: 'ihmetellyt' },
    multipleChoice: ['ihailla', 'ihastella', 'ihastua', 'ilmoitella', 'ilakoida'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-elev', 'en-granne'],
    objects: ['ett-ljud', 'en-nyhet', 'en-situation'] },
  { id: 'att-njuta',
    category: 'Verb', swedish: { main: 'jag njuter av det' },
    finnish: { main: 'minä nautin siitä', synonyms: [] },
    multipleChoice: ['minä nautin sitä', 'minä nautin sen', 'minä nautin sille', 'minä nautin siihen', 'minä nauran siitä'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-ha-roligt',
    category: 'Verb', swedish: {
      main: 'att ha roligt',
      forms: { present1sg: 'har roligt', past3sg: 'hade roligt', perfectParticiple: 'haft roligt' }
    },
    finnish: { main: 'pitää hauskaa', synonyms: [] },
    forms: { present1sg: 'pidän hauskaa', past3sg: 'piti hauskaa', perfectParticiple: 'pitänyt hauskaa' },
    multipleChoice: ['pitää huolta', 'pitää kiinni', 'pitää hauskana', 'pitää hiljaa', 'pitää huonona'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-gast', 'en-van'],
    objects: [] },
  { id: 'att-trivas',
    category: 'Verb', swedish: {
      main: 'att trivas',
      forms: { present1sg: 'trivs', past3sg: 'trivdes', perfectParticiple: 'trivts' }
    },
    finnish: { main: 'viihtyä', synonyms: [] },
    forms: { present1sg: 'viihdyn', past3sg: 'viihtyi', perfectParticiple: 'viihtynyt' },
    multipleChoice: ['viihdyttää', 'viipyä', 'viiletä', 'viiltyä', 'vihjautua'],
    transitive: false,
    partitive: false,
    subjects: ['en-student', 'en-katt', 'en-familj'],
    objects: [] },
  { id: 'att-sorja',
    category: 'Verb', swedish: {
      main: 'att sörja',
      forms: { present1sg: 'sörjer', past3sg: 'sörjde', perfectParticiple: 'sörjt' }
    },
    finnish: { main: 'surra', synonyms: [] },
    forms: { present1sg: 'suren', past3sg: 'suri', perfectParticiple: 'surrut' },
    multipleChoice: ['surista', 'surmata', 'purra', 'surkutella', 'surffata'],
    transitive: true,
    partitive: true,
    subjects: ['en-familj', 'en-mormor', 'en-van'],
    objects: ['en-van', 'en-hund', 'en-dod'] },
  { id: 'att-bli-arg',
    category: 'Verb', swedish: {
      main: 'att bli arg',
      forms: { present1sg: 'blir arg', past3sg: 'blev arg', perfectParticiple: 'blivit arg' }
    },
    finnish: { main: 'suuttua', synonyms: [] },
    forms: { present1sg: 'suutun', past3sg: 'suuttui', perfectParticiple: 'suuttunut' },
    multipleChoice: ['suudella', 'suuntautua', 'suututtaa', 'sattua', 'suostua'],
    transitive: false,
    partitive: false,
    subjects: ['en-chef', 'en-geting', 'en-tonaring'],
    objects: [] },
  { id: 'att-bli-radd',
    category: 'Verb', swedish: {
      main: 'att bli rädd',
      forms: { present1sg: 'blir rädd', past3sg: 'blev rädd', perfectParticiple: 'blivit rädd' }
    },
    finnish: { main: 'pelästyä', synonyms: [] },
    forms: { present1sg: 'pelästyn', past3sg: 'pelästyi', perfectParticiple: 'pelästynyt' },
    multipleChoice: ['pelätä', 'pelastaa', 'pelästyttää', 'pelehtiä', 'pelastua'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-hare', 'en-hast'],
    objects: [] },
  { id: 'att-bli-forvanad',
    category: 'Verb', swedish: {
      main: 'att bli förvånad',
      forms: { present1sg: 'blir förvånad', past3sg: 'blev förvånad', perfectParticiple: 'blivit förvånad' }
    },
    finnish: { main: 'yllättyä', synonyms: [] },
    forms: { present1sg: 'yllätyn', past3sg: 'yllättyi', perfectParticiple: 'yllättynyt' },
    multipleChoice: ['yllättää', 'ylittää', 'ylistyä', 'yltyä', 'ylentyä'],
    transitive: false,
    partitive: false,
    subjects: ['en-gast', 'en-mamma', 'en-larare'],
    objects: [] },
  { id: 'att-trottna',
    category: 'Verb', swedish: {
      main: 'att tröttna',
      forms: { present1sg: 'tröttnar', past3sg: 'tröttnade', perfectParticiple: 'tröttnat' }
    },
    finnish: { main: 'kyllästyä', synonyms: [] },
    forms: { present1sg: 'kyllästyn', past3sg: 'kyllästyi', perfectParticiple: 'kyllästynyt' },
    multipleChoice: ['kyllästää', 'kylpeä', 'kylmetä', 'väsyä', 'kyseenalaistaa'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-tonaring', 'en-elev'],
    objects: [] },
  { id: 'att-bli-sjuk',
    category: 'Verb', swedish: {
      main: 'att bli sjuk',
      forms: { present1sg: 'blir sjuk', past3sg: 'blev sjuk', perfectParticiple: 'blivit sjuk' }
    },
    finnish: { main: 'sairastua', synonyms: [] },
    forms: { present1sg: 'sairastun', past3sg: 'sairastui', perfectParticiple: 'sairastunut' },
    multipleChoice: ['sairastaa', 'sairaala', 'saarnata', 'sairastuttaa', 'säikähtää'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-patient', 'en-arbetare'],
    objects: [] },
  { id: 'att-bli-frisk',
    category: 'Verb', swedish: {
      main: 'att bli frisk',
      forms: { present1sg: 'blir frisk', past3sg: 'blev frisk', perfectParticiple: 'blivit frisk' }
    },
    finnish: { main: 'parantua', synonyms: [] },
    forms: { present1sg: 'parannun', past3sg: 'parantui', perfectParticiple: 'parantunut' },
    multipleChoice: ['parantaa', 'paistaa', 'parahtaa', 'paleltua', 'paeta'],
    transitive: false,
    partitive: false,
    subjects: ['en-patient', 'ett-barn', 'en-hund'],
    objects: [] },
  { id: 'att-skada',
    category: 'Verb', swedish: {
      main: 'att skada',
      forms: { present1sg: 'skadar', past3sg: 'skadade', perfectParticiple: 'skadat' }
    },
    finnish: { main: 'vahingoittaa', synonyms: [] },
    forms: { present1sg: 'vahingoitan', past3sg: 'vahingoitti', perfectParticiple: 'vahingoittanut' },
    multipleChoice: ['vahingoittua', 'vahvistaa', 'vaihtaa', 'vahtia', 'vaivata'],
    transitive: true,
    partitive: true,
    subjects: ['en-storm', 'en-katt', 'ett-gift'],
    objects: ['hud', 'en-lunga', 'ett-trad'] },
  { id: 'att-gora-ont',
    category: 'Verb', swedish: { main: 'det gör ont i mig' },
    finnish: { main: 'minuun sattuu', synonyms: [] },
    multipleChoice: ['minä sattuu', 'minulle sattuu', 'minun sattuu', 'minulta sattuu', 'minuun sataa'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-hosta',
    category: 'Verb', swedish: {
      main: 'att hosta',
      forms: { present1sg: 'hostar', past3sg: 'hostade', perfectParticiple: 'hostat' }
    },
    finnish: { main: 'yskiä', synonyms: [] },
    forms: { present1sg: 'yskin', past3sg: 'yski', perfectParticiple: 'yskinyt' },
    multipleChoice: ['yskä', 'aivastaa', 'yksinäistyä', 'ryskiä', 'ystävystyä'],
    transitive: false,
    partitive: false,
    subjects: ['en-patient', 'ett-barn', 'en-mormor'],
    objects: [] },
  { id: 'att-nysa',
    category: 'Verb', swedish: {
      main: 'att nysa',
      forms: { present1sg: 'nyser', past3sg: 'nös', perfectParticiple: 'nyst' }
    },
    finnish: { main: 'aivastaa', synonyms: [] },
    forms: { present1sg: 'aivastan', past3sg: 'aivasti', perfectParticiple: 'aivastanut' },
    multipleChoice: ['aivastus', 'aidata', 'aikaistaa', 'yskiä', 'aivopestä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-katt', 'en-patient'],
    objects: [] },
  { id: 'att-svettas',
    category: 'Verb', swedish: {
      main: 'att svettas',
      forms: { present1sg: 'svettas', past3sg: 'svettades', perfectParticiple: 'svettats' }
    },
    finnish: { main: 'hikoilla', synonyms: [] },
    forms: { present1sg: 'hikoilen', past3sg: 'hikoili', perfectParticiple: 'hikoillut' },
    multipleChoice: ['hiihtää', 'hikottaa', 'hiekoittaa', 'himoita', 'hillota'],
    transitive: false,
    partitive: false,
    subjects: ['en-lopare', 'en-arbetare', 'en-klattrare'],
    objects: [] },
  { id: 'att-frysa',
    category: 'Verb', swedish: {
      main: 'att frysa',
      forms: { present1sg: 'fryser', past3sg: 'frös', perfectParticiple: 'frusit' }
    },
    finnish: { main: 'palella', synonyms: [] },
    forms: { present1sg: 'palelen', past3sg: 'paleli', perfectParticiple: 'palellut' },
    multipleChoice: ['palata', 'paleltua', 'palella kuoliaaksi', 'palkita', 'palvella'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-gast', 'en-soldat'],
    objects: [] },
  { id: 'att-fodas',
    category: 'Verb', swedish: {
      main: 'att födas',
      forms: { present1sg: 'föds', past3sg: 'föddes', perfectParticiple: 'fötts' }
    },
    finnish: { main: 'syntyä', synonyms: [] },
    forms: { present1sg: 'synnyn', past3sg: 'syntyi', perfectParticiple: 'syntynyt' },
    multipleChoice: ['synnyttää', 'syttyä', 'syventyä', 'sylkeä', 'säilyä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-bebis', 'en-valp'],
    objects: [] },
  { id: 'att-gifta-sig',
    category: 'Verb', swedish: {
      main: 'att gifta sig',
      forms: { present1sg: 'gifter mig', past3sg: 'gifte sig', perfectParticiple: 'gift mig' }
    },
    finnish: { main: 'mennä naimisiin', synonyms: [] },
    forms: { present1sg: 'menen naimisiin', past3sg: 'meni naimisiin', perfectParticiple: 'mennyt naimisiin' },
    multipleChoice: ['mennä nukkumaan', 'mennä kihloihin', 'mennä naapuriin', 'naida rikkaasti', 'mennä rikki'],
    transitive: false,
    partitive: false,
    subjects: ['en-brud', 'ett-par', 'en-kung'],
    objects: [] },
  { id: 'att-skiljas',
    category: 'Verb', swedish: {
      main: 'att skiljas',
      forms: { present1sg: 'skiljs', past3sg: 'skildes', perfectParticiple: 'skilts' }
    },
    finnish: { main: 'erota', synonyms: [] },
    forms: { present1sg: 'eroan', past3sg: 'erosi', perfectParticiple: 'eronnut' },
    multipleChoice: ['erottaa', 'erottua', 'erehtyä', 'edetä', 'eristyä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-par', 'en-make', 'en-fru'],
    objects: [] },
  { id: 'att-skota',
    category: 'Verb', swedish: {
      main: 'att sköta',
      forms: { present1sg: 'sköter', past3sg: 'skötte', perfectParticiple: 'skött' }
    },
    finnish: { main: 'hoitaa', synonyms: [] },
    forms: { present1sg: 'hoidan', past3sg: 'hoiti', perfectParticiple: 'hoitanut' },
    multipleChoice: ['hoitua', 'houkutella', 'soittaa', 'hoivata', 'hoilata'],
    transitive: true,
    partitive: true,
    subjects: ['en-sjukskoterska', 'en-bonde', 'en-mormor'],
    objects: ['en-patient', 'en-tradgard', 'ett-barn'] },
  { id: 'att-skydda',
    category: 'Verb', swedish: {
      main: 'att skydda',
      forms: { present1sg: 'skyddar', past3sg: 'skyddade', perfectParticiple: 'skyddat' }
    },
    finnish: { main: 'suojella', synonyms: [] },
    forms: { present1sg: 'suojelen', past3sg: 'suojeli', perfectParticiple: 'suojellut' },
    multipleChoice: ['suojata', 'suodattaa', 'suosia', 'suoristaa', 'suudella'],
    transitive: true,
    partitive: true,
    subjects: ['en-polis', 'en-hund', 'en-mamma'],
    objects: ['ett-barn', 'natur', 'en-familj'] },
  { id: 'att-radda',
    category: 'Verb', swedish: {
      main: 'att rädda',
      forms: { present1sg: 'räddar', past3sg: 'räddade', perfectParticiple: 'räddat' }
    },
    finnish: { main: 'pelastaa', synonyms: [] },
    forms: { present1sg: 'pelastan', past3sg: 'pelasti', perfectParticiple: 'pelastanut' },
    multipleChoice: ['pelastua', 'pelästyä', 'pelätä', 'pelata', 'paljastaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-brandman', 'en-lakare', 'en-riddare'],
    objects: ['ett-barn', 'en-katt', 'ett-liv'] },
  { id: 'att-leka',
    category: 'Verb', swedish: {
      main: 'att leka',
      forms: { present1sg: 'leker', past3sg: 'lekte', perfectParticiple: 'lekt' }
    },
    finnish: { main: 'leikkiä', synonyms: [] },
    forms: { present1sg: 'leikin', past3sg: 'leikki', perfectParticiple: 'leikkinyt' },
    multipleChoice: ['leikata', 'pelata', 'leiriytyä', 'leikitellä', 'leipoa'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-valp', 'en-katt'],
    objects: ['en-lek'] },
  { id: 'att-spela-spel',
    category: 'Verb', swedish: {
      main: 'att spela (spel)',
      forms: { present1sg: 'spelar', past3sg: 'spelade', perfectParticiple: 'spelat' }
    },
    finnish: { main: 'pelata', synonyms: [] },
    forms: { present1sg: 'pelaan', past3sg: 'pelasi', perfectParticiple: 'pelannut' },
    multipleChoice: ['pelätä', 'leikkiä', 'pelastaa', 'soittaa', 'pelkistää'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-pojke', 'en-tonaring'],
    objects: ['fotboll', 'ett-spel', 'ishockey'] },
  { id: 'att-aka-skidor',
    category: 'Verb', swedish: {
      main: 'att åka skidor',
      forms: { present1sg: 'åker skidor', past3sg: 'åkte skidor', perfectParticiple: 'åkt skidor' }
    },
    finnish: { main: 'hiihtää', synonyms: [] },
    forms: { present1sg: 'hiihdän', past3sg: 'hiihti', perfectParticiple: 'hiihtänyt' },
    multipleChoice: ['hiipiä', 'hihittää', 'luistella', 'hikoilla', 'hiihdättää'],
    transitive: false,
    partitive: false,
    subjects: ['en-familj', 'en-pensionar', 'en-soldat'],
    objects: [] },
  { id: 'att-aka-skridskor',
    category: 'Verb', swedish: {
      main: 'att åka skridskor',
      forms: { present1sg: 'åker skridskor', past3sg: 'åkte skridskor', perfectParticiple: 'åkt skridskor' }
    },
    finnish: { main: 'luistella', synonyms: [] },
    forms: { present1sg: 'luistelen', past3sg: 'luisteli', perfectParticiple: 'luistellut' },
    multipleChoice: ['luistaa', 'hiihtää', 'liukua', 'luetella', 'liukastella'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-flicka', 'en-pojke'],
    objects: [] },
  { id: 'att-ro',
    category: 'Verb', swedish: {
      main: 'att ro',
      forms: { present1sg: 'ror', past3sg: 'rodde', perfectParticiple: 'rott' }
    },
    finnish: { main: 'soutaa', synonyms: [] },
    forms: { present1sg: 'soudan', past3sg: 'souti', perfectParticiple: 'soutanut' },
    multipleChoice: ['soittaa', 'meloa', 'sotkea', 'solmia', 'soudattaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-morfar', 'en-pappa', 'en-pensionar'],
    objects: [] },
  { id: 'att-campa',
    category: 'Verb', swedish: {
      main: 'att campa',
      forms: { present1sg: 'campar', past3sg: 'campade', perfectParticiple: 'campat' }
    },
    finnish: { main: 'retkeillä', synonyms: [] },
    forms: { present1sg: 'retkeilen', past3sg: 'retkeili', perfectParticiple: 'retkeillyt' },
    multipleChoice: ['retkottaa', 'rentoutua', 'matkailla', 'vaeltaa', 'reistailla'],
    transitive: false,
    partitive: false,
    subjects: ['en-familj', 'en-student', 'en-klattrare'],
    objects: [] },
  { id: 'att-klia',
    category: 'Verb', swedish: { main: 'det kliar på mig' },
    finnish: { main: 'minua kutittaa', synonyms: [] },
    multipleChoice: ['minä kutittaa', 'minun kutittaa', 'minulle kutittaa', 'minuun kutittaa', 'minua kutistaa'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-fotografera',
    category: 'Verb', swedish: {
      main: 'att fotografera',
      forms: { present1sg: 'fotograferar', past3sg: 'fotograferade', perfectParticiple: 'fotograferat' }
    },
    finnish: { main: 'valokuvata', synonyms: [] },
    forms: { present1sg: 'valokuvaan', past3sg: 'valokuvasi', perfectParticiple: 'valokuvannut' },
    multipleChoice: ['valokuva', 'kuvailla', 'valaista', 'kuvitella', 'piirtää'],
    transitive: true,
    partitive: false,
    subjects: ['en-gast', 'en-pappa', 'en-student'],
    objects: ['en-brud', 'ett-landskap', 'en-solnedgang'] },
  { id: 'att-ladda',
    category: 'Verb', swedish: {
      main: 'att ladda',
      forms: { present1sg: 'laddar', past3sg: 'laddade', perfectParticiple: 'laddat' }
    },
    finnish: { main: 'ladata', synonyms: [] },
    forms: { present1sg: 'lataan', past3sg: 'latasi', perfectParticiple: 'ladannut' },
    multipleChoice: ['latistaa', 'lastata', 'laatia', 'ladella', 'laittaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-student', 'en-pappa', 'en-tonaring'],
    objects: ['en-telefon', 'en-dator', 'en-kamera'] },
  { id: 'att-starta',
    category: 'Verb', swedish: {
      main: 'att starta',
      forms: { present1sg: 'startar', past3sg: 'startade', perfectParticiple: 'startat' }
    },
    finnish: { main: 'käynnistää', synonyms: [] },
    forms: { present1sg: 'käynnistän', past3sg: 'käynnisti', perfectParticiple: 'käynnistänyt' },
    multipleChoice: ['käynnistyä', 'käännyttää', 'kiinnittää', 'sammuttaa', 'kävellyttää'],
    transitive: true,
    partitive: false,
    subjects: ['en-forare', 'en-arbetare', 'en-mamma'],
    objects: ['en-motor', 'en-bil', 'en-dator'] },
  { id: 'att-stanga-av',
    category: 'Verb', swedish: {
      main: 'att stänga av',
      forms: { present1sg: 'stänger av', past3sg: 'stängde av', perfectParticiple: 'stängt av' }
    },
    finnish: { main: 'sammuttaa', synonyms: [] },
    forms: { present1sg: 'sammutan', past3sg: 'sammutti', perfectParticiple: 'sammuttanut' },
    multipleChoice: ['sammua', 'sytyttää', 'sammaltaa', 'saavuttaa', 'sulkea'],
    transitive: true,
    partitive: false,
    subjects: ['en-brandman', 'en-pappa', 'en-larare'],
    objects: ['en-tv', 'en-lampa', 'en-radio'] },
  { id: 'att-brinna',
    category: 'Verb', swedish: {
      main: 'att brinna',
      forms: { present1sg: 'brinner', past3sg: 'brann', perfectParticiple: 'brunnit' }
    },
    finnish: { main: 'palaa', synonyms: [] },
    forms: { present1sg: 'palan', past3sg: 'paloi', perfectParticiple: 'palanut' },
    multipleChoice: ['palata', 'polttaa', 'palella', 'palauttaa', 'palkata'],
    transitive: false,
    partitive: false,
    subjects: ['ett-ljus-stearin', 'ett-hus', 'en-skog'],
    objects: [] },
  { id: 'att-smalta',
    category: 'Verb', swedish: {
      main: 'att smälta',
      forms: { present1sg: 'smälter', past3sg: 'smälte', perfectParticiple: 'smält' }
    },
    finnish: { main: 'sulaa', synonyms: [] },
    forms: { present1sg: 'sulan', past3sg: 'suli', perfectParticiple: 'sulanut' },
    multipleChoice: ['sulattaa', 'sulkea', 'sulautua', 'sujua', 'sulostuttaa'],
    transitive: false,
    partitive: false,
    subjects: ['is', 'sno', 'en-glass'],
    objects: [] },
  { id: 'att-frysa-till-is',
    category: 'Verb', swedish: {
      main: 'att frysa till is',
      forms: { present1sg: 'fryser till is', past3sg: 'frös till is', perfectParticiple: 'frusit till is' }
    },
    finnish: { main: 'jäätyä', synonyms: [] },
    forms: { present1sg: 'jäädyn', past3sg: 'jäätyi', perfectParticiple: 'jäätynyt' },
    multipleChoice: ['jäädyttää', 'jäädä', 'jäykistyä', 'palella', 'jäätävä'],
    transitive: false,
    partitive: false,
    subjects: ['en-sjo', 'vatten', 'en-flod'],
    objects: [] },
  { id: 'att-torka',
    category: 'Verb', swedish: {
      main: 'att torka',
      forms: { present1sg: 'torkar', past3sg: 'torkade', perfectParticiple: 'torkat' }
    },
    finnish: { main: 'kuivua', synonyms: [] },
    forms: { present1sg: 'kuivun', past3sg: 'kuivui', perfectParticiple: 'kuivunut' },
    multipleChoice: ['kuivata', 'kuihtua', 'kuitata', 'kuivattaa', 'kuvata'],
    transitive: false,
    partitive: false,
    subjects: ['klader', 'en-handduk', 'en-blomma'],
    objects: [] },
  { id: 'att-trycka',
    category: 'Verb', swedish: {
      main: 'att trycka',
      forms: { present1sg: 'trycker', past3sg: 'tryckte', perfectParticiple: 'tryckt' }
    },
    finnish: { main: 'painaa', synonyms: [] },
    forms: { present1sg: 'painan', past3sg: 'painoi', perfectParticiple: 'painanut' },
    multipleChoice: ['painua', 'paistaa', 'painottua', 'painia', 'puristaa'],
    transitive: true,
    partitive: false,
    subjects: ['en-gast', 'ett-barn', 'en-arbetare'],
    objects: ['en-dorr', 'en-hand', 'en-signal'] },
  { id: 'att-sla',
    category: 'Verb', swedish: {
      main: 'att slå',
      forms: { present1sg: 'slår', past3sg: 'slog', perfectParticiple: 'slagit' }
    },
    finnish: { main: 'lyödä', synonyms: [] },
    forms: { present1sg: 'lyön', past3sg: 'löi', perfectParticiple: 'lyönyt' },
    multipleChoice: ['löytää', 'lyhentää', 'syödä', 'lyöttäytyä', 'iskeä'],
    transitive: true,
    partitive: false,
    subjects: ['en-arbetare', 'en-klocka', 'en-pojke'],
    objects: ['en-spik', 'en-boll', 'ett-bord'] },
  { id: 'att-rora-vid',
    category: 'Verb', swedish: {
      main: 'att röra vid',
      forms: { present1sg: 'rör vid', past3sg: 'rörde vid', perfectParticiple: 'rört vid' }
    },
    finnish: { main: 'koskea', synonyms: [] },
    forms: { present1sg: 'kosken', past3sg: 'koski', perfectParticiple: 'koskenut' },
    multipleChoice: ['koskettaa', 'koska', 'kosia', 'kostaa', 'kokea'],
    transitive: true,
    partitive: true,
    subjects: ['ett-barn', 'en-gast', 'en-katt'],
    objects: ['en-tavla', 'en-blomma', 'en-hand'] },
  { id: 'att-gripa',
    category: 'Verb', swedish: { main: 'jag griper tag i det' },
    finnish: { main: 'minä tartun siihen', synonyms: [] },
    multipleChoice: ['minä tartun sitä', 'minä tartun sen', 'minä tartun siitä', 'minä tartun sille', 'minä tarkistan siihen'],
    transitive: false,
    partitive: false,
    subjects: [],
    objects: [] },
  { id: 'att-stangas',
    category: 'Verb', swedish: {
      main: 'att stängas',
      forms: { present1sg: 'stängs', past3sg: 'stängdes', perfectParticiple: 'stängts' }
    },
    finnish: { main: 'sulkeutua', synonyms: [] },
    forms: { present1sg: 'sulkeudun', past3sg: 'sulkeutui', perfectParticiple: 'sulkeutunut' },
    multipleChoice: ['sulkea', 'sulautua', 'sukeutua', 'sulostua', 'avautua'],
    transitive: false,
    partitive: false,
    subjects: ['en-dorr', 'en-butik', 'ett-museum'],
    objects: [] },
  { id: 'att-oppnas',
    category: 'Verb', swedish: {
      main: 'att öppnas',
      forms: { present1sg: 'öppnas', past3sg: 'öppnades', perfectParticiple: 'öppnats' }
    },
    finnish: { main: 'avautua', synonyms: [] },
    forms: { present1sg: 'avaudun', past3sg: 'avautui', perfectParticiple: 'avautunut' },
    multipleChoice: ['avata', 'auttaa', 'avartua', 'aueta auki', 'sulkeutua'],
    transitive: false,
    partitive: false,
    subjects: ['en-dorr', 'ett-fonster', 'en-blomma'],
    objects: [] },
  { id: 'att-ga-vilse',
    category: 'Verb', swedish: {
      main: 'att gå vilse',
      forms: { present1sg: 'går vilse', past3sg: 'gick vilse', perfectParticiple: 'gått vilse' }
    },
    finnish: { main: 'eksyä', synonyms: [] },
    forms: { present1sg: 'eksyn', past3sg: 'eksyi', perfectParticiple: 'eksynyt' },
    multipleChoice: ['eksyttää', 'etsiä', 'erehtyä', 'esiintyä', 'ehtiä'],
    transitive: false,
    partitive: false,
    subjects: ['ett-barn', 'en-hund', 'en-get'],
    objects: [] },
  { id: 'att-bry-sig',
    category: 'Verb', swedish: {
      main: 'att bry sig',
      forms: { present1sg: 'bryr mig', past3sg: 'brydde sig', perfectParticiple: 'brytt mig' }
    },
    finnish: { main: 'välittää', synonyms: [] },
    forms: { present1sg: 'välitän', past3sg: 'välitti', perfectParticiple: 'välittänyt' },
    multipleChoice: ['välttää', 'väittää', 'välähtää', 'väljentää', 'viljellä'],
    transitive: false,
    partitive: false,
    subjects: ['en-mormor', 'en-van', 'en-foralder'],
    objects: [] },
  { id: 'att-undvika',
    category: 'Verb', swedish: {
      main: 'att undvika',
      forms: { present1sg: 'undviker', past3sg: 'undvek', perfectParticiple: 'undvikit' }
    },
    finnish: { main: 'välttää', synonyms: [] },
    forms: { present1sg: 'vältän', past3sg: 'vältti', perfectParticiple: 'välttänyt' },
    multipleChoice: ['välittää', 'välttämätön', 'väittää', 'vältellä', 'väistyä'],
    transitive: true,
    partitive: true,
    subjects: ['en-katt', 'en-forare', 'en-patient'],
    objects: ['socker', 'trafik', 'en-korsning'] },
  { id: 'att-tillata',
    category: 'Verb', swedish: {
      main: 'att tillåta',
      forms: { present1sg: 'tillåter', past3sg: 'tillät', perfectParticiple: 'tillåtit' }
    },
    finnish: { main: 'sallia', synonyms: [] },
    forms: { present1sg: 'sallin', past3sg: 'salli', perfectParticiple: 'sallinut' },
    multipleChoice: ['salata', 'kieltää', 'sallittu', 'saalistaa', 'salakuunnella'],
    transitive: true,
    partitive: false,
    subjects: ['en-foralder', 'en-lag', 'en-larare'],
    objects: ['en-lek', 'en-fest'] },
  { id: 'att-forbjuda',
    category: 'Verb', swedish: {
      main: 'att förbjuda',
      forms: { present1sg: 'förbjuder', past3sg: 'förbjöd', perfectParticiple: 'förbjudit' }
    },
    finnish: { main: 'kieltää', synonyms: [] },
    forms: { present1sg: 'kiellän', past3sg: 'kielsi', perfectParticiple: 'kieltänyt' },
    multipleChoice: ['kieltäytyä', 'kiertää', 'kiittää', 'kieriä', 'sallia'],
    transitive: true,
    partitive: false,
    subjects: ['en-lag', 'en-foralder', 'en-regering'],
    objects: ['en-lek', 'en-fest'] },
  { id: 'att-borja-intransitiv',
    category: 'Verb', swedish: {
      main: 'att börja (av sig själv)',
      forms: { present1sg: 'börjar', past3sg: 'började', perfectParticiple: 'börjat' }
    },
    finnish: { main: 'alkaa', synonyms: [] },
    forms: { present1sg: 'alan', past3sg: 'alkoi', perfectParticiple: 'alkanut' },
    multipleChoice: ['aloittaa', 'alittaa', 'alentaa', 'loppua', 'aikaa'],
    transitive: false,
    partitive: false,
    subjects: ['en-film', 'en-lektion', 'en-kurs'],
    objects: [] }
];
