"use client";

import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import DestinationsCard from "@/components/DestinationsCard";
import DestinationFilters from "@/components/DestinationsFilters";
import BenefitsCard from "@/components/BenefitsCard";
import TestimonialCard from "@/components/TestimonialCard";
import TipsCard from "@/components/TipsCard";

const destinations = [
  {
    name: "Charyn Canyon",
    country: "Kazakhstan",
    price: 670,
    emoji: "🇰🇿",
    description: "Red rock canyon with dramatic landscapes.",
    activity: "Hiking",
    route: ["Almaty", "Charyn Canyon", "Valley of Castles", "Kolsai Lakes"],
  },
  {
    name: "Mount Fuji",
    country: "Japan",
    price: 1000,
    emoji: "🇯🇵",
    description: "Iconic sacred volcano with stunning views.",
    activity: "Hiking",
    route: ["Tokyo", "Kawaguchiko", "Fuji 5th Station", "Summit"],
  },
  {
    name: "Colosseum",
    country: "Italy",
    price: 850,
    emoji: "🇮🇹",
    description: "Ancient amphitheater and symbol of Rome.",
    activity: "Sightseeing",
    route: ["Rome", "Colosseum", "Roman Forum", "Palatine Hill"],
  },
  {
    name: "Stonehenge",
    country: "Great Britain",
    price: 900,
    emoji: "🇬🇧",
    description: "Mysterious prehistoric stone circle.",
    activity: "Sightseeing",
    route: ["London", "Salisbury", "Stonehenge", "Old Sarum"],
  },
  {
    name: "Lake Baikal",
    country: "Russia",
    price: 800,
    emoji: "🇷🇺",
    description: "Deepest and clearest lake on Earth.",
    activity: "Winter sports",
    route: ["Irkutsk", "Listvyanka", "Olkhon Island", "Baikal Ice Road"],
  },
  {
    name: "Carpathian Mountains",
    country: "Ukraine",
    price: 800,
    emoji: "🇺🇦",
    description: "Green peaks, forests, and cozy villages.",
    activity: "Hiking",
    route: ["Lviv", "Yaremche", "Hoverla", "Synevir Lake"],
  },
  {
    name: "Pyramids of Giza",
    country: "Egypt",
    price: 750,
    emoji: "🇪🇬",
    description: "Legendary ancient tombs rising from the desert.",
    activity: "Sightseeing",
    route: ["Cairo", "Giza Plateau", "Great Sphinx", "Saqqara"],
  },
  {
    name: "Swiss Alps",
    country: "Switzerland",
    price: 1200,
    emoji: "🇨🇭",
    description: "Snowy peaks and charming mountain resorts.",
    activity: "Winter sports",
    route: ["Zurich", "Interlaken", "Jungfraujoch", "Zermatt"],
  },
];

const activities = Array.from(new Set(destinations.map((d) => d.activity)));

const benefits = [
  {
    title: "Protects the Environment",
    description: "Reduce pollution and carbon emissions while preserving natural landscapes.",
    emoji: "🌱",
  },
  {
    title: "Supports Local Communities",
    description: "Help local businesses and support people living in travel destinations.",
    emoji: "🏘️",
  },
  {
    title: "Preserves Wildlife",
    description: "Protect natural habitats and endangered animal species.",
    emoji: "🐘",
  },
  {
    title: "Saves Natural Resources",
    description: "Encourage responsible use of water, energy, and other resources.",
    emoji: "💧",
  },
  {
    title: "Authentic Experiences",
    description: "Discover local cultures, traditions, and hidden places.",
    emoji: "🌍",
  },
  {
    title: "Protects Future Generations",
    description: "Keep our planet beautiful for generations to come.",
    emoji: "🌳",
  },
];

