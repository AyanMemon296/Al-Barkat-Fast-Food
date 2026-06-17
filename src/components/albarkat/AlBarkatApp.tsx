import { useEffect, useMemo, useRef, useState } from "react";
import { Toaster, toast } from "sonner";
import {
  Phone,
  MapPin,
  Search,
  ShoppingBag,
  Plus,
  Minus,
  X,
  Clock,
  Leaf,
  Drumstick,
  CheckCircle2,
  Home,
  ArrowRight,
  ChevronDown,
  ArrowUp,
} from "lucide-react";
import {
  MENU,
  ALL_ITEMS,
  ADDRESS,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  PHONE_WA,
  MIN_DELIVERY_AMOUNT,
  DELIVERY_RADIUS_NOTE,
  type MenuItem,
  type MenuSection,
} from "@/lib/menu";

import heroPizza from "../../../assets/01_chicken_cheese_pizza.webp";
import heroBurger from "../../../assets/02_chicken_burger.webp";
import heroFries from "../../../assets/06_french_fries.webp";
import heroSandwich from "../../../assets/03_chicken_grill_sandwich.webp";
import heroRoll from "../../../assets/04_chicken_arabian_roll.webp";
import heroNuggets from "../../../assets/05_chicken_nuggets.webp";
import { useOpenStatus } from "@/lib/use-open-status";
import { useCart, type CartLine } from "@/lib/use-cart";

/* ---------------- Shared bits ---------------- */

function CategoryDot({ category }: { category: "Veg" | "Chicken" }) {
  const isVeg = category === "Veg";
  return (
    <span
      className={[
        "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-2",
        isVeg ? "border-veg" : "border-chicken",
      ].join(" ")}
      aria-label={isVeg ? "Veg" : "Chicken"}
    >
      <span className={["h-1.5 w-1.5 rounded-full", isVeg ? "bg-veg" : "bg-chicken"].join(" ")} />
    </span>
  );
}

function CategoryBadge({ category }: { category: "Veg" | "Chicken" }) {
  if (category === "Veg") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-veg/40 bg-veg/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-veg">
        <Leaf className="h-3 w-3" /> Halal Veg
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-chicken/40 bg-chicken/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-chicken">
      <Drumstick className="h-3 w-3" /> Halal Chicken
    </span>
  );
}

function StatusPill({ compact = false }: { compact?: boolean }) {
  const status = useOpenStatus();
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
        status.isOpen
          ? "border-veg/40 bg-veg/10 text-veg"
          : "border-chicken/40 bg-chicken/10 text-chicken",
      ].join(" ")}
      title={status.sub}
    >
      <span
        className={[
          "h-2 w-2 rounded-full",
          status.isOpen ? "bg-veg animate-pulse" : "bg-chicken",
        ].join(" ")}
      />
      {status.label}
      {!compact && (
        <span className="hidden sm:inline text-foreground/60 font-medium">· {status.sub}</span>
      )}
    </span>
  );
}

/* ---------------- Menu card ---------------- */

