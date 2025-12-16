// ARQUIVO: src/app/api/track/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { code } = await request.json();

  // --- DADOS SIMULADOS (Para teste) ---
  // Aqui simulamos que a API (ex: 17track) retornou dados da China
  // Na vida real, você conectaria sua chave de API aqui.
  
  // Simula um delay natural de busca
  await new Promise(resolve => setTimeout(resolve, 1500));

  const dadosSujos = [
    { date: "20/12/2024 14:30", status: "Arrived at destination country", location: "Curitiba, Brazil" },
    { date: "18/12/2024 09:15", status: "Departed from departure country", location: "Shenzhen, China" }, // Vamos limpar isso
    { date: "15/12/2024 18:20", status: "Handed over to airline", location: "Hong Kong Airport" },
    { date: "14/12/2024 10:00", status: "Inbound in sorting center", location: "Guangdong Warehouse" }
  ];

  // --- O FILTRO DE HOSPITALIDADE (Limpeza) ---
  const dicionario: Record<string, string> = {
    "China": "Centro Logístico Internacional",
    "Shenzhen": "Unidade de Tratamento - CTE",
    "Hong Kong": "Terminal de Cargas - TCI",
    "Guangdong": "Depósito Central",
    "Handed over to airline": "Em trânsito para o Brasil",
    "Departed from departure country": "Despachado para o país de destino",
    "Arrived at destination country": "Chegou ao Brasil (Fiscalização)",
    "Inbound in sorting center": "Recebido na unidade de distribuição"
  };

  const limparTexto = (texto: string) => {
    let novoTexto = texto;
    Object.keys(dicionario).forEach(chave => {
      const regex = new RegExp(chave, "gi");
      novoTexto = novoTexto.replace(regex, dicionario[chave]);
    });
    return novoTexto;
  };

  const dadosLimpos = dadosSujos.map(evento => ({
    date: evento.date,
    status: limparTexto(evento.status),
    location: limparTexto(evento.location)
  }));

  return NextResponse.json({ events: dadosLimpos });
}