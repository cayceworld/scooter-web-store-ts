# Scooter Web Store

A web store for electric kickscooters and accessories, built with **React**, **TypeScript** and **Redux**. Customers can compare models, add products to the cart and place an order.

This is a learning project: a TypeScript rewrite of my earlier [JavaScript version](https://github.com/cayceworld/scooter-web-store). It is not connected to Segway, and no real orders are processed.

## Preview

![Scooter store main page](./public/screenshot.png)

## Features

- Choose a kickscooter to see its photos, price, stock status, warranty options and packing list
- Accessories page
- Cart with changeable quantities
- Order form with required-field validation
- Stock is reduced after an order is placed
- Separate desktop and mobile layouts, with swipeable sliders on mobile

## Tech stack

- **React 18**, **React Router 6**
- **TypeScript** in strict mode
- **Redux** with **Redux Thunk**, with typed state and actions
- **React Hook Form**, **Swiper**, **React Tabs**
- **SCSS Modules**
- **JSON Server** as a mock REST API

## Getting started

```bash
git clone https://github.com/cayceworld/scooter-web-store-ts.git
cd scooter-web-store-ts
yarn install
```

Start the mock API in one terminal:

```bash
npx json-server public/db/app.json --routes public/db/routes.json --port 3131
```

Start the app in a second terminal, then open http://localhost:3000:

```bash
yarn start
```

Test orders are saved to `public/db/app.json`. To reset the data, run `git checkout public/db/app.json`.

## Project structure

```
src/
  components/
    pages/      one folder per route: Main, Accessories, Cart, Orders, Info
    features/   products, accessories and cart
    views/      navigation, product info, packing list
    layout/     header and footer
  redux/        one file per state slice: actions, thunks and reducer
  types/        shared TypeScript types
public/db/      mock API data
```
