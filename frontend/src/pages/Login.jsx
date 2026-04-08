import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';
import api from '../api';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '', email: '', first_name: '', last_name: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(formData.username, formData.password);
      } else {
        await api.post('/auth/register/', formData);
        await login(formData.username, formData.password);
      }
      navigate('/');
    } catch (err) {
      setError('Credenciais inválidas ou erro no servidor. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-prime-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[100px] animate-pulse"></div>
      </div>

      <div className="w-full max-w-md glass p-8 rounded-[40px] shadow-2xl relative z-10 border border-white/10">
        <div className="text-center mb-10">
           <div className="w-16 h-16 bg-prime-500 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4 shadow-lg shadow-prime-500/50">M</div>
           <h1 className="text-3xl font-bold text-white tracking-tight">
             {isLogin ? 'Bem-vindo de volta' : 'Crie sua conta'}
           </h1>
           <p className="text-slate-400 mt-2">
             {isLogin ? 'Gerencie suas finanças com tecnologia de ponta.' : 'Comece sua jornada financeira hoje.'}
           </p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl text-sm mb-6 animate-shake">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <input 
                  type="text" placeholder="Nome" 
                  className="w-full bg-slate-800/50 border border-white/10 rounded-2xl py-4 px-12 text-white focus:outline-none focus:border-prime-500 transition-colors"
                  value={formData.first_name} onChange={e => setFormData({...formData, first_name: e.target.value})} required
                />
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              </div>
              <div className="relative">
                <input 
                  type="text" placeholder="Sobrenome" 
                  className="w-full bg-slate-800/50 border border-white/10 rounded-2xl py-4 px-4 text-white focus:outline-none focus:border-prime-500 transition-colors"
                  value={formData.last_name} onChange={e => setFormData({...formData, last_name: e.target.value})} required
                />
              </div>
            </div>
          )}
          
          <div className="relative">
            <input 
              type="text" placeholder="Usuário" 
              className="w-full bg-slate-800/50 border border-white/10 rounded-2xl py-4 px-12 text-white focus:outline-none focus:border-prime-500 transition-colors"
              value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} required
            />
            <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          </div>

          {!isLogin && (
             <div className="relative">
              <input 
                type="email" placeholder="E-mail" 
                className="w-full bg-slate-800/50 border border-white/10 rounded-2xl py-4 px-12 text-white focus:outline-none focus:border-prime-500 transition-colors"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
            </div>
          )}

          <div className="relative">
            <input 
              type="password" placeholder="Senha" 
              className="w-full bg-slate-800/50 border border-white/10 rounded-2xl py-4 px-12 text-white focus:outline-none focus:border-prime-500 transition-colors"
              value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
          </div>

          <button 
            type="submit" disabled={loading}
            className="w-full bg-prime-600 hover:bg-prime-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-prime-600/30 flex items-center justify-center gap-2 mt-6 active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Processando...' : (isLogin ? 'Entrar Agora' : 'Criar Conta')}
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="text-center mt-8">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-400 hover:text-prime-400 text-sm font-medium transition-colors"
          >
            {isLogin ? 'Não tem uma conta? Cadastre-se' : 'Já tem uma conta? Entre aqui'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
