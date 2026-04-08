import { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Tag, ChevronRight, MoreVertical } from 'lucide-react';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories/');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const parentCategories = categories.filter(c => !c.parent);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Categorias</h1>
          <p className="text-slate-500">Organize suas movimentações com hierarquia.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-prime-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-prime-500/20">
          <Plus size={18} />
          <span>Nova Categoria</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {parentCategories.map(parent => (
          <div key={parent.id} className="glass p-6 rounded-[32px] border border-slate-200 dark:border-slate-800">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-inner" style={{ backgroundColor: parent.color }}>
                   <Tag size={20} />
                </div>
                <div>
                   <h3 className="font-bold">{parent.name}</h3>
                   <p className="text-xs text-slate-500">Categoria Principal</p>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"><MoreVertical size={18} /></button>
            </div>

            <div className="space-y-2 mt-6">
               {categories.filter(c => c.parent === parent.id).map(sub => (
                  <div key={sub.id} className="flex justify-between items-center p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                     <div className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-slate-400" />
                        <span className="text-sm font-medium">{sub.name}</span>
                     </div>
                     <div className="w-2 h-2 rounded-full" style={{ backgroundColor: sub.color }}></div>
                  </div>
               ))}
               <button className="w-full text-center py-2 text-xs font-bold text-prime-500 hover:text-prime-600 border border-dashed border-prime-500/30 rounded-xl mt-2 transition-colors">
                  + Adicionar Subcategoria
               </button>
            </div>
          </div>
        ))}
        {parentCategories.length === 0 && !loading && (
           <div className="col-span-full py-12 text-center text-slate-500 glass rounded-[32px]">Nenhuma categoria cadastrada.</div>
        )}
      </div>
    </div>
  );
};

export default Categories;
