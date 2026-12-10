# NestFinder

Search, shortlist and compare properties to buy or rent. Hackathon demo with sample data and no backend.

## Features
- Search by Buy/Rent, city and locality
- Filter by budget, BHK, property type and furnishing; sort by date or price
- Property page with photos, specs, amenities and a Contact Owner form (nothing is sent)
- Shortlist properties and compare up to 3 of the same type (rent or buy)
- Shortlist and compare selections are saved in the browser

## Requirements
Node 22.22 or newer.

## Run
```
npm install
npm run dev
```
Open the address printed in the terminal.

## Build
```
npm run build
npm run preview
```

## Tech
React, Vite, React Router, Tailwind CSS v4.

## Structure
```
public/img/       property photos (home1.jpg to home8.jpg)
src/data/         properties.json (sample listings)
src/lib/          price formatting, filtering, shared state
src/components/   reusable UI blocks
src/pages/        one file per route
```

## Routes
`/`, `/search`, `/property/:id`, `/compare`, `/shortlist`

## Future scope
Backend and database, login, map view, owner property posting.
