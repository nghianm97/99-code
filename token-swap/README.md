# Token Swap

A minimal currency swap interface built with React, TypeScript, and Vite.
Fetches real-time token prices from API and calculates exchange rates.

![Token Swap Screenshot](./token-swap.png)

## Features

- Real-time price fetching from Switcheo API
- Token search and selection
- Automatic exchange rate calculation
- Responsive, minimal design

## Code Structure

```
src/
├── components/swap/
│   ├── Form.tsx       # Main swap form with state logic
│   ├── Input.tsx      # Token input field
│   ├── Selector.tsx   # Token selection dialog
│   ├── Toggle.tsx     # Swap direction button
│   ├── Rate.tsx       # Exchange rate display
│   └── Icon.tsx       # Token icon with fallback
├── hooks/
│   └── useTokenPrices.ts
├── types/
│   └── token.ts
├── pages/
│   ├── Index.tsx
│   └── NotFound.tsx
└── App.tsx
```

## Running

```bash
npm install
npm run dev
```

Dev server runs on `http://localhost:8080`.

## Tech Stack

- React 18 + TypeScript
- Vite + vite-react-ssg
- TanStack Query
- Tailwind CSS + shadcn/ui