const testimonials = [
  {
    quote: "EcoRoute helped me discover amazing destinations while making more environmentally friendly travel choices.",
    author: "Emily Johnson",
    role: "Travel Blogger",
  },
  {
    quote: "I love how easy it is to find sustainable travel options. Planning eco-friendly trips has never been simpler!",
    author: "Daniel Wilson",
    role: "Nature Enthusiast",
  },
  {
    quote: "Thanks to EcoRoute, I discovered beautiful places, supported local communities, and reduced my travel impact.",
    author: "Sofia Martinez",
    role: "Adventure Traveler",
  },
];

const faqItems = [
  {
    question: "How can I book a trip?",
    answer: "Choose your destination, select your travel dates, and complete the booking form on our website.",
  },
  {
    question: "What destinations can I visit?",
    answer: "We offer a variety of destinations, including beautiful beaches, famous cities, mountains, and historical places.",
  },
  {
    question: "Can I cancel or change my booking?",
    answer: "Yes! You can change or cancel your booking. Cancellation fees may apply depending on the booking conditions.",
  },
  {
    question: "Do I need travel insurance?",
    answer: "Travel insurance is not mandatory, but we highly recommend it to protect you from unexpected situations during your trip.",
  },
];

const tips = [
  {
    title: "Be careful!",
    description: "Do not leave belongings unattended.",
    emoji: "👝",
  },
  {
    title: "Inform your family",
    description: "Let your family know where you are going.",
    emoji: "👨‍👩‍👧",
  },
  {
    title: "Get ready",
    description: "Find out emergency numbers.",
    emoji: "📞",
  },
];

const durations = [
  { value: "3-days", label: "3 days" },
  { value: "5-days", label: "5 days" },
  { value: "7-days", label: "1 week" },
  { value: "10-days", label: "10 days" },
  { value: "14-days", label: "2 weeks" },
  { value: "21-days", label: "3 weeks" },
  { value: "30-days", label: "1 month" },
];

