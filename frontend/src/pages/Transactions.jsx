import { useState, useEffect } from 'react';
import api from '../api';
import { 
  Plus, Filter, Download, Trash2, Edit2, 
  ArrowUpCircle, ArrowDownCircle, Briefcase 
} from 'lucide-react';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    description: '', amount: '', date: new Date().toISOString().split('T')[0],
    type: 'expense', category: ''
  });

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await api.get('/transactions/');
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await api.get('/export/transactions/', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'transacoes.csv');
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      alert('Erro ao exportar dados');
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Minhas Transações</h1>
          <p className="text-slate-500">Histórico detalhado de suas movimentações.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium">
            <Download size={18} />
            <span>Exportar CSV</span>
          </button>
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-6 py-2 bg-prime-500 text-white rounded-xl hover:bg-prime-600 transition-colors font-bold shadow-lg shadow-prime-500/20">
            <Plus size={18} />
            <span>Nova Transação</span>
          </button>
        </div>
      </div>

      <div className="glass rounded-[32px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-4 text-sm font-semibold text-slate-500">Data</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-500">Descrição</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-500">Categoria</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-500">Valor</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-500">Tipo</th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-500 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-900">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors group">
                  <td className="px-6 py-4 text-sm">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                  <td className="px-6 py-4 font-medium">{t.description}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium">
                      {t.category_name || 'Diversos'}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-bold ${t.type === 'income' ? 'text-green-500' : t.type === 'investment' ? 'text-purple-500' : 'text-slate-900 dark:text-white'}`}>
                    {t.type === 'expense' ? '- ' : '+ '}{formatCurrency(t.amount)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       {t.type === 'income' && <ArrowUpCircle size={16} className="text-green-500" />}
                       {t.type === 'expense' && <ArrowDownCircle size={16} className="text-red-500" />}
                       {t.type === 'investment' && <Briefcase size={16} className="text-purple-500" />}
                       <span className="capitalize text-xs font-semibold">{t.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-prime-100 text-prime-600 rounded-lg transition-colors"><Edit2 size={16} /></button>
                      <button className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && !loading && (
                <tr>
                   <td colSpan="6" className="px-6 py-12 text-center text-slate-500">Nenhuma transação encontrada.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
