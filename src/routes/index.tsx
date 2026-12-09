import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Deck } from "@/deck/Deck";

// The slide number lives in the URL so a refresh or a shared link keeps the place.
const searchSchema = z.object({
  slide: z.number().int().default(1).catch(1),
});

const title = "BIBLIOTECH — Gerenciamento de Exemplares";
const description =
  "Apresentação interativa de Sofia e Thayla (Senac — Tecnologia da Informação) que explica, linha por linha, um código Python orientado a objetos para empréstimo de livros.";

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <Deck
      slide={slide}
      onNavigate={(n) => void navigate({ to: ".", search: { slide: n }, resetScroll: false })}
    />
  );
}
