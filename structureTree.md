src/
├── app/                        # Next.js App Router (Routes & Server Components)
│   ├── (main)/                 # Route Group for standard layouts
│   ├── events/[id]/            # Event Detail Page (Mirrors Event Details UI)
│   ├── map/                    # Map View (Mirrors Friend Activity Map UI)
│   ├── profile/                # User Profile (Mirrors User Profile UI)
│   ├── tickets/                # Saved/Tickets Page
│   ├── globals.css             # Tailwind Directives & Global Styles
│   └── layout.tsx              # Root Layout (Fonts, Dark Mode, SEO)
├── features/                   # Feature-specific Modules
│   ├── events/                 # Events Feature
│   │   ├── components/         # EventCard, SearchBar, CategoryCard, Skeleton
│   │   ├── store/              # Event state (Zustand)
│   │   └── index.ts            # Barrel Export
├── shared/                     # Reusable Core
│   ├── components/
│   │   ├── ui/                 # Atomic UI (Button, Input)
│   │   └── layout/             # Shared Layout (BottomNav)
│   └── utils/                  # Pure Helpers (cn utility)
├── types/                      # Global TypeScript Definitions
├── data/                       # Ground-truth Static Mock Data
├── lib/                        # API Layer Abstraction
├── next.config.mjs             # Image Optimization Config
├── tailwind.config.ts          # Custom Design Tokens (Colors, Fonts)
└── tsconfig.json               # TypeScript Configuration