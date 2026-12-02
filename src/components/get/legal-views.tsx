"use client";

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bike,
  Cookie,
  Database,
  Gamepad2,
  Heart,
  Info,
  ListChecks,
  Lock,
  MapPin,
  ScrollText,
  Server,
  ShieldQuestion,
  Trash2,
  Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, staggerContainer } from "@/components/get/motion-presets";
import { useGetStore } from "@/lib/store";

function LegalShell({
  title,
  subtitle,
  icon: Icon,
  lastUpdated,
  children,
}: {
  title: string;
  subtitle: string;
  icon: typeof Info;
  lastUpdated: string;
  children: React.ReactNode;
}) {
  const go = useGetStore((s) => s.go);
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6">
      <Button variant="ghost" size="sm" className="-ml-2 mb-2" onClick={() => go("home")}>
        <ArrowLeft className="mr-1.5 h-4 w-4" aria-hidden="true" />
        Back to home
      </Button>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        className="space-y-6 rounded-2xl border bg-card p-6 shadow-sm md:p-8"
      >
        <motion.header variants={fadeUp} className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold">{title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
            <p className="mt-1 text-xs text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>
        </motion.header>
        {children}
      </motion.div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.section variants={fadeUp}>
      <h2 className="mb-2 text-lg font-bold">{title}</h2>
      <div className="space-y-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </motion.section>
  );
}

