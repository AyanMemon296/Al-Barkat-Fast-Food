import { createFileRoute } from "@tanstack/react-router";
import { AlBarkatApp } from "@/components/albarkat/AlBarkatApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Al-Barkat Fast Food | Order via WhatsApp · Surat" },
      {
        name: "description",
        content:
          "Halal burgers, pizzas, grill sandwiches and rolls in Shahpore, Surat. Browse the menu and place your order in seconds via WhatsApp.",
      },
      { property: "og:title", content: "Al-Barkat Fast Food | Surat" },
      {
        property: "og:description",
        content: "Halal burgers, pizzas, grill sandwiches & rolls. Order via WhatsApp.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <AlBarkatApp />;
}
