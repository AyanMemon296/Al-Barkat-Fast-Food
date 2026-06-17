# 🍔 Al-Barkat Fast Food

A premium, highly interactive, and SEO-optimized fast-food ordering web application built for **Al-Barkat Fast Food** (Shahpore Char Rasta, Surat). The application showcases the menu in beautiful categories, dynamically tracks shop operating hours in Indian Standard Time (IST), and allows customers to compose orders that are placed instantly via WhatsApp.

---

## 🚀 Key Features

- **📱 Staggered Hero Collage**: A visually striking 3x2 grid of categories (Pizzas, Burgers, Sandwiches, Rolls, Nuggets, Fries) built for desktop layouts with hover zoom and tilt effects.
- **🟢 Veg / Chicken Filter Toggles**: Customers can instantly filter the menu for Veg Only, Chicken Only, or view all items.
- **🔍 Fuzzy Search**: Search bar matching English and Gujarati terms (e.g., "burger", "pizza", "બર્ગર") with clear-button functionality.
- **⏰ Smart IST Status & Validation**:
  - Tracks business hours (4:00 PM – 11:30 PM IST) in real-time.
  - Presents a status badge (Open / Closed) relative to Indian Standard Time.
  - Includes a checkout warning if a customer attempts to place an order when the kitchen is closed.
- **🛒 Interactive Cart Drawer**: Add/remove items, manage quantities, select size/sauce variations, and watch the floating badges scale-pop with modern micro-animations.
- **💬 WhatsApp Order Generation**: Automatically packages ordered items into a clean, formatted text message with user notes and coordinates, opening directly into WhatsApp.
- **⚡ Back-to-Top Navigation**: A floating back-to-top button for easy navigation on long menus.
- **🔒 Zero External Asset Dependencies**: All assets are resolved locally in WebP format to prevent DNS lookup outages (`net::ERR_NAME_NOT_RESOLVED`) and improve page performance.
- **🎨 Premium Dark Mode Styling**: A rich dark aesthetic accented with amber/gold details designed to look modern and appealing.

---

## 🛠️ Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) (built on TanStack Router + React)
- **Build Tool**: [Vite](https://vite.dev/)
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.dev/)

---

## ⚙️ Technical Highlights

- **Timezone-Guarded Open Status**: To prevent client-side device timezone discrepancies (such as incorrect local clocks or VPN usage), the operating hours are calculated by converting the client clock to the `Asia/Kolkata` time zone (IST) before evaluation.
- **Compound Keys for Cart Lines**: Handles variant collision (e.g., ordering both Mini and Jumbo options of the same food item) by utilizing compound unique keys in the format `${item.id}-${selectedVariant}`.
- **WhatsApp API Integration**: Composes ordered quantities, item selections, user details, and instructions into a clean WhatsApp-friendly markdown payload dispatched using official universal APIs.

---

## 📂 Project Structure

```
├── assets/                     # Optimized WebP food images
├── src/
│   ├── components/
│   │   ├── albarkat/
│   │   │   └── AlBarkatApp.tsx # Core Application Interface & State
│   │   └── ui/                 # Reusable UI component blocks
│   ├── lib/
│   │   ├── menu.ts             # Menu configurations & business metadata
│   │   ├── use-cart.ts         # Custom cart state hook
│   │   └── use-open-status.ts  # Indian Standard Time (IST) logic
│   ├── routes/
│   │   ├── __root.tsx          # Root shell layout, headers, metadata
│   │   └── index.tsx           # Application route wrapper
│   ├── styles.css              # Global styles & design system definitions
│   └── main.ts                 # App mount entrypoint
├── package.json
└── vite.config.ts
```

---

## 🔧 Customization

To modify the menu, contact details, or coordinates, edit `src/lib/menu.ts`:

- **Phone Number**: Update `PHONE_DISPLAY` and `PHONE_TEL` for WhatsApp routing.
- **Store Address & Directions**: Modify the `ADDRESS` and `MAPS_URL` constants.
- **Menu Items**: Add or edit dishes, prices, descriptions, and dietary classifications in the `MENU` structure.

---

## 👤 Credits

Created and maintained by [Ayan Memon](https://youtube.com/@ayanmemon2926).
