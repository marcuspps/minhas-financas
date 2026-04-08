import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  History, PieChart, TrendingUp, Tag, LogOut, 
  Menu, X, Sun, Moon, Home, Wallet
} from 'lucide-react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(localStorage.getItem('theme') === 'dark');
  const navigate = useNavigate();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const navItems = [
    { to: "/", icon: <Home size={20} />, label: "Dashboard" },
    { to: "/transacoes", icon: <History size={20} />, label: "Transações" },
    { to: "/categorias", icon: <Tag size={20} />, label: "Categorias" },
    { to: "/investimentos", icon: <TrendingUp size={20} />, label: "Investimentos" },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass border-r transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-prime-500 rounded-lg flex items-center justify-center text-white font-bold">M</div>
            <span className="text-xl font-bold tracking-tight">MinhasFinanças</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden"><X size={24} /></button>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-prime-500 text-white shadow-lg shadow-prime-500/30' : 'hover:bg-slate-200 dark:hover:bg-slate-800'}`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-6 space-y-4 border-t border-slate-200 dark:border-slate-800">
          <button onClick={() => setIsDark(!isDark)} className="flex items-center gap-3 w-full px-4 py-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            <span>{isDark ? 'Modo Claro' : 'Modo Escuro'}</span>
          </button>
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
            <LogOut size={20} />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 lg:px-8 py-8 relative">
        <header className="flex justify-between items-center mb-8">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-slate-200 rounded-lg"><Menu size={24} /></button>
          <div className="hidden lg:block">
            <h1 className="text-2xl font-bold">Olá, {user?.first_name || user?.username}! 👋</h1>
            <p className="text-slate-500">Veja o que aconteceu nas suas finanças hoje.</p>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
                <p className="font-bold">{user?.first_name} {user?.last_name}</p>
                <p className="text-xs text-slate-500">Membro Premium</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-prime-500 flex items-center justify-center font-bold">
                {user?.username[0].toUpperCase()}
             </div>
          </div>
        </header>

        <div className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