export function AboutView() {
  return (
    <LegalShell
      title="About get"
      subtitle="A food delivery simulator inspired by GrabFood — all of the fun, none of the bill."
      icon={Info}
      lastUpdated="December 2026"
    >
      <Section title="What is get?">
        <p>
          get is a free web-based <strong className="text-foreground">food delivery simulator</strong>. It
          looks and feels like a real delivery app: you browse restaurants, build a cart, pick a payment
          method, place an order, and watch a rider move across a live map — but everything is a
          simulation. No food is cooked, no rider is dispatched, and no money ever changes hands.
        </p>
        <p>
          It was built for people who love the <em>experience</em> of ordering — browsing menus, hunting
          vouchers, tracking that little motorcycle icon — without spending real money, and for developers
          and students who want to see how a delivery app like GrabFood works from the inside.
        </p>
      </Section>

      <Section title="What's inside the simulator">
        <ul className="space-y-1.5">
          {[
            "22 restaurants with 190+ demo menu items, including simulated listings for the big fast-food brands in the Philippines (Jollibee, McDonald's, KFC, Burger King, Wendy's, Chowking, Mang Inasal, Greenwich, Pizza Hut, Popeyes, Shakey's, Starbucks) plus neighborhood originals.",
            "A real interactive OpenStreetMap where you can search, pin and save your own addresses.",
            "Simulated payments: cash on delivery, GCash and card — all pretend, nothing is charged.",
            "A live tracking experience: order placed, food preparation, rider on the way, delivered — the full journey compressed into about 2.5 minutes.",
            "Vouchers (20% off up to ₱100), order history, rider rating, and a responsive layout for phones and desktops.",
          ].map((line) => (
            <li key={line} className="flex items-start gap-2">
              <ListChecks className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How the demo delivery works">
        <p>
          Each order runs on a demo clock of roughly <strong className="text-foreground">2.5 minutes</strong>:
          your order is confirmed instantly, the restaurant &ldquo;cooks&rdquo; for about a minute, then your
          simulated rider drives from the restaurant to the pin you saved on the map. When the order is
          delivered you can rate the rider. Refreshing the page does not stop the clock — orders live in
          your browser&apos;s local storage.
        </p>
      </Section>

      <Section title="Brands, menus and prices">
        <p>
          Brand names appear purely to make the simulation realistic. get is{" "}
          <strong className="text-foreground">not affiliated with, endorsed by, or connected to</strong>{" "}
          Grab, GrabFood, Jollibee, McDonald&apos;s, KFC, Burger King, Wendy&apos;s, Chowking, Mang Inasal,
          Greenwich, Pizza Hut, Popeyes, Shakey&apos;s, Starbucks or any other brand shown here. All
          trademarks belong to their respective owners. Menu items and prices are illustrative demo data
          and may not match real stores.
        </p>
      </Section>

      <Section title="The tech under the hood">
        <p>
          get is a single-page Next.js application with TypeScript, Tailwind CSS and shadcn/ui components,
          animated with Framer Motion. State lives in a Zustand store persisted to your browser&apos;s
          local storage, maps are rendered with Leaflet using OpenStreetMap tiles, and address search uses
          the free OpenStreetMap Nominatim service. There is no real backend account system — the demo
          order API simply stamps and echoes orders.
        </p>
      </Section>

      <Section title="Why a simulator?">
        <p className="flex items-start gap-2">
          <Gamepad2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Because &ldquo;food delivery window shopping&rdquo; is a real craving — sometimes you just want
            to fill a cart at 1 AM without regret at 1:05 AM. Enjoy responsibly.
          </span>
        </p>
      </Section>
    </LegalShell>
  );
}

export function TermsView() {
  return (
    <LegalShell
      title="Terms & Conditions"
      subtitle="The rules for using the get food delivery simulator."
      icon={ScrollText}
      lastUpdated="December 2026"
    >
      <Section title="1. Acceptance of these terms">
        <p>
          By opening or using the get web application (the &ldquo;App&rdquo;), you agree to these Terms &
          Conditions (&ldquo;Terms&rdquo;). If you do not agree, please stop using the App. These Terms
          apply to every visitor, including you, your classmates testing your links, and your titas
          forwarding the demo around the family group chat.
        </p>
      </Section>

      <Section title="2. This is a simulator — no real transactions">
        <p>
          The App is a <strong className="text-foreground">demonstration and entertainment product</strong>.
          Nothing sold, ordered, tracked, charged or delivered through the App is real. Specifically:
        </p>
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2">
            <Bike className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Orders are simulated; no restaurant receives your order and no rider will visit your address.</span>
          </li>
          <li className="flex items-start gap-2">
            <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>No food is prepared or delivered. Menu items are illustrative demo data.</span>
          </li>
          <li className="flex items-start gap-2">
            <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              Payment flows (cash on delivery, GCash, card) are mock interfaces only. The App never asks
              for real card numbers, real GCash credentials, or any real financial account information.
            </span>
          </li>
        </ul>
        <p>
          You must not attempt to use the App as if it were a real delivery service, and you must not
          rely on it for any real transaction, delivery, or legal purpose.
        </p>
      </Section>

      <Section title="3. Eligibility">
        <p>
          The App is a public demo available to anyone. If you use it on behalf of a school project, a
          portfolio, or a team evaluation, you are responsible for making sure your audience knows it is a
          simulator and not a real store.
        </p>
      </Section>

      <Section title="4. Your account and data">
        <p className="flex items-start gap-2">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            The App has no registration. Your cart, saved addresses and order history are stored locally
            in your browser (local storage) and are never uploaded to the App&apos;s servers as user
            profiles. See the Privacy Policy for details.
          </span>
        </p>
      </Section>

      <Section title="5. Acceptable use">
        <p>You agree not to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Present the App as a real food delivery or payment service to third parties;</li>
          <li>Enter real financial credentials anywhere in the App (you will never be asked to, anyway);</li>
          <li>Use the App to harass, deceive or defraud anyone;</li>
          <li>Attempt to break, overload, or reverse-engineer hosting infrastructure beyond normal demo usage;</li>
          <li>Copy brand assets from the listed trademarks and republish them as your own product.</li>
        </ul>
      </Section>

      <Section title="6. Intellectual property and trademarks">
        <p>
          The App&apos;s own interface, code and copy are a demo project. Brand names, menus, logos and
          product names shown inside the App (including Jollibee, McDonald&apos;s, KFC, Burger King,
          Wendy&apos;s, Chowking, Mang Inasal, Greenwich, Pizza Hut, Popeyes, Shakey&apos;s, Starbucks,
          GCash and Grab/GrabFood as inspiration) are the trademarks of their respective owners. They are
          referenced for nominative, illustrative and simulation purposes only, and the App is{" "}
          <strong className="text-foreground">not affiliated with or endorsed by any of them</strong>.
          Rights holders who wish to have a reference removed may contact the demo operator (see section 10).
        </p>
      </Section>

      <Section title="7. Third-party services">
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Map imagery and address search are provided by OpenStreetMap and its Nominatim geocoder under
            the Open Database License. Their usage is subject to OpenStreetMap&apos;s own terms. The App
            depends on them being available but does not control them.
          </span>
        </p>
      </Section>

      <Section title="8. Disclaimers">
        <p>
          The App is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any
          kind, express or implied, including fitness for a particular purpose, accuracy of menu or price
          data, or uninterrupted availability. We may change, suspend or discontinue any part of the App
          at any time without notice.
        </p>
      </Section>

      <Section title="9. Limitation of liability">
        <p>
          To the maximum extent permitted by law, the App&apos;s operators shall not be liable for any
          indirect, incidental, special, consequential or punitive damages — including hunger, wasted
          time, simulated empty wallets, or missed real meals — arising from your use of the App. Because
          the App handles no real transactions, real-world monetary damages from using it are not
          expected; if you somehow incur real charges believing this demo is real, stop, take a deep
          breath, and check the URL you were on.
        </p>
      </Section>

      <Section title="10. Contact & changes">
        <p className="flex items-start gap-2">
          <ShieldQuestion className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            We may update these Terms from time to time; the &ldquo;Last updated&rdquo; date above will
            change. Continued use of the App after an update means you accept the revised Terms. Questions
            about this demo can be raised in the project&apos;s GitHub repository.
          </span>
        </p>
      </Section>
    </LegalShell>
  );
}

export function PrivacyView() {
  return (
    <LegalShell
      title="Privacy Policy"
      subtitle="What the get simulator stores, what it never collects, and how to erase everything."
      icon={Lock}
      lastUpdated="December 2026"
    >
      <Section title="1. Short version">
        <p>
          The App has no accounts and no server-side user profiles. Your addresses, cart and orders live
          in your browser&apos;s local storage on your device. Map tiles and address search requests go to
          OpenStreetMap services. Nothing else is collected, sold, or shared — because there is nothing to
          collect, sell, or share.
        </p>
      </Section>

      <Section title="2. What is stored on your device (local storage)">
        <p className="flex items-start gap-2">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Under the storage key <code className="rounded bg-muted px-1 py-0.5 text-xs">get-store</code>,
            the App saves: your cart contents, saved delivery addresses (label, address text, and optional
            map coordinates you pinned), selected payment method preference, voucher toggle, order history
            (restaurant, items, simulated totals, simulated rider name), and whether you have dismissed the
            simulator notice. A separate flag remembers you dismissed the top banner.
          </span>
        </p>
        <p>
          This data never leaves your browser except as described in section 4. It is not a substitute for
          real account data and is never used to contact you.
        </p>
      </Section>

      <Section title="3. What we do NOT collect">
        <ul className="space-y-1.5">
          <li className="flex items-start gap-2">
            <ShieldQuestion className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>No names, emails, phone numbers, or account credentials — there is no sign-up.</span>
          </li>
          <li className="flex items-start gap-2">
            <Wifi className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              No payment credentials. The GCash and card flows are mockups and never ask for real numbers,
              PINs, OTPs or passwords.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Server className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>No analytics, advertising or tracking cookies of any kind.</span>
          </li>
        </ul>
      </Section>

      <Section title="4. Third-party requests (OpenStreetMap)">
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            When you open a map or search an address, your browser contacts OpenStreetMap services
            directly: tile servers (to draw the map imagery) and the Nominatim geocoder (to look up or
            reverse-look-up addresses). Those services receive your request data, such as the coordinates
            you pinned or the search text you typed, under their own privacy policies. This demo keeps
            request volume minimal and does not add any personal identifiers to those requests.
          </span>
        </p>
      </Section>

      <Section title="5. Demo order API">
        <p>
          When you place an order, the browser sends the order details (restaurant, items, simulated
          totals, chosen payment label, and address text/coordinates) to the App&apos;s own demo API, which
          holds orders in a short-lived, in-memory list used only to echo the order back to the tracking
          screen. This memory resets when the server restarts and is not persisted to any database.
        </p>
      </Section>

      <Section title="6. How to delete your data">
        <p className="flex items-start gap-2">
          <Trash2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Clear the App&apos;s data in two ways: (a) use your browser&apos;s &ldquo;Clear site data /
            storage&rdquo; controls for this site, or (b) clear local storage manually via developer
            tools. Deleting local storage removes all addresses, orders, and preferences permanently —
            there is no server copy to recover.
          </span>
        </p>
      </Section>

      <Section title="7. Children">
        <p>
          The App is a general-audience demo and knowingly collects no personal information from anyone,
          including children under 13. Since no data is collected, no child-specific data practices apply.
        </p>
      </Section>

      <Section title="8. Changes to this policy">
        <p className="flex items-start gap-2">
          <Heart className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            If the demo ever adds features that change what is stored, this policy will be updated and the
            &ldquo;Last updated&rdquo; date above will reflect it. Thanks for playing fair and ordering
            responsibly-simulated food.
          </span>
        </p>
      </Section>
    </LegalShell>
  );
}
