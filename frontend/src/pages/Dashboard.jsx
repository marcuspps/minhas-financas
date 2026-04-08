import { useState, useEffect } from 'react';
import api from '../api';
import { 
  TrendingUp, TrendingDown, Landmark, PieChart as PieIcon,
  ArrowUpRight, Plus
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, 
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/summary/')
      .then(res => setData(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center min-h-[400px]">Carregando dados...</div>;

  const { overview, top_categories, monthly_history } = data;

  const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const cards = [
    { label: "Saldo Total", value: overview.balance, icon: <Landmark className="text-prime-500" />, trend: "+2.4%", color: "blue" },
    { label: "Receitas Mês", value: overview.income_month, icon: <TrendingUp className="text-green-500" />, trend: "+12%", color: "green" },
    { label: "Despesas Mês", value: overview.expense_month, icon: <TrendingDown className="text-red-500" />, trend: "-5%", color: "red" },
    { label: "Investimentos", value: overview.investments_total, icon: <TrendingUp className="text-purple-500" />, trend: "+8.1%", color: "purple" },
  ];

  const lineData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [{
      label: 'Saldo ao Tempo',
      data: [12000, 15000, 14000, 18000, 22000, overview.balance],
      fill: true,
      borderColor: '#0ea5e9',
      backgroundColor: 'rgba(14, 165, 233, 0.1)',
      tension: 0.4,
    }]
  };

  const pieData = {
    labels: top_categories.map(c => c.category__name || 'Geral'),
    datasets: [{
      data: top_categories.map(c => c.total),
      backgroundColor: ['#0ea5e9', '#22c55e', '#ef4444', '#f59e0b', '#8b5cf6'],
      borderWidth: 0,
    }]
  };

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="card-gradient glass p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 dark:border-slate-800 group translate-y-0 hover:-translate-y-1">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${card.color === 'green' ? 'bg-green-100 text-green-600' : 'bg-prime-100 text-prime-600'}`}>
                {card.trend}
              </span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{card.label}</h3>
            <p className="text-2xl font-bold mt-1">{formatCurrency(card.value)}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-8 rounded-3xl min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Evolução de Saldo</h2>
            <div className="flex gap-2">
               <button className="px-3 py-1 bg-prime-100 text-prime-600 rounded-full text-xs font-bold">6 Meses</button>
               <button className="px-3 py-1 hover:bg-slate-100 rounded-full text-xs font-medium dark:hover:bg-slate-800 transition-colors">1 Ano</button>
            </div>
          </div>
          <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
        </div>

        <div className="glass p-8 rounded-3xl min-h-[400px]">
          <h2 className="text-xl font-bold mb-6">Gastos por Categoria</h2>
          <div className="h-[250px] flex items-center justify-center">
            <Pie data={pieData} options={{ maintainAspectRatio: false }} />
          </div>
          <div className="mt-4 space-y-2">
            {top_categories.map((c, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{c.category__name || 'Geral'}</span>
                <span className="font-bold">{formatCurrency(c.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recents & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="glass p-8 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
               <h2 className="text-xl font-bold">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
               {[
                 { label: 'Nova Receita', icon: <Plus />, color: 'bg-green-500' },
                 { label: 'Nova Despesa', icon: <Plus />, color: 'bg-red-500' },
                 { label: 'Investir', icon: <ArrowUpRight />, color: 'bg-prime-500' },
                 { label: 'Relatórios', icon: <PieIcon />, color: 'bg-slate-700' },
               ].map((action, i) => (
                 <button key={i} className="flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all group">
                    <div className={`${action.color} text-white p-3 rounded-xl shadow-lg shadow-${action.color}/20 group-hover:scale-110 transition-transform`}>
                       {action.icon}
                    </div>
                    <span className="text-xs font-bold">{action.label}</span>
                 </button>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;
