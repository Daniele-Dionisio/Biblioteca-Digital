

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { consultarDisponibilidade, demonstrarEventLoop } from "@/lib/avalability";
import { emit } from "@/lib/eventBus";

const coresPorGenero = {
  Romance: "bg-rose-400",
  "Mangá": "bg-red-500",
  Autoajuda: "bg-purple-400",
  "Fábula": "bg-amber-400",
};

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  const [consulta, setConsulta] = useState("idle"); 
  
  async function consultar() {
    demonstrarEventLoop();
    setConsulta("loading");
    const resposta = await consultarDisponibilidade(book);
    setConsulta(resposta ? "disponivel" : "indisponivel");
    emit(`Consulta concluída: ${title}`);
  }

  const textoConsulta = {
    loading: "Consultando...",
    disponivel: "Disponível para empréstimo",
    indisponivel: "Indisponível no momento",
  }[consulta];

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-lg">
      <div className={`flex h-32 items-center justify-center overflow-hidden ${coresPorGenero[genre]}`}>
        <span className="text-5xl font-bold text-white transition-transform group-hover:scale-125">
          {title[0]}
        </span>
      </div>
      <CardContent className="space-y-2">
        <h3 className="leading-snug font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">
          {author} · {pages} p.
        </p>
        <p className="text-xs text-muted-foreground">{genre}</p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Button size="sm" disabled={!available || emprestado} onClick={() => onEmprestar(book)}>
            {!available ? "Indisponível" : emprestado ? "Emprestado" : "Emprestar"}
          </Button>
          <Button size="sm" variant="outline" disabled={consulta === "loading"} onClick={consultar}>
            Consultar disponibilidade
          </Button>
        </div>
        {textoConsulta && (
          <p role="status" className="text-sm font-medium">
            {textoConsulta}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
