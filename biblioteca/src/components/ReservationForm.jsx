import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { emit } from "@/lib/eventBus";

function emailValido(valor) {
  return /^\S+@\S+\.\S+$/.test(valor);
}

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); 
    const limpo = email.trim();
    if (!emailValido(limpo)) {
      setErro("Digite seu e-mail para continuar.");
      setConfirmacao("");
      return;
    }
    setErro("");
    setConfirmacao(`Reserva enviada para ${limpo}.`);
    emit(`Reserva enviada: ${limpo}`);
    setEmail("");
  }

  function handleChange(event) {
    setEmail(event.target.value);
    if (erro) setErro(""); 
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3" noValidate>
          <h2 className="font-semibold">Reservar por e-mail</h2>
          <Input type="email" placeholder="maria@exemplo.com" value={email} onChange={handleChange} aria-label="E-mail" />
          {erro && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {erro}
            </p>
          )}
          {confirmacao && <p className="text-sm text-emerald-700 dark:text-emerald-400">{confirmacao}</p>}
          <Button type="submit">Reservar</Button>
        </form>
      </CardContent>
    </Card>
  );
}