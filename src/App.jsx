import React from 'react';
import DocumentView from './components/DocumentView';
import SpreadsheetDashboard from './components/SpreadsheetDashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <header className="w-full bg-gradient-brands text-white py-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-bold">SE</div>
             <h1 className="text-xl font-bold tracking-tight">Sustentação E-Commerce</h1>
          </div>
          <nav>
            <ul className="flex space-x-6 text-sm font-medium">
              <li><a href="#" className="hover:text-natura-light transition-colors">Painel Geral</a></li>
              <li><a href="#" className="hover:text-natura-light transition-colors">Controle Sheets</a></li>
              <li><a href="#" className="hover:text-natura-light transition-colors">Base de Conhecimento</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Visão Geral do E-commerce</h2>
          <p className="text-gray-500">Acompanhamento e documentação unificada das rotinas e chamados da equipe nos moldes Natura e Avon.</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
           <div className="flex flex-col gap-6">
              <SpreadsheetDashboard />
              
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
                 <div>
                    <h4 className="font-bold text-gray-800">Exportar Relatórios do Google</h4>
                    <p className="text-sm text-gray-500">Gere métricas mensais a partir da leitura do Sheets.</p>
                 </div>
                 <button className="px-4 py-2 bg-natura-orange hover:bg-natura-brown text-white text-sm font-semibold rounded-lg transition-colors shadow-sm">
                    Gerar PDF
                 </button>
              </div>
           </div>
           
           <div>
              <DocumentView />
           </div>
        </div>
      </main>
      
      <footer className="bg-white border-t border-gray-200 py-6 mt-12 text-center text-sm text-gray-500">
         <div className="container mx-auto px-6">
            &copy; 2026 Sustentação E-commerce • Ferramentas de Google Workspace Embutidas e Conectadas por API
         </div>
      </footer>
    </div>
  );
}

export default App;
