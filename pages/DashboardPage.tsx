import React, { useState, useMemo } from 'react';
import { HeartPulse, Scale, Droplets, BedDouble, Activity, Wind, Footprints, BrainCircuit, Lightbulb, Thermometer, Dumbbell, Smile } from '../components/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

// --- DATA STRUCTURES ---

interface Metric {
  key: string;
  title: string;
  icon: (props: { className?: string }) => React.ReactElement;
  color: string;
  value?: string;
  unit?: string;
  chartData: { name: string; value: number; value2?: number }[];
  lineColor: string;
  line2Color?: string;
  dataKey: string;
  dataKey2?: string;
  legendLabel: string;
  legendLabel2?: string;
}

const allMetrics: Metric[] = [
  { 
    key: 'bloodPressure', 
    title: 'Tensiune', 
    icon: (props) => <HeartPulse {...props} />, 
    color: 'text-red-500', 
    value: '125/85', unit: 'mmHg',
    chartData: [
      { name: 'Lun', value: 120, value2: 80 }, { name: 'Mar', value: 122, value2: 78 },
      { name: 'Mie', value: 118, value2: 82 }, { name: 'Joi', value: 125, value2: 85 },
      { name: 'Vin', value: 123, value2: 81 }, { name: 'Sâm', value: 128, value2: 84 },
      { name: 'Dum', value: 121, value2: 79 },
    ],
    lineColor: '#EF4444', line2Color: '#3B82F6',
    dataKey: 'value', dataKey2: 'value2',
    legendLabel: 'Sistolică', legendLabel2: 'Diastolică',
  },
  { 
    key: 'pulse', 
    title: 'Puls', 
    icon: (props) => <Activity {...props} />, 
    color: 'text-rose-500', 
    value: '72', unit: 'bpm',
    chartData: [
      { name: 'Lun', value: 70 }, { name: 'Mar', value: 75 }, { name: 'Mie', value: 68 },
      { name: 'Joi', value: 78 }, { name: 'Vin', value: 72 }, { name: 'Sâm', value: 80 },
      { name: 'Dum', value: 74 },
    ],
    lineColor: '#F43F5E',
    dataKey: 'value',
    legendLabel: 'Puls (bpm)',
  },
  { 
    key: 'spo2', 
    title: 'SpO₂', 
    icon: (props) => <Wind {...props} />, 
    color: 'text-sky-500', 
    value: '98', unit: '%',
    chartData: [
      { name: 'Lun', value: 98 }, { name: 'Mar', value: 99 }, { name: 'Mie', value: 97 },
      { name: 'Joi', value: 98 }, { name: 'Vin', value: 99 }, { name: 'Sâm', value: 98 },
      { name: 'Dum', value: 97 },
    ],
    lineColor: '#0EA5E9',
    dataKey: 'value',
    legendLabel: 'Saturație Oxigen (%)',
  },
  { 
    key: 'weight', 
    title: 'Greutate', 
    icon: (props) => <Scale {...props} />, 
    color: 'text-green-500', 
    value: '75.3', unit: 'kg',
    chartData: [
      { name: 'Lun', value: 75.5 }, { name: 'Mar', value: 75.4 }, { name: 'Mie', value: 75.6 },
      { name: 'Joi', value: 75.3 }, { name: 'Vin', value: 75.2 }, { name: 'Sâm', value: 75.1 },
      { name: 'Dum', value: 75.3 },
    ],
    lineColor: '#22C55E',
    dataKey: 'value',
    legendLabel: 'Greutate (kg)',
  },
  { 
    key: 'steps', 
    title: 'Pași', 
    icon: (props) => <Footprints {...props} />, 
    color: 'text-blue-500', 
    value: '8,210',
    chartData: [
      { name: 'Lun', value: 8100 }, { name: 'Mar', value: 9200 }, { name: 'Mie', value: 7500 },
      { name: 'Joi', value: 10500 }, { name: 'Vin', value: 8300 }, { name: 'Sâm', value: 12000 },
      { name: 'Dum', value: 6000 },
    ],
    lineColor: '#3B82F6',
    dataKey: 'value',
    legendLabel: 'Pași zilnici',
  },
   {
    key: 'activity',
    title: 'Activitate',
    icon: (props) => <Dumbbell {...props} />,
    color: 'text-lime-500',
    value: '45', unit: 'min',
    chartData: [
      { name: 'Lun', value: 30 }, { name: 'Mar', value: 60 }, { name: 'Mie', value: 45 },
      { name: 'Joi', value: 75 }, { name: 'Vin', value: 40 }, { name: 'Sâm', value: 90 },
      { name: 'Dum', value: 20 },
    ],
    lineColor: '#84CC16',
    dataKey: 'value',
    legendLabel: 'Minute de activitate',
  },
  { 
    key: 'sleep', 
    title: 'Somn', 
    icon: (props) => <BedDouble {...props} />, 
    color: 'text-indigo-500', 
    value: '7h 30m',
    chartData: [
      { name: 'Lun', value: 7.5 }, { name: 'Mar', value: 8 }, { name: 'Mie', value: 6.5 },
      { name: 'Joi', value: 7 }, { name: 'Vin', value: 7.8 }, { name: 'Sâm', value: 9 },
      { name: 'Dum', value: 7.2 },
    ],
    lineColor: '#6366F1',
    dataKey: 'value',
    legendLabel: 'Ore de somn',
  },
  { 
    key: 'stress', 
    title: 'Stres', 
    icon: (props) => <BrainCircuit {...props} />, 
    color: 'text-purple-500', 
    value: '4', unit: '/ 10',
    chartData: [
      { name: 'Lun', value: 4 }, { name: 'Mar', value: 5 }, { name: 'Mie', value: 6 },
      { name: 'Joi', value: 3 }, { name: 'Vin', value: 5 }, { name: 'Sâm', value: 2 },
      { name: 'Dum', value: 3 },
    ],
    lineColor: '#8B5CF6',
    dataKey: 'value',
    legendLabel: 'Nivel Stres (1-10)',
  },
   {
    key: 'mood',
    title: 'Stare Gen.',
    icon: (props) => <Smile {...props} />,
    color: 'text-yellow-500',
    value: '8', unit: '/ 10',
    chartData: [
      { name: 'Lun', value: 8 }, { name: 'Mar', value: 7 }, { name: 'Mie', value: 6 },
      { name: 'Joi', value: 9 }, { name: 'Vin', value: 7 }, { name: 'Sâm', value: 8 },
      { name: 'Dum', value: 9 },
    ],
    lineColor: '#EAB308',
    dataKey: 'value',
    legendLabel: 'Stare Generală (1-10)',
  },
  { 
    key: 'temperature', 
    title: 'Temperatură', 
    icon: (props) => <Thermometer {...props} />, 
    color: 'text-orange-500', 
    value: '36.8', unit: '°C',
     chartData: [
      { name: 'Lun', value: 36.8 }, { name: 'Mar', value: 36.9 }, { name: 'Mie', value: 36.7 },
      { name: 'Joi', value: 37.0 }, { name: 'Vin', value: 36.8 }, { name: 'Sâm', value: 36.9 },
      { name: 'Dum', value: 36.8 },
    ],
    lineColor: '#F97316',
    dataKey: 'value',
    legendLabel: 'Temperatură (°C)',
  },
  { 
    key: 'water', 
    title: 'Apă', 
    icon: (props) => <Droplets {...props} />, 
    color: 'text-cyan-500', 
    value: '1.8', unit: 'L',
    chartData: [
      { name: 'Lun', value: 1.8 }, { name: 'Mar', value: 2.0 }, { name: 'Mie', value: 1.5 },
      { name: 'Joi', value: 2.2 }, { name: 'Vin', value: 1.9 }, { name: 'Sâm', value: 2.5 },
      { name: 'Dum', value: 1.7 },
    ],
    lineColor: '#06B6D4',
    dataKey: 'value',
    legendLabel: 'Consum Apă (L)',
  },
   {
    key: 'glucose',
    title: 'Glicemie',
    icon: (props) => <Droplets {...props} />,
    color: 'text-amber-500',
    value: '95', unit: 'mg/dL',
    chartData: [
      { name: 'Lun', value: 98 }, { name: 'Mar', value: 105 }, { name: 'Mie', value: 92 },
      { name: 'Joi', value: 95 }, { name: 'Vin', value: 110 }, { name: 'Sâm', value: 94 },
      { name: 'Dum', value: 97 },
    ],
    lineColor: '#F59E0B',
    dataKey: 'value',
    legendLabel: 'Glicemie (mg/dL)',
  },
];

