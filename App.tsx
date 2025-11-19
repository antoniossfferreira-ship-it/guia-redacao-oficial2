import React, { useState } from 'react';
import { BookOpen, Bot, CheckSquare, FileText, Menu, X } from 'lucide-react';
import { ViewState } from './types';
import { Guide } from './components/Guide';
import { Assistant } from './components/Assistant';
import { Quiz } from './components/Quiz';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.GUIDE);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: ViewState.GUIDE, label: 'Manual de Consulta', icon: BookOpen },
    { id: ViewState.ASSISTANT, label: 'Assistente IA', icon: Bot },
    { id: ViewState.QUIZ, label: 'Praticar (Quiz)', icon: CheckSquare },
  ];

  const renderContent = () => {
    switch (currentView) {
      case ViewState.GUIDE:
        return <Guide />;
      case ViewState.ASSISTANT:
        return <Assistant />;
      case ViewState.QUIZ:
        return <Quiz />;
      default:
        return <Guide />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 text-slate-900 font-sans overflow-hidden">
      
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-slate-900 text-white shadow-xl z-20">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-2 rounded-lg shadow-lg shadow-blue-500/30">
              <FileText size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Redação Oficial</h1>
              <p className="text-xs text-slate-400">Guia do Cursista</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                currentView === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} className={currentView === item.id ? 'text-blue-200' : 'text-slate-500 group-hover:text-white'} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">Versão 1.0.0</p>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 text-white z-30 px-4 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-md">
            <FileText size={18} />
          </div>
          <span className="font-bold">Redação Oficial</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/95 z-20 flex flex-col pt-20 px-6 space-y-4 md:hidden animate-fadeIn">
           {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-lg border ${
                currentView === item.id 
                  ? 'bg-blue-600 border-blue-500 text-white' 
                  : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              <item.icon size={24} />
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col relative w-full md:static pt-16 md:pt-0">
        <div className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full overflow-y-auto">
           {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;