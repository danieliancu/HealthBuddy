import React from 'react';
import { NavLink } from 'react-router-dom';

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  summary: string;
  imageUrl: string;
  content: React.ReactNode;
}

const ProductCard: React.FC<{ deviceId: string; productName: string; imageUrl: string }> = ({ deviceId, productName, imageUrl }) => (
  <div className="my-8 flex flex-col sm:flex-row items-center bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
    <img src={imageUrl} alt={productName} className="w-32 h-32 object-contain rounded-md mb-4 sm:mb-0 sm:mr-6" />
    <div className="text-center sm:text-left">
      <h4 className="text-lg font-bold text-on-surface">Produs Recomandat</h4>
      <p className="text-on-surface-secondary mt-1">{productName}</p>
      <NavLink
        to={`/devices/${deviceId}`}
        className="mt-4 inline-block text-white bg-primary hover:bg-primary-dark font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors"
      >
        Vezi detalii
      </NavLink>
    </div>
  </div>
);


export const blogPosts: BlogPost[] = [
  {
    slug: 'beneficiile-hidratarii',
    title: 'Beneficiile hidratării corespunzătoare pentru sănătatea ta',
    category: 'Nutriție',
    summary: 'Descoperă de ce apa este esențială pentru corpul tău și cum să te asiguri că bei suficientă pe parcursul zilei.',
    imageUrl: 'https://picsum.photos/500/300?random=31',
    content: (
        <>
            <p className="text-lg text-on-surface-secondary mb-6">
                Hidratarea este unul dintre cei mai importanți, dar adesea neglijați, piloni ai unei vieți sănătoase. Fiecare celulă, țesut și organ din corpul nostru are nevoie de apă pentru a funcționa corect. De la reglarea temperaturii corporale la transportul nutrienților, apa joacă un rol vital în aproape toate procesele metabolice.
            </p>
            <h3 className="text-2xl font-bold text-on-surface mt-8 mb-4">De ce este apa atât de importantă?</h3>
            <ul className="list-disc list-inside space-y-2 text-on-surface-secondary mb-6">
                <li><strong>Energie și funcție cerebrală:</strong> Chiar și o deshidratare ușoară poate afecta concentrarea, memoria și starea de spirit. Un pahar cu apă poate fi exact impulsul de care ai nevoie.</li>
                <li><strong>Performanță fizică:</strong> Hidratarea optimizează performanța sportivă. Pierderea a doar 2% din apa corporală poate duce la o scădere semnificativă a capacității de efort.</li>
                <li><strong>Prevenirea durerilor de cap:</strong> Deshidratarea este un declanșator comun pentru migrene și dureri de cap.</li>
                <li><strong>Sănătatea pielii:</strong> O hidratare adecvată ajută la menținerea elasticității și aspectului tânăr al pielii.</li>
            </ul>
            <p>
                Monitorizarea consumului de apă este la fel de importantă ca monitorizarea pașilor sau a caloriilor. Aplicații precum HealthBuddy îți permit să înregistrezi zilnic cantitatea de lichide consumată, oferindu-ți o imagine clară asupra obiceiurilor tale.
            </p>
        </>
    ),
  },
  {
    slug: 'sfaturi-somn-odihnitor',
    title: '5 Sfaturi pentru un somn odihnitor și revitalizant',
    category: 'Wellness',
    summary: 'Îmbunătățește-ți calitatea somnului cu aceste sfaturi simple și eficiente pentru o odihnă profundă și revitalizantă.',
    imageUrl: 'https://picsum.photos/500/300?random=32',
    content: (
        <>
            <p className="text-lg text-on-surface-secondary mb-6">
                Somnul nu este un lux, ci o necesitate biologică. O noapte de odihnă de calitate poate îmbunătăți memoria, reduce stresul și întări sistemul imunitar. Totuși, mulți dintre noi se luptă să obțină cele 7-9 ore de somn recomandate.
            </p>
            <h3 className="text-2xl font-bold text-on-surface mt-8 mb-4">Cum să-ți îmbunătățești rutina de somn:</h3>
            <ol className="list-decimal list-inside space-y-4 text-on-surface-secondary mb-6">
                <li><strong>Stabilește un program regulat:</strong> Încearcă să te culci și să te trezești la aceleași ore, chiar și în weekend. Acest lucru îți reglează ceasul biologic.</li>
                <li><strong>Creează un mediu propice somnului:</strong> Dormitorul tău ar trebui să fie întunecat, liniștit și răcoros. Investește în draperii opace și, dacă este necesar, dopuri de urechi.</li>
                <li><strong>Limitează expunerea la ecrane:</strong> Lumina albastră emisă de telefoane, tablete și televizoare poate perturba producția de melatonină, hormonul somnului. Evită ecranele cu cel puțin o oră înainte de culcare.</li>
                <li><strong>Fii atent la ce mănânci și bei:</strong> Evită mesele copioase, cofeina și alcoolul înainte de culcare.</li>
                <li><strong>Monitorizează-ți somnul:</strong> Înțelegerea tiparelor tale de somn este primul pas spre îmbunătățirea lor.</li>
            </ol>
            <ProductCard 
                deviceId="smartwatch" 
                productName="Smartwatch HealthTracker v2"
                imageUrl="https://picsum.photos/400/300?random=11"
            />
            <p>
                Un smartwatch modern poate analiza ciclurile de somn (ușor, profund, REM) și îți poate oferi un scor al calității somnului. Aceste date, integrate în HealthBuddy, te pot ajuta să identifici probleme și să urmărești progresul în timp.
            </p>
        </>
    ),
  },
  {
    slug: 'monitorizarea-tensiunii-acasa',
    title: 'Importanța monitorizării tensiunii arteriale acasă',
    category: 'Sănătate cardiovasculară',
    summary: 'Află de ce măsurarea regulată a tensiunii la domiciliu este crucială pentru prevenirea afecțiunilor cardiovasculare.',
    imageUrl: 'https://picsum.photos/500/300?random=34',
    content: (
        <>
            <p className="text-lg text-on-surface-secondary mb-6">
                Hipertensiunea arterială este adesea numită "ucigașul tăcut", deoarece rareori prezintă simptome evidente, dar crește semnificativ riscul de atac de cord și accident vascular cerebral. Monitorizarea la domiciliu oferă o imagine mult mai precisă a valorilor tensionale decât măsurătorile ocazionale la cabinetul medical.
            </p>
            <h3 className="text-2xl font-bold text-on-surface mt-8 mb-4">Avantajele monitorizării la domiciliu:</h3>
            <ul className="list-disc list-inside space-y-2 text-on-surface-secondary mb-6">
                <li><strong>Detectare timpurie:</strong> Poți identifica o creștere a tensiunii arteriale înainte ca aceasta să devină o problemă gravă.</li>
                <li><strong>Evitarea "hipertensiunii de halat alb":</strong> Multe persoane au valori mai mari la medic din cauza anxietății. Măsurătorile acasă sunt mai relaxate și, prin urmare, mai relevante.</li>
                <li><strong>Eficiența tratamentului:</strong> Permite medicului tău să evalueze dacă tratamentul prescris funcționează corect și să facă ajustări rapide.</li>
                <li><strong>Implicare activă:</strong> Te responsabilizează și te încurajează să adopți un stil de viață mai sănătos.</li>
            </ul>
             <ProductCard 
                deviceId="tensiometru-digital" 
                productName="Tensiometru digital de braț CardioConnect"
                imageUrl="https://picsum.photos/400/300?random=10"
            />
            <p>
                Pentru a asigura acuratețea, este esențial să folosești un tensiometru validat clinic, preferabil unul de braț. Dispozitivele moderne cu conectivitate Bluetooth, precum CardioConnect, pot sincroniza automat datele cu aplicația HealthBuddy. Acest lucru elimină erorile de transcriere manuală și creează un jurnal medical precis, pe care îl poți partaja cu ușurință cu medicul tău.
            </p>
        </>
    ),
  },
];