const metricGroups = [
    {
        title: 'Tensiune & Puls',
        description: 'Monitorizează-ți parametrii cardiovasculari esențiali.',
        keys: ['bloodPressure', 'pulse', 'spo2'],
    },
    {
        title: 'Greutate & IMC',
        description: 'Urmărește-ți progresul și înțelege compoziția corporală.',
        keys: ['weight'],
    },
    {
        title: 'Somn & Recuperare',
        description: 'Analizează calitatea somnului pentru o viață mai bună.',
        keys: ['sleep', 'stress'],
    },
    {
        title: 'Activitate Fizică',
        description: 'Setează obiective și rămâi activ în fiecare zi.',
        keys: ['steps', 'activity'],
    },
    {
        title: 'Indicatori Zilnici',
        description: 'Urmărește valorile auto-raportate și alți indicatori de sănătate.',
        keys: ['mood', 'temperature', 'water', 'glucose'],
    }
];


// --- COMPONENTS ---

const MetricCard: React.FC<{ metric: Metric }> = ({ metric }) => {
  return (
    <div className="bg-surface rounded-lg shadow-md p-4 flex items-center gap-4 transition-transform transform hover:scale-105">
      <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-700`}>
        <metric.icon className={`w-6 h-6 ${metric.color}`} />
      </div>
      <div>
        <h3 className="text-md font-semibold text-on-surface">{metric.title}</h3>
        <p className="text-xl font-bold text-on-surface">
            {metric.value || '-'} <span className="text-sm font-normal text-on-surface-secondary">{metric.unit}</span>
        </p>
      </div>
    </div>
  );
};

const IMCCard: React.FC = () => {
    return (
        <div className="bg-surface rounded-lg shadow-md p-4 flex items-center gap-4 transition-transform transform hover:scale-105">
            <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-slate-700`}>
                <Scale className="w-6 h-6 text-green-500" />
            </div>
            <div>
                <h3 className="text-md font-semibold text-on-surface">IMC</h3>
                <p className="text-xl font-bold text-on-surface">
                    22.1 <span className="text-sm font-normal text-green-500">Normal</span>
                </p>
            </div>
        </div>
    );
};


