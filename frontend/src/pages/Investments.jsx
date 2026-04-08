import { useState, useEffect } from 'react';
import api from '../api';
import { 
  TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, 
  Search, Plus, PieChart as PieIcon 
} from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';

const Investments = () => {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInvestments();
  }, []);

  const fetchInvestments = async () => {
    try {
      const res = await api.get('/investments/');
      setInvestments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const totalPortfolio = investments.reduce((acc, inv) => acc + (inv.quantity * inv.current_price), 0);
  const totalProfit = investments.reduce((acc, inv) => acc + ((inv.current_price - inv.average_price) * inv.quantity), 0);
  const profitPercent = totalPortfolio > 0 ? (totalProfit / (totalPortfolio - totalProfit)) * 100 : 0;

  const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const doughnutData = {
    labels: investments.map(i => i.symbol),
    datasets: [{
      data: investments.map(i => i.quantity * i.current_price),
      backgroundColor: ['#0ea5e9', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#ec4899'],
      borderWidth: 0,
      cutout: '75%'
    }]
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Investimentos & Portfolio</h1>
          <p className="text-slate-500">Acompanhe a rentabilidade e alocação de seus ativos.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-prime-500 text-white rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-prime-500/20">
          <Plus size={20} />
          <span>Novo Ativo</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Portfolio Stats */}
        <div className="lg:col-span-2 space-y-6">
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass p-8 rounded-[32px] card-gradient border border-slate-200 dark:border-slate-800">
                 <div className="flex justify-between items-center mb-4">
                    <div className="p-3 bg-prime-500/10 text-prime-500 rounded-2xl"><Wallet size={24} /></div>
                    <span className="text-xs font-bold text-slate-400">Total Investido</span>
                 </div>
                 <p className="text-3xl font-extrabold">{formatCurrency(totalPortfolio)}</p>
                 <div className="mt-4 flex items-center gap-2 text-green-500 font-bold text-sm">
                    <ArrowUpRight size={16} />
                    <span>{profitPercent.toFixed(2)}% de rentabilidade acumulada</span>
                 </div>
              </div>

              <div className="glass p-8 rounded-[32px] card-gradient border border-slate-200 dark:border-slate-800">
                 <div className="flex justify-between items-center mb-4">
                    <div className="p-3 bg-green-500/10 text-green-500 rounded-2xl"><TrendingUp size={24} /></div>
                    <span className="text-xs font-bold text-slate-400">Lucro/Prejuízo Estimado</span>
                 </div>
                 <p className={`text-3xl font-extrabold ${totalProfit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {totalProfit >= 0 ? '+' : ''}{formatCurrency(totalProfit)}
                 </p>
                 <div className="mt-4 text-slate-400 text-xs font-medium">Baseado no preço médio e cotação atual.</div>
              </div>
           </div>

           <div className="glass rounded-[32px] overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                 <h2 className="font-bold">Seus Ativos</h2>
                 <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input type="text" placeholder="Buscar..." className="bg-slate-100 dark:bg-slate-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none" />
                 </div>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-slate-50/50 dark:bg-slate-800/20">
                       <tr>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Ativo</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Quant.</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">P. Médio</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Atual</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Rent. %</th>
                          <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Total</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                       {investments.map(inv => (
                          <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                             <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                   <div className="w-10 h-10 rounded-xl bg-prime-100 dark:bg-slate-800 flex items-center justify-center font-bold text-prime-600 text-xs">
                                      {inv.symbol.substring(0,2)}
                                   </div>
                                   <div>
                                      <p className="font-bold">{inv.symbol}</p>
                                      <p className="text-xs text-slate-400">{inv.name}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="px-6 py-4 text-sm">{inv.quantity}</td>
                             <td className="px-6 py-4 text-sm">{formatCurrency(inv.average_price)}</td>
                             <td className="px-6 py-4 text-sm font-semibold">{formatCurrency(inv.current_price)}</td>
                             <td className={`px-6 py-4 text-sm font-bold ${inv.profitability >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {inv.profitability > 0 ? '+' : ''}{inv.profitability.toFixed(2)}%
                             </td>
                             <td className="px-6 py-4 text-sm font-bold text-right">{formatCurrency(inv.quantity * inv.current_price)}</td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>

        {/* Allocation Sidebar */}
        <div className="space-y-6">
           <div className="glass p-8 rounded-[32px]">
              <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
                 <PieIcon className="text-prime-500" size={20} />
                 Alocação de Ativos
              </h2>
              <div className="relative h-[240px] flex items-center justify-center">
                 <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
                 <div className="absolute flex flex-col items-center">
                    <span className="text-xs text-slate-500 font-medium">Patrimônio</span>
                    <span className="text-xl font-bold">{formatCurrency(totalPortfolio)}</span>
                 </div>
              </div>
              <div className="mt-8 space-y-3">
                 {investments.map((inv, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                       <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[idx] }}></div>
                          <span>{inv.symbol}</span>
                       </div>
                       <span className="font-bold">
                          {((inv.quantity * inv.current_price / totalPortfolio) * 100).toFixed(1)}%
                       </span>
                    </div>
                 ))}
              </div>
           </div>

           <div className="bg-prime-600 rounded-[32px] p-8 text-white relative overflow-hidden group">
              <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-2">Análise de IA ✨</h3>
                 <p className="text-prime-100 text-sm leading-relaxed">
                   Seu portfolio de {investments.length} ativos está diversificado. Sua maior alocação é em <b>{investments.reduce((a, b) => (a.quantity * a.current_price) > (b.quantity * b.current_price) ? a : b, {symbol: 'N/A'}).symbol}</b>.
                 </p>
                 <button className="mt-6 bg-white text-prime-600 px-6 py-2 rounded-xl text-sm font-bold hover:bg-prime-50 transition-colors">
                    Ver Insights
                 </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Investments;
