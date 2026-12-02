import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { subscribe } from "@/lib/eventBus";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]); 

  useEffect(() => {
    const cancelar = subscribe((evento) => {
      setAtividades((anteriores) => [evento, ...anteriores].slice(0, 5));
    });
    return cancelar;
  }, []); 

  return (
    <Card>
      <CardContent className="space-y-3">
        <h2 className="font-semibold">Atividade recente</h2>
        {atividades.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nada por aqui ainda.</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {atividades.map((a, i) => (
              <li key={`${a.time}-${i}`}>
                <span className="text-muted-foreground">{a.time}</span> {a.message}
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}