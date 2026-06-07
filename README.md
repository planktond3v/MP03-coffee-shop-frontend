# Coffee Shop Frontend

Vue 3 + Vite SPA for the Cyberpunk Coffee Shop.

## Stack
Vue 3 · Vite · Pinia · Vue Router · Axios · TailwindCSS · Lucide Icons · Vue Toastification · Vee-Validate (+ Yup).

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
```

The dev server proxies `/api` to `http://localhost:8080`. Override the API base with `VITE_API_URL` (see `.env.example`).

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build -> dist/
npm run preview    # preview the build
npm run lint       # eslint
npm run test       # vitest run
npm run coverage   # vitest + v8 coverage -> coverage/ (lcov + html)
```

## Structure

```
src/
├── assets/        Tailwind entry + global styles
├── components/    ProductCard, StatCard, StarBackground, StatusBadge, ...
├── composables/   useAsync, useToastError
├── layouts/       CustomerLayout, AdminLayout
├── pages/         customer/, admin/, auth/, NotFound
├── router/        routes + auth guards
├── stores/        Pinia: auth, cart
├── services/      Axios clients (http, auth, product, order)
├── utils/         formatters
├── App.vue
└── main.js
```

## Routes
- Customer: `/`, `/product/:id`, `/cart`, `/checkout`, `/payment/:orderNumber`, `/success/:orderNumber`, `/orders`, `/login`, `/register`
- Admin: `/admin/login`, `/admin/dashboard`, `/admin/products`, `/admin/categories`, `/admin/orders`, `/admin/reports`

## Testing
Vitest + Vue Test Utils with jsdom. Covers stores, services, utils, components and a page. Run `npm run coverage` for the report.
# MP03-coffee-shop-frontend
