import React, { useState } from 'react';

export default function DocumentView() {
  const [docUrl, setDocUrl] = useState('https://docs.google.com/document/d/e/2PACX-1vT5oE0-1bV-/pub?embedded=true'); // Link de exemplo (embed)
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-[600px]">
      <div className="bg-avon-light px-4 py-3 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-avon-dark flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
          Documentação Google Docs
        </h3>
        <span className="text-xs bg-avon-pink text-white px-2 py-1 rounded-full font-medium">Modo Leitura (Iframe)</span>
      </div>
      <div className="flex-1 bg-gray-50 flex flex-col">
        {/* Usando um iframe de exemplo de Docs Público */}
        <iframe 
          src={docUrl}
          className="w-full h-full border-0"
          title="Google Docs Embed"
          allowFullScreen
        ></iframe>
        <div className="p-3 bg-white text-xs text-gray-400 text-center border-t border-gray-100">
           Para edição real e leitura, garantimos os acessos adequados de compartilhamento e adicionamos a URL na configuração.
        </div>
      </div>
    </div>
  );
}
