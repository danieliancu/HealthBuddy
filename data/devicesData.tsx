export interface Device {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  price: string;
  details: string;
  specs: { [key: string]: string };
}

export const devices: Device[] = [
  {
    id: 'tensiometru-digital',
    name: 'Tensiometru digital CardioConnect',
    description: 'Măsoară-ți tensiunea arterială cu precizie și sincronizează datele automat.',
    imageUrl: 'https://images.unsplash.com/photo-1620912189869-3d5f49355742?q=80&w=1770&auto=format&fit=crop',
    price: '249,99 RON',
    details: 'CardioConnect este un tensiometru de braț validat clinic, conceput pentru a oferi măsurători rapide și precise în confortul propriei case. Cu ajutorul tehnologiei Bluetooth, toate valorile sunt transmise instantaneu către aplicația HealthBuddy, creând un jurnal digital complet al sănătății tale cardiovasculare. Manșeta universală se potrivește majorității circumferințelor brațului, iar ecranul mare, iluminat, asigură o citire ușoară a rezultatelor.',
    specs: {
        'Tip produs': 'Tensiometru de braț',
        'Conectivitate': 'Bluetooth 4.2 LE',
        'Compatibilitate': 'iOS 12+, Android 8+',
        'Memorie': 'Stocare nelimitată în aplicație',
        'Alimentare': '4 x Baterii AAA (incluse)',
        'Precizie': '±3 mmHg',
    },
  },
  {
    id: 'smartwatch',
    name: 'Smartwatch HealthTracker v2',
    description: 'Monitorizează pulsul, activitatea fizică și calitatea somnului de la încheietură.',
    imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1664&auto=format&fit=crop',
    price: '599,99 RON',
    details: 'HealthTracker v2 este mai mult decât un ceas. Este partenerul tău zilnic pentru un stil de viață activ și sănătos. Echipat cu senzori avansați, monitorizează continuu ritmul cardiac, saturația oxigenului (SpO₂), pașii și caloriile arse. Analiza avansată a somnului îți oferă informații detaliate despre ciclurile de odihnă, iar designul său elegant îl face potrivit pentru orice ocazie.',
    specs: {
        'Senzori': 'PPG (ritm cardiac), SpO₂, Accelerometru pe 3 axe',
        'Ecran': '1.4" AMOLED, 320x320 px',
        'Autonomie baterie': 'Până la 10 zile',
        'Rezistență la apă': '5 ATM',
        'Material': 'Aluminiu, curea din silicon',
        'Funcții': 'Notificări, GPS, moduri sportive multiple',
    },
  },
  {
    id: 'cantar-inteligent',
    name: 'Cântar inteligent BodyScale Pro',
    description: 'Urmărește-ți greutatea, IMC și alți parametri corporali importanți.',
    imageUrl: 'https://images.unsplash.com/photo-1596009365429-15107933b9e4?q=80&w=1770&auto=format&fit=crop',
    price: '189,99 RON',
    details: 'BodyScale Pro utilizează tehnologia de analiză a impedanței bioelectrice (BIA) pentru a oferi o imagine completă a compoziției tale corporale. Pe lângă greutate, măsoară IMC, procentul de grăsime corporală, masa musculară, masa osoasă și nivelul de hidratare. Se sincronizează prin Wi-Fi cu contul tău HealthBuddy, permițând monitorizarea evoluției întregii familii, recunoscând automat până la 8 utilizatori diferiți.',
    specs: {
        'Tehnologie': 'Analiză a impedanței bioelectrice (BIA)',
        'Parametri măsurați': 'Greutate, IMC, grăsime corporală, masă musculară, etc.',
        'Conectivitate': 'Wi-Fi 2.4 GHz, Bluetooth',
        'Capacitate maximă': '180 kg',
        'Platformă': 'Sticlă securizată',
    },
  },
  {
    id: 'puls-oximetru',
    name: 'Puls oximetru OxiCheck Air',
    description: 'Verifică saturația de oxigen din sânge (SpO2) și pulsul, oriunde te-ai afla.',
    imageUrl: 'https://images.unsplash.com/photo-1606812236534-b236b2d134a6?q=80&w=1770&auto=format&fit=crop',
    price: '129,99 RON',
    details: 'Compact și ușor de utilizat, OxiCheck Air este un dispozitiv medical esențial pentru monitorizarea rapidă a saturației de oxigen și a pulsului. Este ideal pentru sportivi, persoane cu afecțiuni respiratorii sau oricine dorește să aibă o imagine clară asupra sănătății respiratorii. Rezultatele sunt afișate clar pe ecranul OLED rotativ, iar conectivitatea Bluetooth asigură înregistrarea datelor în HealthBuddy pentru o monitorizare pe termen lung.',
     specs: {
        'Interval SpO₂': '70% - 100%',
        'Interval Puls': '30 - 250 bpm',
        'Conectivitate': 'Bluetooth 5.0',
        'Ecran': 'OLED dual-color',
        'Alimentare': '2 x Baterii AAA (incluse)',
    },
  },
   {
    id: 'ekg-portabil',
    name: 'EKG Portabil KardiaMobile',
    description: 'Înregistrează un EKG de grad medical în doar 30 de secunde, direct pe telefonul tău.',
    imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1770&auto=format&fit=crop',
    price: '499,99 RON',
    details: 'KardiaMobile este un dispozitiv aprobat de FDA care îți permite să monitorizezi sănătatea inimii oricând, oriunde. Detectează fibrilația atrială, bradicardia, tahicardia și ritmul sinusal normal. Pur și simplu plasează degetele pe senzori și rezultatele apar pe smartphone-ul tău. Rapoartele EKG pot fi salvate și partajate cu medicul direct din aplicația HealthBuddy.',
     specs: {
        'Tip EKG': 'Single-lead',
        'Detectează': 'Fibrilație Atrială, Bradicardie, Tahicardie',
        'Timp de înregistrare': '30 secunde',
        'Conectivitate': 'Wireless (prin ultrasunete)',
        'Compatibilitate': 'Majoritatea smartphone-urilor',
    },
  },
  {
    id: 'senzor-cgm',
    name: 'Senzor CGM Libre',
    description: 'Monitorizează-ți glicemia continuu, fără înțepături regulate în deget.',
    imageUrl: 'https://images.unsplash.com/photo-1631612803388-2615a133668c?q=80&w=1854&auto=format&fit=crop',
    price: '289,99 RON',
    details: 'Senzorul de monitorizare continuă a glucozei (CGM) se aplică pe partea din spate a brațului și măsoară nivelul de glucoză din lichidul interstițial, zi și noapte. Poți scana senzorul cu telefonul tău pentru a vedea valoarea curentă a glicemiei și trendul acesteia. Datele se pot integra cu HealthBuddy pentru a oferi o imagine completă alături de dietă și activitate fizică.',
     specs: {
        'Durata senzor': '14 zile',
        'Rezistență la apă': 'Da (până la 1 metru)',
        'Memorie': '8 ore de date',
        'Calibrare': 'Nu este necesară',
        'Aplicație': 'Compatibilă cu aplicații terțe via API',
    },
  },
];