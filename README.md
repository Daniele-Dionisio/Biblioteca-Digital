# Biblioteca Vibe

Catálogo de biblioteca feito com **Vite + React 18 + Tailwind CSS v4 **: filtro por gênero, empréstimos com contador, reserva por e-mail com validação, consulta de disponibilidade assíncrona, painel de atividade (Observer) e tema claro/escuro.

## Como rodar

```bash
npm install
npm run dev     
npm run build    
```

## Decisões técnicas

- **Estado elevado no `App`**: `generoAtivo`, `emprestimos` (apenas ids) e `tema`. O total do Header (`Empréstimos (n)`) e a lista do painel são **derivados** de `emprestimos`, sem estado duplicado.
- **Imutabilidade**: `[...anteriores, id]` e `filter`, sempre com atualização funcional.
- **Dark mode**: `@custom-variant dark (&:is(.dark *))` no `index.css` (estratégia por classe no Tailwind v4). A classe `dark` fica no `<div>` raiz do `App`.
- **Componentes de UI próprios**: `Button`, `Input` e `Card` em `src/components/ui/`, feitos só com Tailwind.
- **Catálogo** em `src/data/books.js` (14 livros, 4 gêneros), separado da interface.

## Ordem no console

Ordem: **`sincrono` → `microtask` → `macrotask`**.

- `console.log('sincrono')` executa direto na *call stack*, antes de qualquer fila.
- O `Promise.then` entra na fila de *microtasks*. Quando a call stack esvazia, o event loop esvazia **toda** a fila de microtasks.
- O `setTimeout` (mesmo com 0 ms) entra na fila de *macrotasks* (callback queue), só executada depois das microtasks.

A função `demonstrarEventLoop` (`src/lib/availability.js`) roda ao clicar em "Consultar disponibilidade". 

## Observer

```mermaid
flowchart LR
  A[App: emprestar / devolver / filtro] -->|emit| B((eventBus))
  C[BookCard: consulta] -->|emit| B
  D[ReservationForm: reserva] -->|emit| B
  B -->|listener| E[ActivityPanel]
  E -->|useEffect cleanup: unsubscribe| B
```

`ActivityPanel` chama `subscribe` dentro de um `useEffect` com `[]` e retorna o `unsubscribe` como cleanup. Mostra só as 5 últimas ações e começa vazio.

## Capturas de tela

![Desktop](docs/Desktop.png)
![Tablet](docs/Tablet.png)
![Celular](docs/Celular.png)
![Tema escuro](docs/DesktopDark.png)
