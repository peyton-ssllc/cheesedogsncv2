import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { menuSections } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Cheesedogs NC menu with Classic Dogs, Ry Guy Dogs, The Cheesedog, Buffalo Dogs, German Heatwave Dogs, Cheeto Dogs, combos, and toppings.",
  alternates: { canonical: "/menu" }
};

const menuSchema = {
  "@context": "https://schema.org",
  "@type": "Menu",
  name: "Cheesedogs NC Menu",
  hasMenuSection: menuSections.map((section) => ({
    "@type": "MenuSection",
    name: section.title,
    hasMenuItem: section.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      description: item.description
    }))
  }))
};

export default function MenuPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }} />
      <PageHero
        eyebrow="Cart menu"
        title="Classic dogs, gourmet dogs, combos, and all the toppings."
        text="A clear hot dog cart menu with regular dogs, specialty dogs, chips, drinks, and crowd-friendly combos."
        image="/images/cheesedogs-menu-real.jpg"
        imageAlt="Cheesedogs hot dog being built with unique toppings at the cart"
        primaryHref="/catering"
        primaryLabel="Book Menu for an Event"
      />
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Official menu"
            title="Pick your dog, make it a combo, load it your way."
            text="Menu items and prices are based on the current Cheesedogs menu board. Toppings are easy to scan, and the catering team can help package the menu for larger events."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {menuSections.map((section) => (
              <article key={section.title} className="shine-card rounded-[2rem] border-2 border-grill bg-white p-6 shadow-crisp transition hover:-translate-y-1">
                <h2 className="text-2xl font-black uppercase">{section.title}</h2>
                <div className="mt-5 grid gap-4">
                  {section.items.map((item) => (
                    <div key={item.name} className="border-t-2 border-grill/10 pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-lg font-black">{item.name}</h3>
                        <span className="rounded-full bg-dogred px-3 py-1 text-sm font-black text-white">{item.price}</span>
                      </div>
                      <p className="mt-2 text-grill/70">{item.description}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-dogred px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-2 border-grill shadow-crisp">
            <Image src="/images/cheesedogs-menu-board-real.jpg" alt="Cheesedogs menu board at an outdoor cart event" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeader
              eyebrow="Events"
              title="Need a menu for a crowd?"
              text="Cheesedogs NC can shape packages around guest count, service window, toppings, chips, drinks, and event type."
            />
          </div>
        </div>
      </section>
    </main>
  );
}