function ItemImage({ item }: { item: MenuItem }) {
  const [failed, setFailed] = useState(false);
  const initials = item.name
    .replace(/[^A-Za-z\u0A80-\u0AFF\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center border border-white/5 bg-gradient-to-br from-surface-2 to-background">
        <span className="text-2xl font-black tracking-wider text-gold/70 sm:text-3xl">
          {initials || "AB"}
        </span>
      </div>
    );
  }
  return (
    <img
      src={item.image}
      alt={item.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
    />
  );
}

function MenuCard({
  item,
  onAdd,
}: {
  item: MenuItem;
  onAdd: (variant?: string, price?: number) => void;
}) {
  const variantKeys = item.variants ? Object.keys(item.variants) : null;
  const [variant, setVariant] = useState<string | null>(variantKeys ? variantKeys[0] : null);
  const price = variant && item.variants ? item.variants[variant] : item.price!;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-surface transition-all duration-300 hover:border-gold/40 hover:shadow-[0_8px_30px_-12px_rgba(234,179,8,0.35)]">
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
        <ItemImage item={item} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
        <div className="absolute left-2 top-2 sm:left-3 sm:top-3">
          <CategoryBadge category={item.category} />
        </div>
        <div className="absolute right-2 top-2 rounded-full bg-background/85 px-2.5 py-0.5 text-sm font-extrabold text-gold backdrop-blur-sm tabular-nums shadow-lg sm:right-3 sm:top-3 sm:px-3 sm:py-1 sm:text-base">
          ₹{price}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2.5 p-3 sm:gap-3 sm:p-4">
        <div className="flex items-start gap-1.5 sm:gap-2">
          <CategoryDot category={item.category} />
          <h3 className="text-[13px] font-bold leading-tight text-foreground line-clamp-2 sm:text-[15px]">
            {item.name}
          </h3>
        </div>

        {variantKeys && (
          <div className="inline-flex w-full rounded-full border border-white/10 bg-background p-0.5">
            {variantKeys.map((k) => {
              const active = k === variant;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setVariant(k)}
                  className={[
                    "flex-1 rounded-full px-1.5 py-1 text-[11px] font-semibold transition-all sm:px-3 sm:text-xs",
                    active
                      ? "bg-gold text-gold-foreground shadow"
                      : "text-foreground/70 hover:text-foreground",
                  ].join(" ")}
                >
                  {k} · ₹{item.variants![k]}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => onAdd(variant ?? undefined, price)}
          className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold px-3 py-2 text-xs font-bold text-gold-foreground transition-all hover:brightness-110 active:scale-[0.98] sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Add
        </button>
      </div>
    </div>
  );
}

/* ---------------- Section ---------------- */

function CategorySection({
  section,
  onAdd,
}: {
  section: MenuSection;
  onAdd: (item: MenuItem, variant?: string, price?: number) => void;
}) {
  const hasVeg = section.items.some((i) => i.category === "Veg");
  const hasChicken = section.items.some((i) => i.category === "Chicken");
  const isMixed = hasVeg && hasChicken;

  const vegItems = section.items.filter((i) => i.category === "Veg");
  const chickenItems = section.items.filter((i) => i.category === "Chicken");

  return (
    <section id={section.key} className="scroll-mt-28 space-y-6">
      <div className="flex items-end justify-between gap-4 border-b border-white/5 pb-3">
        <h2 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
          {section.title}
        </h2>
        <span className="text-xs uppercase tracking-[0.2em] text-foreground/40 font-semibold">
          {section.items.length} items
        </span>
      </div>

      {isMixed ? (
        <div className="space-y-8">
          {vegItems.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-veg" />
                <h3 className="text-lg font-extrabold text-foreground/90">
                  Veg {section.title.replace(/[\uD800-\uDFFF]./g, "").trim()}
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {vegItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAdd={(variant, price) => onAdd(item, variant, price)}
                  />
                ))}
              </div>
            </div>
          )}

          {chickenItems.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-chicken" />
                <h3 className="text-lg font-extrabold text-foreground/90">
                  Chicken {section.title.replace(/[\uD800-\uDFFF]./g, "").trim()}
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                {chickenItems.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAdd={(variant, price) => onAdd(item, variant, price)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {section.items.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              onAdd={(variant, price) => onAdd(item, variant, price)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

/* ---------------- Checkout / WhatsApp ---------------- */

type OrderType = "delivery" | "takeaway";
type FormState = {
  name: string;
  orderType: OrderType;
  address: string;
  landmark: string;
  pickupTime: string;
  pickupCustom: string;
  altContact: string;
  notes: string;
  coords?: { lat: number; lng: number };
};

const initialForm: FormState = {
  name: "",
  orderType: "delivery",
  address: "",
  landmark: "",
  pickupTime: "In 15 Minutes",
  pickupCustom: "",
  altContact: "",
  notes: "",
  coords: undefined,
};

function buildWhatsAppText(form: FormState, lines: CartLine[], total: number) {
  const isDelivery = form.orderType === "delivery";
  const pickupValue =
    form.pickupTime === "Custom Time" ? form.pickupCustom || "Custom" : form.pickupTime;

  const itemLines = lines
    .map((l) => {
      const variantPart = l.variant ? ` (${l.variant})` : "";
      const total = l.qty * l.unitPrice;
      return `- ${l.qty} x ${l.name}${variantPart} (${total}/-)`;
    })
    .join("\n");

  const locationPart = form.coords
    ? `Pin Location: https://www.google.com/maps?q=${form.coords.lat},${form.coords.lng}`
    : "Pin Location: Not Pinned";

  return [
    "[NEW ORDER RECEIVED]",
    "-------------------------",
    "*Customer Details:*",
    `Name: ${form.name}`,
    `Type: ${isDelivery ? "Home Delivery" : "Takeaway"}`,
    `Contact: ${form.altContact || "Not Provided"}`,
    `Address: ${isDelivery ? form.address : "N/A for Takeaway"}`,
    `Landmark: ${isDelivery ? form.landmark : "N/A for Takeaway"}`,
    ...(isDelivery ? [locationPart] : []),
    `Pickup Time: ${!isDelivery ? pickupValue : "N/A for Delivery"}`,
    "",
    "*Order Summary:*",
    itemLines,
    "",
    `*Special Notes:* ${form.notes || "None"}`,
    "-------------------------",
    `*Total Amount: ${total}/-*`,
    "-------------------------",
  ].join("\n");
}

function CheckoutForm({
  lines,
  total,
  onPlaced,
  onBack,
}: {
  lines: CartLine[];
  total: number;
  onPlaced: () => void;
  onBack: () => void;
}) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const [locating, setLocating] = useState(false);
  const [locationSuccess, setLocationSuccess] = useState(false);

  function set<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) {
      setErrors((e) => ({ ...e, [k]: undefined }));
    }
  }

  function handlePinLocation() {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        set("coords", {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocating(false);
        setLocationSuccess(true);
        toast.success("Live location pinned successfully!");
      },
      (error) => {
        console.error(error);
        setLocating(false);
        toast.error("Could not fetch location. Please allow location permissions in your browser.");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (form.orderType === "delivery") {
      if (total < MIN_DELIVERY_AMOUNT) {
        e.orderType = `Minimum order for Home Delivery is ₹${MIN_DELIVERY_AMOUNT}.`;
      }
      if (!form.address.trim()) e.address = "Delivery address is required.";
      if (!form.landmark.trim()) e.landmark = "Landmark is required.";
    } else {
      if (form.pickupTime === "Custom Time" && !form.pickupCustom.trim()) {
        e.pickupCustom = "Please specify a custom time.";
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const text = buildWhatsAppText(form, lines, total);
    const url = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onPlaced();
  }

  const status = useOpenStatus();
  const isDelivery = form.orderType === "delivery";
  const isBelowMinDelivery = isDelivery && total < MIN_DELIVERY_AMOUNT;

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {!status.isOpen && (
        <div className="rounded-xl border border-chicken/30 bg-chicken/10 px-4 py-3 text-xs text-chicken font-semibold leading-relaxed">
          ⚠️ We are currently Closed ({status.sub}). You can still pre-order, and we will prepare it
          when we open!
        </div>
      )}

      {isBelowMinDelivery && (
        <div className="rounded-xl border border-chicken/30 bg-chicken/10 px-4 py-3 text-xs text-chicken font-semibold leading-relaxed">
          ⚠️ <strong>Minimum Delivery Order is ₹{MIN_DELIVERY_AMOUNT}</strong>. Your current order
          is ₹{total}. Please add items worth ₹{MIN_DELIVERY_AMOUNT - total} more to request
          delivery, or switch to Takeaway / Pickup.
        </div>
      )}

      <Field label="Your Name" error={errors.name} required>
        <input
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="e.g. Ayan Memon"
          className={errors.name ? "input border-chicken/50 focus:border-chicken" : "input"}
        />
      </Field>

      <div>
        <Label>Order Type *</Label>
        <div className="mt-1 inline-flex w-full rounded-xl border border-white/10 bg-background p-1">
          {[
            { v: "delivery" as const, label: "Home Delivery" },
            { v: "takeaway" as const, label: "Takeaway / Pickup" },
          ].map((o) => {
            const active = form.orderType === o.v;
            return (
              <button
                key={o.v}
                type="button"
                onClick={() => set("orderType", o.v)}
                className={[
                  "flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition-all",
                  active ? "bg-gold text-gold-foreground" : "text-foreground/70",
                ].join(" ")}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </div>

      {isDelivery ? (
        <>
          <div className="rounded-xl border border-white/5 bg-surface-2/40 px-3.5 py-2.5 text-xs text-foreground/70 leading-normal">
            📍 <strong>Delivery Area Notice:</strong> {DELIVERY_RADIUS_NOTE}
          </div>
          <div>
            <button
              type="button"
              onClick={handlePinLocation}
              disabled={locating}
              className={[
                "w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all",
                locationSuccess
                  ? "border-veg/30 bg-veg/10 text-veg"
                  : "border-white/10 bg-surface hover:bg-surface-2 text-foreground/80",
              ].join(" ")}
            >
              <MapPin className={["h-3.5 w-3.5", locating ? "animate-pulse" : ""].join(" ")} />
              {locating
                ? "Locating you..."
                : locationSuccess
                  ? "✓ Location Pinned Successfully!"
                  : "Pin My Current Location (Optional)"}
            </button>
            {form.coords && (
              <p className="mt-1.5 text-[10px] text-foreground/50 text-center">
                Coordinates: {form.coords.lat.toFixed(6)}, {form.coords.lng.toFixed(6)} (Will be
                sent in WhatsApp message)
              </p>
            )}
          </div>
          <Field label="Delivery Address" error={errors.address} required>
            <textarea
              value={form.address}
              onChange={(e) => set("address", e.target.value)}
              rows={3}
              placeholder="Flat / building / street / area"
              className={
                errors.address
                  ? "input resize-none border-chicken/50 focus:border-chicken"
                  : "input resize-none"
              }
            />
          </Field>
          <Field label="Nearby Landmark" error={errors.landmark} required>
            <input
              value={form.landmark}
              onChange={(e) => set("landmark", e.target.value)}
              placeholder="e.g. Sir J.J. School"
              className={errors.landmark ? "input border-chicken/50 focus:border-chicken" : "input"}
            />
          </Field>
        </>
      ) : (
        <>
          <Field label="Pickup Time" required>
            <div className="relative">
              <select
                value={form.pickupTime}
                onChange={(e) => set("pickupTime", e.target.value)}
                className="input appearance-none pr-9"
              >
                {["In 15 Minutes", "In 30 Minutes", "In 45 Minutes", "Custom Time"].map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
            </div>
          </Field>
          {form.pickupTime === "Custom Time" && (
            <Field label="Custom Pickup Time" error={errors.pickupCustom} required>
              <input
                value={form.pickupCustom}
                onChange={(e) => set("pickupCustom", e.target.value)}
                placeholder="e.g. 9:30 PM"
                className={
                  errors.pickupCustom ? "input border-chicken/50 focus:border-chicken" : "input"
                }
              />
            </Field>
          )}
        </>
      )}

      <Field label="Alternative Contact Number (optional)">
        <input
          inputMode="tel"
          value={form.altContact}
          onChange={(e) => set("altContact", e.target.value)}
          placeholder="10-digit mobile"
          className="input"
        />
      </Field>

      <Field label="Special Instructions (optional)">
        <textarea
          value={form.notes}
          onChange={(e) => set("notes", e.target.value)}
          rows={2}
          placeholder="e.g. Keep Extra Green Chutney, Don't Keep Sauce"
          className="input resize-none"
        />
      </Field>

      <div className="mt-2 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/10 px-4 py-3">
        <span className="text-sm font-semibold text-foreground/80">Total</span>
        <span className="text-xl font-extrabold text-gold tabular-nums">₹{total}</span>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-white/10 bg-surface px-4 py-3 text-sm font-semibold text-foreground/80 hover:bg-surface-2"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={isBelowMinDelivery}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-bold text-gold-foreground transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:brightness-100"
        >
          Place Order via WhatsApp <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
      {children}
    </label>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>
        {label}
        {required ? " *" : ""}
      </Label>
      {children}
      {error && <span className="text-xs font-medium text-chicken">{error}</span>}
    </div>
  );
}

/* ---------------- Cart Drawer ---------------- */

function CartDrawer({
  open,
  onClose,
  cart,
}: {
  open: boolean;
  onClose: () => void;
  cart: ReturnType<typeof useCart>;
}) {
  const [stage, setStage] = useState<"cart" | "checkout" | "done">("cart");

  useEffect(() => {
    if (open) setStage(cart.lines.length === 0 ? "cart" : stage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={[
          "fixed inset-0 z-40 bg-black/70 backdrop-blur-sm transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      />
      {/* Drawer */}
      <aside
        className={[
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-white/10 bg-surface shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
        aria-hidden={!open}
      >
        <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-gold" />
            <h2 className="text-lg font-bold">
              {stage === "checkout" ? "Checkout" : stage === "done" ? "Order Sent" : "Your Cart"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-foreground/70 hover:bg-surface-2 hover:text-foreground"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {stage === "done" ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle2 className="h-16 w-16 text-veg" />
              <h3 className="mt-4 text-xl font-bold">Sent to WhatsApp!</h3>
              <p className="mt-2 max-w-xs text-sm text-foreground/70">
                Your order has been opened in WhatsApp. Please hit send in the chat to confirm.
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground"
              >
                Continue browsing
              </button>
            </div>
          ) : cart.lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-12 w-12 text-foreground/30" />
              <h3 className="mt-4 text-base font-semibold">Your cart is empty</h3>
              <p className="mt-1 text-sm text-foreground/60">
                Add some delicious items from the menu.
              </p>
            </div>
          ) : stage === "cart" ? (
            <ul className="flex flex-col gap-3">
              {cart.lines.map((l) => (
                <li
                  key={l.lineId}
                  className="flex items-start gap-3 rounded-xl border border-white/5 bg-surface-2 p-3"
                >
                  <CategoryDot category={l.category} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{l.name}</p>
                        {l.variant && <p className="text-xs text-foreground/60">{l.variant}</p>}
                      </div>
                      <button
                        onClick={() => cart.remove(l.lineId)}
                        className="rounded-full p-1 text-foreground/50 hover:bg-background hover:text-chicken"
                        aria-label="Remove"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-white/10 bg-background">
                        <button
                          onClick={() => cart.dec(l.lineId)}
                          className="grid h-7 w-7 place-items-center rounded-full hover:bg-surface-2"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold tabular-nums">
                          {l.qty}
                        </span>
                        <button
                          onClick={() => cart.inc(l.lineId)}
                          className="grid h-7 w-7 place-items-center rounded-full hover:bg-surface-2"
                          aria-label="Increase"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-gold tabular-nums">
                        ₹{l.qty * l.unitPrice}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <CheckoutForm
              lines={cart.lines}
              total={cart.subtotal}
              onBack={() => setStage("cart")}
              onPlaced={() => {
                cart.clear();
                setStage("done");
              }}
            />
          )}
        </div>

        {stage === "cart" && cart.lines.length > 0 && (
          <footer className="border-t border-white/10 bg-surface px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm text-foreground/70">Subtotal</span>
              <span className="text-xl font-extrabold text-gold tabular-nums">
                ₹{cart.subtotal}
              </span>
            </div>
            <button
              onClick={() => setStage("checkout")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-bold text-gold-foreground transition-all hover:brightness-110 active:scale-[0.99]"
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}

/* ---------------- Header / Nav ---------------- */

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold text-gold-foreground shadow-lg shadow-gold/20">
        <span className="text-lg font-black">AB</span>
      </div>
      <div className="min-w-0">
        <div className="truncate text-base font-black leading-tight tracking-tight">Al-Barkat</div>
        <div className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/60">
          Fast Food · Surat
        </div>
      </div>
    </div>
  );
}

/* ---------------- Main App ---------------- */

export function AlBarkatApp() {
  const cart = useCart();
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [foodFilter, setFoodFilter] = useState<"all" | "veg" | "chicken">("all");

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    let items = ALL_ITEMS.filter((i) => i.name.toLowerCase().includes(q));
    if (foodFilter === "veg") {
      items = items.filter((i) => i.category === "Veg");
    } else if (foodFilter === "chicken") {
      items = items.filter((i) => i.category === "Chicken");
    }
    return items;
  }, [query, foodFilter]);

  const filteredMenu = useMemo(() => {
    return MENU.map((s) => {
      let items = s.items;
      if (foodFilter === "veg") {
        items = items.filter((i) => i.category === "Veg");
      } else if (foodFilter === "chicken") {
        items = items.filter((i) => i.category === "Chicken");
      }
      return { ...s, items };
    }).filter((s) => s.items.length > 0);
  }, [foodFilter]);

  function handleAdd(item: MenuItem, variant?: string, price?: number) {
    cart.add({
      itemId: item.id,
      name: item.name,
      category: item.category,
      variant,
      unitPrice: price ?? item.price ?? 0,
    });
    const displayName = item.name + (variant ? ` (${variant})` : "");
    toast.success(`${displayName} added to cart!`, {
      action: {
        label: "View Cart",
        onClick: () => setCartOpen(true),
      },
    });
  }

  function focusSearch() {
    searchRef.current?.focus();
    searchRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ============ DESKTOP HEADER ============ */}
      <header className="sticky top-0 z-30 hidden border-b border-white/5 bg-background/85 backdrop-blur-xl md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3">
          <Logo />
          <div className="ml-auto flex items-center gap-3">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search menu… (try 'burger' or 'બર્ગર')"
                className="w-72 rounded-full border border-white/10 bg-surface py-2 pl-9 pr-8 text-sm placeholder:text-foreground/40 focus:border-gold/50 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-foreground/40 hover:bg-white/10 hover:text-foreground transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <StatusPill />
            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-gold-foreground transition-transform hover:scale-[1.02]"
            >
              <ShoppingBag className="h-4 w-4" /> Cart
              {cart.itemCount > 0 && (
                <span
                  key={cart.itemCount}
                  className="grid h-5 min-w-5 place-items-center rounded-full bg-background px-1 text-[11px] font-bold text-gold animate-[scale-pop_0.25s_ease-out]"
                >
                  {cart.itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ============ MOBILE HEADER ============ */}
      <header className="sticky top-0 z-30 block border-b border-white/5 bg-background/90 backdrop-blur-xl md:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Logo />
          <StatusPill compact />
        </div>
        <div className="px-4 pb-3">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/50" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search… 'burger', 'pizza', 'બર્ગર'"
              className="w-full rounded-full border border-white/10 bg-surface py-2 pl-9 pr-8 text-sm placeholder:text-foreground/40 focus:border-gold/50 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-foreground/40 hover:bg-white/10 hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(60% 80% at 80% 0%, rgba(234,179,8,0.18) 0%, transparent 60%), radial-gradient(50% 60% at 0% 100%, rgba(249,115,22,0.12) 0%, transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-veg/40 bg-veg/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-veg">
                <Leaf className="h-3 w-3" /> 100% Halal
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold">
                <Clock className="h-3 w-3" /> 4:00 PM – 11:30 PM
              </span>
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.1] tracking-tight sm:text-6xl">
              Hot, fresh & <span className="text-gold">halal</span>.
              <span className="block mt-2 text-2xl font-extrabold text-foreground/80 sm:text-4xl">
                Order in seconds via WhatsApp.
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-foreground/70 sm:text-base">
              Shahpore's go-to for grill sandwiches, loaded burgers, peri-peri pizzas and rolls.
              Pick your favourites, add them to the cart, and we'll fire up the tandoor.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#pizzas"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-gold-foreground transition-transform hover:scale-[1.02]"
              >
                Browse Menu <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-5 py-2.5 text-sm font-bold text-foreground hover:bg-surface-2"
              >
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>

          {/* Premium Floating Grid Collage on the right (hidden on mobile, shown on desktop) */}
          <div className="relative hidden lg:col-span-5 lg:block h-[420px] select-none">
            {/* Ambient gold glow behind the images */}
            <div className="absolute inset-0 bg-gold/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="grid grid-cols-3 gap-5 h-full p-2 items-center">
              {/* Pizza */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 rotate-[-6deg] transition-all duration-300 hover:rotate-0 hover:scale-110 hover:z-10 hover:border-gold/40">
                <img src={heroPizza} alt="Pizza" className="w-full h-full object-cover" />
              </div>

              {/* Burger */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 rotate-[5deg] transition-all duration-300 hover:rotate-0 hover:scale-110 hover:z-10 hover:border-gold/40 mt-6">
                <img src={heroBurger} alt="Burger" className="w-full h-full object-cover" />
              </div>

              {/* Sandwich */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 rotate-[-4deg] transition-all duration-300 hover:rotate-0 hover:scale-110 hover:z-10 hover:border-gold/40">
                <img src={heroSandwich} alt="Sandwich" className="w-full h-full object-cover" />
              </div>

              {/* Roll */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 rotate-[8deg] transition-all duration-300 hover:rotate-0 hover:scale-110 hover:z-10 hover:border-gold/40 -mt-2">
                <img src={heroRoll} alt="Roll" className="w-full h-full object-cover" />
              </div>

              {/* Nuggets */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 rotate-[-5deg] transition-all duration-300 hover:rotate-0 hover:scale-110 hover:z-10 hover:border-gold/40 mt-4">
                <img src={heroNuggets} alt="Nuggets" className="w-full h-full object-cover" />
              </div>

              {/* Fries */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] border border-white/10 rotate-[6deg] transition-all duration-300 hover:rotate-0 hover:scale-110 hover:z-10 hover:border-gold/40 -mt-4">
                <img src={heroFries} alt="Fries" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MENU ============ */}
      <main className="mx-auto max-w-7xl px-4 py-8 pb-32 sm:px-6 md:pb-12">
        {/* Veg/Chicken Filter Toggle */}
        <div className="mb-8 flex justify-center">
          <div className="inline-flex rounded-full border border-white/10 bg-surface p-1">
            {[
              { id: "all" as const, label: "All Items" },
              { id: "veg" as const, label: "Veg Only 🟢" },
              { id: "chicken" as const, label: "Chicken Only 🟠" },
            ].map((opt) => {
              const active = foodFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFoodFilter(opt.id)}
                  className={[
                    "rounded-full px-4 py-1.5 text-xs font-bold transition-all sm:px-6 sm:py-2 sm:text-sm",
                    active
                      ? "bg-gold text-gold-foreground shadow-lg shadow-gold/10"
                      : "text-foreground/70 hover:text-foreground",
                  ].join(" ")}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {filtered ? (
          <section>
            <h2 className="mb-4 text-xl font-black tracking-tight">
              Results for "<span className="text-gold">{query}</span>"
              <span className="ml-2 text-sm font-medium text-foreground/50">
                ({filtered.length})
              </span>
            </h2>
            {filtered.length === 0 ? (
              <p className="rounded-xl border border-white/5 bg-surface p-6 text-sm text-foreground/70">
                Nothing matches that search. Try "burger", "pizza", "roll" or "બર્ગર".
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAdd={(variant, price) => handleAdd(item, variant, price)}
                  />
                ))}
              </div>
            )}
          </section>
        ) : (
          <div className="flex flex-col gap-12">
            {filteredMenu.map((s) => (
              <CategorySection key={s.key} section={s} onAdd={handleAdd} />
            ))}
          </div>
        )}
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-white/5 bg-surface">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-foreground/70">
              Authentic halal fast food, freshly grilled to order.
            </p>
            <div className="mt-3">
              <StatusPill />
            </div>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">
              Visit Us
            </h4>
            <p className="mt-3 text-sm text-foreground">{ADDRESS}</p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-xs font-bold text-gold-foreground hover:brightness-110"
            >
              <MapPin className="h-3.5 w-3.5" /> Get Directions
            </a>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/50">
              Contact
            </h4>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-gold"
            >
              <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
            </a>
            <p className="mt-3 text-sm text-foreground/70">Open daily 4:00 PM – 11:30 PM</p>
          </div>
        </div>
        <div className="border-t border-white/5 px-4 py-4 text-center text-xs text-foreground/50 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 max-w-7xl mx-auto">
          <span>© {new Date().getFullYear()} Al-Barkat Fast Food. All rights reserved.</span>
          <span className="text-foreground/40 font-medium">
            Created by{" "}
            <a
              href="https://youtube.com/@ayanmemon2926"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors font-semibold"
            >
              Ayan Memon
            </a>
          </span>
        </div>
      </footer>

      {/* ============ MOBILE BOTTOM NAV ============ */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-surface/95 pb-[calc(env(safe-area-inset-bottom,0px)+4px)] pt-1 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-3">
          <a
            href="#pizzas"
            className="flex flex-col items-center gap-1 py-2.5 text-foreground/70 active:text-gold"
          >
            <Home className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Menu</span>
          </a>
          <button
            type="button"
            onClick={focusSearch}
            className="flex flex-col items-center gap-1 py-2.5 text-foreground/70 active:text-gold"
          >
            <Search className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Search</span>
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex flex-col items-center gap-1 py-2.5 text-gold"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Cart{cart.itemCount > 0 ? ` · ${cart.itemCount}` : ""}
            </span>
            {cart.itemCount > 0 && (
              <span
                key={cart.itemCount}
                className="absolute right-[28%] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-gold-foreground animate-[scale-pop_0.25s_ease-out]"
              >
                {cart.itemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
      <Toaster
        theme="dark"
        position="bottom-right"
        toastOptions={{
          className: "border border-white/10 bg-surface text-foreground rounded-xl shadow-lg",
        }}
      />

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg hover:scale-105 active:scale-95 transition-all md:bottom-6 md:right-6"
          aria-label="Back to top"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Local input style helper */}
      <style>{`
        .input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.08);
          background: var(--background);
          padding: 10px 12px;
          font-size: 14px;
          color: var(--foreground);
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        .input::placeholder { color: rgba(245,245,244,0.4); }
        .input:focus { border-color: rgba(234,179,8,0.5); box-shadow: 0 0 0 3px rgba(234,179,8,0.15); }
        @keyframes scale-pop {
          0% { transform: scale(0.8); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }
      `}</style>
    </div>
  );
}