export default function HomePage() {
  const [selectedActivity, setSelectedActivity] = useState("all");

  const [selectedDestination, setSelectedDestination] = useState<
  (typeof destinations)[number] | null >(null);

  const filteredDestinations =
    selectedActivity === "all"
      ? destinations
      : destinations.filter(
          (destination) => destination.activity === selectedActivity
        );

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-lg font-bold text-green-600">
            EcoRoute
          </a>
          <nav aria-label="Main navigation" className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#destinations" className="hover:text-slate-900">
              Destinations
            </a>
            <a href="#benefits" className="hover:text-slate-900">
              Benefits
            </a>
            <a href="#tips" className="hover:text-slate-900">
              Tips
            </a>
            <a href="#testimonials" className="hover:text-slate-900">
              Testimonials
            </a>
            <a href="#faq" className="hover:text-slate-900">
              FAQ
            </a>
            <a href="#request" className="hover:text-slate-900">
              Request
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="bg-gradient-to-b from-green-50 to-white px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-green-600">
              Sustainable Travel & Eco Tourism
            </p>
            <h1 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
              Explore the world while protecting our planet
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              EcoRoute helps you discover beautiful destinations, plan
              eco-friendly trips, and make responsible travel choices.
              Travel smarter, reduce your environmental impact, and
              experience the beauty of nature.
            </p>
          </div>
        </section>

        <section id="destinations" className="px-6 py-20">
          <SectionTitle
            eyebrow="Destinations"
            title="Travel around the entire globe"
            description="Countries you can travel to."
          />

          <div className="mt-8">
            <DestinationFilters activities={activities} selectedActivity={selectedActivity} onSelectActivity={setSelectedActivity} />
          </div>

          <div className="mx-auto mt-12 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredDestinations.map((destination) => (
              <DestinationsCard
                key={destination.name}
                emoji={destination.emoji}
                name={destination.name}
                description={destination.description}
                price={destination.price}
                country={destination.country}
                activity={destination.activity}
                onSelect={() => setSelectedDestination(destination)}
              />
            ))}
          </div>

          {selectedDestination && (
            <div
              className="mx-auto mt-12 max-w-2xl rounded-2xl border border-green-200 bg-green-50 p-6"
              aria-label="Route details"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {selectedDestination.emoji} Route: {selectedDestination.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {selectedDestination.country} · {selectedDestination.activity}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDestination(null)}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                  Close ✕
                </button>
              </div>

              <ol className="mt-6 space-y-3">
                {selectedDestination.route.map((stop, index) => (
                  <li key={stop} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-700 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="text-slate-900">{stop}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        <section id="benefits" className="bg-slate-50 px-6 py-20">
          <SectionTitle
            eyebrow="Why travel sustainably?"
            title="Travel better, protect our planet"
            description="Discover the benefits of eco-friendly travel and make a positive impact on the environment, local communities, and future generations."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
            {benefits.map((benefit) => (
              <BenefitsCard
                  key = {benefit.title}
                  title = {benefit.title}
                  description = {benefit.description}
                  emoji = {benefit.emoji}
              />
            ))}
          </div>
        </section>

        <section id="tips" className="px-6 py-20">
          <SectionTitle
            eyebrow="Travel Tips"
            title="Travel safely and responsibly"
            description="Follow these simple tips to make your journey safer and more enjoyable."
          />

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {tips.map((tip) => (
              <TipsCard
                key={tip.title}
                title={tip.title}
                description={tip.description}
                emoji={tip.emoji}
              />
            ))}
          </div>
        </section>

        <section id="testimonials" className="bg-slate-50 px-6 py-20">
          <SectionTitle
            eyebrow="Testimonials"
            title="What experts say about EcoRoute"
          />
          <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.author}
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
              />
            ))}
          </div>
        </section>

        <section id="faq" className="px-6 py-20">
          <SectionTitle eyebrow="Questions and Answers" title="Frequently Asked Questions" />
          <div className="mx-auto mt-12 max-w-2xl space-y-4">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-slate-200 bg-white p-4"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-slate-900">
                  {item.question}
                  <span className="ml-4 text-green-600 transition-transform group-open:rotate-180" aria-hidden="true">
                    ⌄
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        
        <section id="request" className="bg-green-50 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <SectionTitle
              eyebrow="Plan your journey"
              title="Request a Trip"
            />

            <form className="mx-auto mt-12 flex max-w-2xl flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="example@email.com"
                  required
                  className="rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-semibold text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+1 234 567 890"
                  required
                  className="rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="destination" className="text-sm font-semibold text-slate-700">
                  Destination
                </label>
                <select
                  id="destination"
                  name="destination"
                  defaultValue=""
                  className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                >
                  <option value="" disabled>Select a destination</option>
                    {destinations.map((destination) => (
                      <option key={destination.name} value={destination.name}>
                        {destination.name} ({destination.country})
                  </option>
                    ))}
                    <option value="other">Other</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="duration" className="text-sm font-semibold text-slate-700">
                  Trip Duration
                </label>
                <select
                  id="duration"
                  name="duration"
                  defaultValue=""
                  required
                  className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                >
                  <option value="" disabled>Select trip duration</option>
                  {durations.map((duration) => (
                    <option key={duration.value} value={duration.value}>
                      {duration.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="comment" className="text-sm font-semibold text-slate-700">
                  Additional Information
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  rows={4}
                  placeholder="Tell us more about your trip..."
                  className="resize-y rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <button
                type="submit"
                className="rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                Send Request
              </button>

            </form>
          </div>
        </section>

      </main>

      <footer className="border-t border-slate-200 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>&copy; 2026 EcoRoute. Learning project.</p>
          <nav aria-label="Footer links" className="flex gap-6">
            <a href="#destinations" className="hover:text-slate-900">
              Destinations
            </a>
            <a href="#request" className="hover:text-slate-900">
              Request
            </a>
            <a href="#faq" className="hover:text-slate-900">
              FAQ
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}