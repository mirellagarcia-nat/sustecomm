import React from 'react';

export default function SpreadsheetDashboard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-natura-light px-4 py-3 border-b border-gray-200 flex items-center justify-between">
         <h3 className="font-semibold text-natura-brown flex items-center">
          <svg className="w-5 h-5 mr-2 text-natura-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
          Google Sheets / Controle do Time
        </h3>
        <span className="text-xs bg-natura-orange text-white px-2 py-1 rounded-full font-medium">Integração API Mock</span>
      </div>
      <div className="p-0 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm">
              <th className="p-3 font-medium text-gray-500">ID da Task</th>
              <th className="p-3 font-medium text-gray-500">Responsável</th>
              <th className="p-3 font-medium text-gray-500">Status</th>
              <th className="p-3 font-medium text-gray-500">Data</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <tr className="border-b border-gray-50 hover:bg-natura-light/30 transition-colors">
              <td className="p-3 text-gray-800">#ECO-1025</td>
              <td className="p-3 text-gray-800">Maria Silva</td>
              <td className="p-3"><span className="text-natura-orange border border-natura-orange bg-natura-orange/10 px-2 py-1 rounded-md text-xs font-semibold">Em Andamento</span></td>
              <td className="p-3 text-gray-500">27/03/2026</td>
            </tr>
            <tr className="border-b border-gray-50 hover:bg-natura-light/30 transition-colors">
              <td className="p-3 text-gray-800">#ECO-1026</td>
              <td className="p-3 text-gray-800">João Souza</td>
              <td className="p-3"><span className="text-avon-magenta border border-avon-magenta bg-avon-magenta/10 px-2 py-1 rounded-md text-xs font-semibold">Pendente</span></td>
              <td className="p-3 text-gray-500">28/03/2026</td>
            </tr>
            <tr className="hover:bg-natura-light/30 transition-colors">
              <td className="p-3 text-gray-800">#ECO-1027</td>
              <td className="p-3 text-gray-800">Ana Vitória</td>
              <td className="p-3"><span className="text-green-600 border border-green-600 bg-green-50 px-2 py-1 rounded-md text-xs font-semibold">Concluído</span></td>
              <td className="p-3 text-gray-500">26/03/2026</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 p-4 border-t border-gray-100 flex justify-between items-center">
        <p className="text-xs text-gray-500">Os dados acima simulam a leitura via API do Google Sheets.</p>
        <button className="text-sm text-natura-brown font-medium hover:text-natura-orange transition-colors">Abrir no Sheets ↗</button>
      </div>
    </div>
  );
}
