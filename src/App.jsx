import { useState } from 'react'

function App() {
  const [chatAberto, setChatAberto] = useState(false);
  const [etapaChat, setEtapaChat] = useState('inicio');
  
  // --- 1. NOVOS ESTADOS PARA ACESSIBILIDADE ---
  const [tamanhoFonte, setTamanhoFonte] = useState(16); 
  const [altoContraste, setAltoContraste] = useState(false);

  const fluxos = {
    inicio: {
      texto: "Olá! Sou seu assistente de acessibilidade. Como posso ajudar?",
      opcoes: [
        { label: "⚖️ Ver Meus Direitos", proximo: "leis" },
        { label: "🚨 Denunciar Obstáculo", proximo: "denuncia" },
        { label: "📍 Ver Rotas Acessíveis", proximo: "rota" }
      ]
    },
    leis: {
      texto: "Temos leis Locais e Nacionais. Qual deseja consultar?",
      opcoes: [
        { label: "🚌 Transporte e Passe Livre", proximo: "passe" },
        { label: "🏫 Educação e Apoio Escolar", proximo: "educacao" },
        { label: "💼 Vagas e Cotas (Emprego)", proximo: "trabalho" },
        { label: "🏥 Saúde e Prioridade", proximo: "saude" },
        { label: "⬅️ Voltar", proximo: "inicio" }
      ]
    },
    passe: {
      texto: "O Passe Livre Federal garante gratuidade em viagens interestaduais.",
      opcoes: [{ label: "Entendi!", proximo: "inicio" }] 
    },
    educacao: {
      texto: "Toda escola (pública ou privada) é obrigada a aceitar a matrícula e oferecer mediador/auxiliar sem cobrar taxas extras.",
      opcoes: [{ label: "Entendi!", proximo: "inicio" }]
    },
    trabalho: {
      texto: "Empresas com 100 ou mais funcionários devem preencher de 2% a 5% dos seus cargos com beneficiários reabilitados ou pessoas com deficiência.",
      opcoes: [{ label: "Entendi!", proximo: "inicio" }]
    },
    saude: {
      texto: "PCDs possuem atendimento prioritário em hospitais públicos e privados, além de isenção de impostos na compra de veículos (IPI/ICMS).",
      opcoes: [{ label: "Entendi!", proximo: "inicio" }]
  },
    denuncia: {
      texto: "Para denunciar, use o menu 'Denúncias' e anexe uma foto do local.",
      opcoes: [{ label: "Voltar", proximo: "inicio" }]
    },
    rota: {
      texto: "O sistema de rotas inteligentes está em desenvolvimento!",
      opcoes: [{ label: "Voltar", proximo: "inicio" }]
    }
  };

  return (
    // --- 2. APLICAÇÃO DO TAMANHO DA FONTE E CONTRASTE NA DIV PRINCIPAL ---
    <div 
      style={{ fontSize: `${tamanhoFonte}px` }}
      className={`min-h-screen p-4 font-sans max-w-2xl mx-auto transition-all ${altoContraste ? 'bg-black text-yellow-400' : 'bg-white text-gray-800'}`}
    >
      
      {/* Barra de Acessibilidade */}
      <div className="flex justify-end items-center gap-2 mb-4 border-b pb-4">
        <button 
          onClick={() => {
            const texto = "Bem-vindo ao Portal Inclusivo. Escolha uma das opções abaixo.";
            const msg = new SpeechSynthesisUtterance(texto);
            msg.lang = 'pt-BR';
            window.speechSynthesis.speak(msg);
          }}
          className="bg-blue-100 hover:bg-blue-200 p-2 rounded-lg text-xl shadow-sm transition-all active:scale-90"
          title="Ouvir página"
        >
          🔊
        </button> 
        
        {/* BOTÃO DIMINUIR FONTE */}
        <button 
          onClick={() => setTamanhoFonte(prev => Math.max(prev - 2, 12))}
          className="bg-gray-200 hover:bg-gray-300 p-2 rounded text-xs w-10 h-10 flex items-center justify-center font-bold text-black"
        >
          A-
        </button>

        {/* BOTÃO AUMENTAR FONTE */}
        <button 
          onClick={() => setTamanhoFonte(prev => Math.min(prev + 2, 32))}
          className="bg-gray-200 hover:bg-gray-300 p-2 rounded text-lg w-10 h-10 flex items-center justify-center font-bold text-black"
        >
          A+
        </button>

        {/* BOTÃO ALTO CONTRASTE */}
        <button 
          onClick={() => setAltoContraste(!altoContraste)}
          className={`${altoContraste ? 'bg-yellow-400 text-black' : 'bg-black text-white'} px-4 py-2 rounded text-sm font-bold transition-all`}
        >
          {altoContraste ? 'Modo Normal' : 'Contraste'}
        </button>
      </div>

      <header className="mb-8 text-center mt-6">
        <h1 className={`text-3xl font-extrabold ${altoContraste ? 'text-yellow-400' : 'text-blue-700'}`}>Portal Inclusivo</h1>
        <p className={altoContraste ? 'text-yellow-200' : 'text-gray-600'}>Sua cidade com mais acessibilidade</p>
      </header>

      {/* Grid de Botões Grandes */}
      <div className="grid grid-cols-1 gap-4 mb-10">
        <button 
          onClick={() => {
            setChatAberto(true);
            setEtapaChat('leis'); 
            const msg = new SpeechSynthesisUtterance("Abrindo guia de direitos e leis.");
            msg.lang = 'pt-BR';
            window.speechSynthesis.speak(msg);
          }}
          className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg flex flex-col items-center hover:bg-blue-700 active:scale-95 transition-all"
        >
          <span className="text-4xl mb-2">📜</span>
          <span className="text-xl font-bold">Leis e Direitos</span> 
        </button>

        <button 
          className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg flex flex-col items-center hover:bg-emerald-700 active:scale-95 transition-all"
          onClick={() => alert("Capture a foto da barreira para registro de denúncia.")}
        >
          <span className="text-4xl mb-2">📸</span>
          <span className="text-xl font-bold">Fazer Denúncia</span>
        </button>

        <a 
          href="https://www.google.com/maps/search/acessibilidade" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-orange-500 text-white p-6 rounded-2xl shadow-lg flex flex-col items-center hover:bg-orange-600 active:scale-95 transition-all no-underline"
        > 
          <span className="text-4xl mb-2">🗺️</span>
          <span className="text-xl font-bold">Mapa de Acessibilidade</span> 
        </a>
      </div>

      {/* Chatbot Flutuante */}
      <div className="fixed bottom-6 right-6">
        {chatAberto && (
          <div className="bg-white border-2 border-blue-500 w-72 mb-4 rounded-xl shadow-2xl p-4 text-gray-800">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
              <span className="font-bold text-blue-700">Assistente IA</span>
              <button onClick={() => setChatAberto(false)} className="text-gray-400">✖</button>
            </div>
            <p className="text-sm mb-4">{fluxos[etapaChat].texto}</p>
            <div className="flex flex-col gap-2">
              {fluxos[etapaChat].opcoes.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => setEtapaChat(opt.proximo)}
                  className="bg-blue-50 text-blue-700 p-2 rounded-lg text-sm text-left hover:bg-blue-100"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
        <button 
          onClick={() => setChatAberto(!chatAberto)}
          className="bg-blue-700 text-white w-16 h-16 rounded-full shadow-2xl text-3xl flex items-center justify-center hover:scale-110 transition"
        >
          💬
        </button>
      </div>

      <footer className="text-center text-gray-400 text-xs mt-10">
        Versão MVP 1.0 - Protótipo
      </footer>
    </div>
  )
}

export default App