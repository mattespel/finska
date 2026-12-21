export const vocabulary = [
  // Använd svenskt slug-ID "att-vara"
  // Använd infinitiv på svenska i grundformen ("att...")
  // Lägg till ett ord om betydelsen blir tvetydig på svenska (t.ex. "att sänka" -> "att sänka priset")
  // Lägg till eventuella vanliga synonymer på finska
  // Varje ord ska ha 5 multiple choice (varav appen väljer 2), som ska vara liknande ordet antingen i semantik eller stavning
  // Väderverb saknar "jag"-form: present1sg innehåller då 3:e person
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
    finnish: { main: 'omistaa', synonyms: ['olla jollakulla'] },
    forms: {
      present1sg: 'omistan',
      past3sg: 'omisti',
      perfectParticiple: 'omistanut'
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
      present1sg: 'valmistun',
      past3sg: 'valmistui',
      perfectParticiple: 'valmistunut'
    },
    multipleChoice: ['aloittaa', 'unohtaa', 'myöhästyä', 'tuntua', 'jäähdyttää'] },
  { id: 'att-kunna',
    category: 'Verb', swedish: {
      main: 'att kunna',
      forms: { present1sg: 'kan', past3sg: 'kunde', perfectParticiple: 'kunnat' }
    },
    finnish: { main: 'voida', synonyms: ['osata'] },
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
      present1sg: 'haluan',
      past3sg: 'halusi',
      perfectParticiple: 'halunnut'
    },
    multipleChoice: ['halata', 'hakata', 'toivoa', 'tarvita', 'harkita'] },
  // Rörelse
  { id: 'att-ga',
    category: 'Verb', swedish: {
      main: 'att gå',
      forms: { present1sg: 'går', past3sg: 'gick', perfectParticiple: 'gått' }
    },
    finnish: { main: 'kävellä', synonyms: ['mennä'] },
    forms: {
      present1sg: 'kävelen',
      past3sg: 'käveli',
      perfectParticiple: 'kävellyt'
    },
    multipleChoice: ['juosta', 'kääntää', 'kävästä', 'seistä', 'ryömiä'] },
  { id: 'att-komma',
    category: 'Verb', swedish: {
      main: 'att komma',
      forms: { present1sg: 'kommer', past3sg: 'kom', perfectParticiple: 'kommit' }
    },
    finnish: { main: 'tulla', synonyms: ['saapua'] },
    forms: {
      present1sg: 'tulen',
      past3sg: 'tuli',
      perfectParticiple: 'tullut'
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
      present1sg: 'ajattelen',
      past3sg: 'ajatteli',
      perfectParticiple: 'ajatellut'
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
      present1sg: 'työskentelen',
      past3sg: 'työskenteli',
      perfectParticiple: 'työskennellyt'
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
      present1sg: 'autan',
      past3sg: 'auttoi',
      perfectParticiple: 'auttanut'
    },
    multipleChoice: ['antaa', 'aueta', 'ajaa', 'pelastaa', 'neuvoa'] },
  { id: 'att-borja',
    category: 'Verb', swedish: {
      main: 'att börja',
      forms: { present1sg: 'börjar', past3sg: 'började', perfectParticiple: 'börjat' }
    },
    finnish: { main: 'aloittaa', synonyms: ['alkaa'] },
    forms: {
      present1sg: 'aloitan',
      past3sg: 'aloitti',
      perfectParticiple: 'aloittanut'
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
      present1sg: 'laitan ruokaa',
      past3sg: 'laittoi ruokaa',
      perfectParticiple: 'laittanut ruokaa'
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
    finnish: { main: 'seisoa', synonyms: ['seistä'] },
    forms: {
      present1sg: 'seison',
      past3sg: 'seisoi',
      perfectParticiple: 'seisonut'
    },
    multipleChoice: ['nousta', 'istua', 'pysäyttää', 'seisauttaa', 'siistiä'] },
  { id: 'att-resa',
    category: 'Verb', swedish: {
      main: 'att resa',
      forms: { present1sg: 'reser', past3sg: 'reste', perfectParticiple: 'rest' }
    },
    finnish: { main: 'matkustaa', synonyms: ['matkata'] },
    forms: {
      present1sg: 'matkustan',
      past3sg: 'matkusti',
      perfectParticiple: 'matkustanut'
    },
    multipleChoice: ['matkia', 'muuttaa', 'lentää', 'lähteä', 'maksaa'] },
  { id: 'att-kora',
    category: 'Verb', swedish: {
      main: 'att köra',
      forms: { present1sg: 'kör', past3sg: 'körde', perfectParticiple: 'kört' }
    },
    finnish: { main: 'ajaa', synonyms: ['ajella'] },
    forms: {
      present1sg: 'ajan',
      past3sg: 'ajoi',
      perfectParticiple: 'ajanut'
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
      present1sg: 'avaan',
      past3sg: 'avasi',
      perfectParticiple: 'avannut'
    },
    multipleChoice: ['avautua', 'sulkea', 'auttaa', 'arvata', 'aloittaa'] },
  { id: 'att-stanga',
    category: 'Verb', swedish: {
      main: 'att stänga',
      forms: { present1sg: 'stänger', past3sg: 'stängde', perfectParticiple: 'stängt' }
    },
    finnish: { main: 'sulkea', synonyms: ['laittaa kiinni'] },
    forms: {
      present1sg: 'suljen',
      past3sg: 'sulki',
      perfectParticiple: 'sulkenut'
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
  { id: 'att-minnas',
    category: 'Verb', swedish: {
      main: 'att minnas',
      forms: { present1sg: 'minns', past3sg: 'mindes', perfectParticiple: 'mints' }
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
      present1sg: 'ymmärrän',
      past3sg: 'ymmärsi',
      perfectParticiple: 'ymmärtänyt'
    },
    multipleChoice: ['hyväksyä', 'epäillä', 'muistaa', 'oppia', 'yrittää'] },
  { id: 'att-lara-sig',
    category: 'Verb', swedish: {
      main: 'att lära sig',
      forms: { present1sg: 'lär mig', past3sg: 'lärde sig', perfectParticiple: 'lärt sig' }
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
      present1sg: 'yritän',
      past3sg: 'yritti',
      perfectParticiple: 'yrittänyt'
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
      forms: { present1sg: 'oroar mig', past3sg: 'oroade sig', perfectParticiple: 'oroat sig' }
    },
    finnish: { main: 'huolehtia', synonyms: ['olla huolissaan'] },
    forms: {
      present1sg: 'huolehdin',
      past3sg: 'huolehti',
      perfectParticiple: 'huolehtinut'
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
      present1sg: 'lopetan',
      past3sg: 'lopetti',
      perfectParticiple: 'lopettanut'
    },
    multipleChoice: ['jatkaa', 'aloittaa', 'luopua', 'sulkea', 'päättää'] },
  { id: 'att-flytta',
    category: 'Verb', swedish: {
      main: 'att flytta',
      forms: { present1sg: 'flyttar', past3sg: 'flyttade', perfectParticiple: 'flyttat' }
    },
    finnish: { main: 'muuttaa', synonyms: ['siirtää'] },
    forms: {
      present1sg: 'muutan',
      past3sg: 'muutti',
      perfectParticiple: 'muuttanut'
    },
    multipleChoice: ['matkustaa', 'asua', 'siirtyä', 'vaihtaa', 'kuljettaa'] },
  { id: 'att-regna',
    category: 'Verb', swedish: {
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
      present1sg: 'palaan',
      past3sg: 'palasi',
      perfectParticiple: 'palannut'
    },
    multipleChoice: ['lähteä', 'saapua', 'palauttaa', 'matkustaa', 'kiertää'] },
  { id: 'att-anlanda',
    category: 'Verb', swedish: {
      main: 'att anlända',
      forms: { present1sg: 'anländer', past3sg: 'anlände', perfectParticiple: 'anlänt' }
    },
    finnish: { main: 'saapua', synonyms: ['tulla perille'] },
    forms: {
      present1sg: 'saavun',
      past3sg: 'saapui',
      perfectParticiple: 'saapunut'
    },
    multipleChoice: ['lähteä', 'palata', 'saattaa', 'sataa', 'matkustaa'] },
  { id: 'att-falla-omkull',
    category: 'Verb', swedish: {
      main: 'att falla omkull',
      forms: { present1sg: 'faller omkull', past3sg: 'föll omkull', perfectParticiple: 'fallit omkull' }
    },
    finnish: { main: 'kaatua', synonyms: ['pudota'] },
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
    finnish: { main: 'hypätä', synonyms: ['hyppiä'] },
    forms: {
      present1sg: 'hyppään',
      past3sg: 'hyppäsi',
      perfectParticiple: 'hypännyt'
    },
    multipleChoice: ['juosta', 'hyppiä', 'sukeltaa', 'kävellä', 'lentää'] },
  { id: 'att-klattra',
    category: 'Verb', swedish: {
      main: 'att klättra',
      forms: { present1sg: 'klättrar', past3sg: 'klättrade', perfectParticiple: 'klättrat' }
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
      present1sg: 'pyydän',
      past3sg: 'pyysi',
      perfectParticiple: 'pyytänyt'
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
      present1sg: 'lähetän',
      past3sg: 'lähetti',
      perfectParticiple: 'lähettänyt'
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
  { id: 'att-bryta-sonder',
    category: 'Verb', swedish: {
      main: 'att bryta sönder',
      forms: { present1sg: 'bryter sönder', past3sg: 'bröt sönder', perfectParticiple: 'brutit sönder' }
    },
    finnish: { main: 'rikkoa', synonyms: ['särkeä'] },
    forms: {
      present1sg: 'rikon',
      past3sg: 'rikkoi',
      perfectParticiple: 'rikkonut'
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
      present1sg: 'ansaitsen',
      past3sg: 'ansaitsi',
      perfectParticiple: 'ansainnut'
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
    finnish: { main: 'pelätä', synonyms: ['olla peloissaan'] },
    forms: {
      present1sg: 'pelkään',
      past3sg: 'pelkäsi',
      perfectParticiple: 'pelännyt'
    },
    multipleChoice: ['huolehtia', 'vihata', 'rohkaista', 'hävetä', 'ihmetellä'] },
  { id: 'att-tro',
    category: 'Verb', swedish: {
      main: 'att tro',
      forms: { present1sg: 'tror', past3sg: 'trodde', perfectParticiple: 'trott' }
    },
    finnish: { main: 'uskoa', synonyms: ['luulla'] },
    forms: {
      present1sg: 'uskon',
      past3sg: 'uskoi',
      perfectParticiple: 'uskonut'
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
      present1sg: 'harjoittelen',
      past3sg: 'harjoitteli',
      perfectParticiple: 'harjoitellut'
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
    category: 'Verb', swedish: {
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
    category: 'Verb', swedish: {
      main: 'att blåsa (vind)',
      forms: { present1sg: 'blåser', past3sg: 'blåste', perfectParticiple: 'blåst' }
    },
    finnish: { main: 'tuulla', synonyms: ['puhaltaa'] },
    forms: {
      present1sg: 'tuulee',
      past3sg: 'tuuli',
      perfectParticiple: 'tuullut'
    },
    multipleChoice: ['sataa', 'lumeta', 'puhua', 'paistaa', 'huutaa'] },
  { id: 'att-kladda-pa-sig',
    category: 'Verb', swedish: {
      main: 'att klä på sig',
      forms: { present1sg: 'klär på mig', past3sg: 'klädde på sig', perfectParticiple: 'klätt på sig' }
    },
    finnish: { main: 'pukeutua', synonyms: ['laittaa vaatteet päälle'] },
    forms: {
      present1sg: 'pukeudun',
      past3sg: 'pukeutui',
      perfectParticiple: 'pukeutunut'
    },
    multipleChoice: ['riisuutua', 'peseytyä', 'pakata', 'kääriytyä', 'valmistautua'] },
];
