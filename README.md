# Studio Lotus

A responsive clothing storefront built with React. Catalog data is managed through a JSON Server API, and client-side routes cover the home page, shop, product details, and admin portal.

## Run locally

Start the API and Vite in separate terminals:

```sh
npm run server
npm run dev
```

The development server proxies `/api` requests to JSON Server on port 6001.

## Test and build

```sh
npm test
npm run build
```

The tests cover API-backed product CRUD, route navigation, and live catalog filtering.
