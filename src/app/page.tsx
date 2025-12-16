// ARQUIVO: src/app/page.tsx
"use client";

import { useState } from "react";
import { Search, MapPin, PackageCheck, Truck } from "lucide-react";

export default function Home() {
  const [code, setCode] = useState("");
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;

    setLoading(true);
    setSearched(false);
    
    try {
      // O ERRO ACONTECIA AQUI. Certifique-se que a rota /api/track existe
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      
      if (res.ok) {
        const data = await res.json();
        setEvents(data.events || []);
        setSearched(true);
      } else {
        alert("Erro ao conectar com o servidor.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] flex flex-col items-center justify-center p-6 font-sans text-slate-800">
      
      {/* Área Central Limpa */}
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden border border-slate-100 p-8 md:p-12">
        
        {/* Cabeçalho Acolhedor */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl mb-4">
            <PackageCheck size={28} strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Rastrear Pedido</h1>
          <p className="text-slate-500 mt-2 text-sm">Digite o código enviado para o seu e-mail.</p>
        </div>

        {/* Input Elegante */}
        <form onSubmit={handleSearch} className="relative group mb-8">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="Ex: LB123456789HK"
            className="block w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all outline-none text-lg"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-slate-900 hover:bg-slate-800 text-white px-6 rounded-lg font-medium transition-all text-sm disabled:opacity-70"
          >
            {loading ? "Buscando..." : "Rastrear"}
          </button>
        </form>

        {/* Resultado (Timeline Limpa) */}
        {searched && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Status Atual</p>
                <p className="text-xl font-semibold text-emerald-600">{events[0]?.status}</p>
              </div>
              <Truck className="text-slate-200 h-8 w-8" />
            </div>

            <div className="space-y-0">
              {events.map((event, index) => (
                <div key={index} className="relative pl-8 pb-8 last:pb-0">
                  {/* Linha vertical */}
                  {index !== events.length - 1 && (
                    <div className="absolute left-[11px] top-3 bottom-0 w-[2px] bg-slate-100"></div>
                  )}
                  
                  {/* Bolinha */}
                  <div className={`absolute left-[3px] top-[6px] w-[18px] h-[18px] rounded-full border-4 border-white ${index === 0 ? 'bg-blue-600 shadow-md ring-1 ring-blue-100' : 'bg-slate-300'}`}></div>

                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                    <span className="text-sm font-medium text-slate-400 w-32 shrink-0">{event.date}</span>
                    <div>
                      <p className={`text-base font-medium ${index === 0 ? 'text-slate-900' : 'text-slate-600'}`}>
                        {event.status}
                      </p>
                      <p className="text-sm text-slate-400 mt-0.5 flex items-center gap-1">
                        <MapPin size={12} /> {event.location}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <p className="mt-8 text-center text-slate-400 text-xs">
        Logística Segura &copy; 2024. Todos os direitos reservados.
      </p>
    </main>
  );
}