const DashboardPage: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [visibleMetrics, setVisibleMetrics] = useState<Set<string>>(
    new Set(allMetrics.map(m => m.key))
  );
  
  const [selectedChartKey, setSelectedChartKey] = useState<string>('bloodPressure');

  const toggleMetric = (key: string) => {
    setVisibleMetrics(prev => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
        if (selectedChartKey === key && newSet.size > 0) {
          setSelectedChartKey(newSet.values().next().value);
        } else if (newSet.size === 0) {
            setSelectedChartKey('');
        }
      } else {
        newSet.add(key);
        if(selectedChartKey === '') {
            setSelectedChartKey(key);
        }
      }
      return newSet;
    });
  };
  
  const activeMetricsForChart = useMemo(() => {
    return allMetrics.filter(m => visibleMetrics.has(m.key));
  }, [visibleMetrics]);

  const selectedMetricData = useMemo(() => {
    return allMetrics.find(m => m.key === selectedChartKey);
  }, [selectedChartKey]);

  const axisColor = theme === 'dark' ? '#94A3B8' : '#64748B';
  const gridColor = theme === 'dark' ? '#334155' : '#e0e0e0';
  const tooltipStyle = {
      backgroundColor: theme === 'dark' ? '#1E293B' : '#fff',
      border: `1px solid ${theme === 'dark' ? '#334155' : '#ccc'}`,
      color: theme === 'dark' ? '#f1f5f9' : '#1E293B',
  };

  return (
    <div className="bg-background min-h-full p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-on-surface mb-2">Bun venit, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-on-surface-secondary mb-6">Selectează ce dorești să vizualizezi astăzi.</p>
        
        <div className="bg-surface rounded-lg shadow-md p-4 mb-8">
            <div className="flex flex-wrap justify-center gap-4">
                {allMetrics.map(metric => (
                    <button 
                        key={metric.key} 
                        onClick={() => toggleMetric(metric.key)}
                        className={`flex flex-col items-center justify-center p-2 rounded-lg w-20 h-20 transition-all duration-200 ${visibleMetrics.has(metric.key) ? 'bg-primary/10 scale-110' : 'opacity-50 hover:opacity-100 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                        title={metric.title}
                    >
                        <metric.icon className={`w-8 h-8 ${metric.color}`} />
                        <span className="text-xs mt-1 font-medium text-on-surface-secondary">{metric.title}</span>
                    </button>
                ))}
            </div>
        </div>

        {visibleMetrics.size > 0 ? (
            <div className="space-y-8">
                {metricGroups.map(group => {
                    const visibleGroupMetrics = group.keys.filter(key => visibleMetrics.has(key));
                    if (visibleGroupMetrics.length === 0) return null;
                    
                    return (
                        <div key={group.title}>
                            <h2 className="text-2xl font-bold text-on-surface">{group.title}</h2>
                            <p className="text-on-surface-secondary mt-1 mb-4">{group.description}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {allMetrics
                                    .filter(metric => visibleGroupMetrics.includes(metric.key))
                                    .map(metric => <MetricCard key={metric.key} metric={metric} />)
                                }
                                {group.keys.includes('weight') && visibleMetrics.has('weight') && <IMCCard />}
                            </div>
                        </div>
                    );
                })}
            </div>
        ) : (
            <div className="text-center py-16 bg-surface rounded-lg shadow-md">
                <Lightbulb className="w-12 h-12 mx-auto text-on-surface-secondary" />
                <h3 className="mt-4 text-xl font-semibold text-on-surface">Nicio metrică selectată</h3>
                <p className="mt-2 text-on-surface-secondary">Apasă pe o pictogramă de mai sus pentru a afișa datele.</p>
            </div>
        )}

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 bg-surface rounded-lg shadow-md p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <h2 className="text-xl font-semibold text-on-surface mb-2 sm:mb-0">
                        Evoluție: <span className="text-primary">{selectedMetricData?.title || 'Niciuna'}</span>
                    </h2>
                    {activeMetricsForChart.length > 0 && (
                         <select 
                            value={selectedChartKey}
                            onChange={(e) => setSelectedChartKey(e.target.value)}
                            className="w-full sm:w-auto bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md px-3 py-1.5 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                         >
                            {activeMetricsForChart.map(metric => (
                                <option key={metric.key} value={metric.key}>{metric.title}</option>
                            ))}
                        </select>
                    )}
                </div>
                <div style={{ width: '100%', height: 300 }}>
                    {selectedMetricData ? (
                         <ResponsiveContainer>
                            <LineChart data={selectedMetricData.chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                                <XAxis dataKey="name" stroke={axisColor} />
                                <YAxis stroke={axisColor} domain={['dataMin - 2', 'dataMax + 2']} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Legend wrapperStyle={{ color: axisColor }} />
                                <Line type="monotone" dataKey={selectedMetricData.dataKey} name={selectedMetricData.legendLabel} stroke={selectedMetricData.lineColor} strokeWidth={2} activeDot={{ r: 8 }} />
                                {selectedMetricData.dataKey2 && selectedMetricData.line2Color && selectedMetricData.legendLabel2 && (
                                    <Line type="monotone" dataKey={selectedMetricData.dataKey2} name={selectedMetricData.legendLabel2} stroke={selectedMetricData.line2Color} strokeWidth={2} />
                                )}
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="flex items-center justify-center h-full text-on-surface-secondary">
                            <p>Selectează o metrică pentru a vizualiza graficul.</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="lg:col-span-1 bg-surface rounded-lg shadow-md p-6 flex flex-col">
                <h2 className="text-xl font-semibold text-on-surface mb-4">
                    <Lightbulb className="w-6 h-6 inline-block mr-2 text-amber-400" />
                    Perspective AI
                </h2>
                <div className="space-y-4 text-sm flex-grow">
                     <div className="flex items-start">
                        <span className="text-green-500 font-bold mr-2 mt-1">▲</span>
                        <p className="text-on-surface-secondary">
                            <strong className="text-on-surface">Trend pozitiv:</strong> Media pașilor zilnici a crescut cu 15% săptămâna aceasta. Continuă tot așa!
                        </p>
                    </div>
                    <div className="flex items-start">
                        <span className="text-yellow-500 font-bold mr-2 mt-1">●</span>
                        <p className="text-on-surface-secondary">
                            <strong className="text-on-surface">Atenționare somn:</strong> Calitatea somnului a fost sub medie în 3 din ultimele 7 nopți. Încearcă o rutină de relaxare.
                        </p>
                    </div>
                     <div className="flex items-start">
                        <span className="text-blue-500 font-bold mr-2 mt-1">ℹ️</span>
                         <p className="text-on-surface-secondary">
                            <strong className="text-on-surface">Sfat:</strong> Tensiunea arterială a avut un vârf Joi. Corelează cu jurnalul de stres pentru a identifica posibili factori.
                        </p>
                    </div>
                </div>
                <button className="mt-6 w-full text-sm font-medium py-2 px-4 rounded-md border border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700 text-on-surface-secondary transition-colors">
                    Vezi raport complet
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;