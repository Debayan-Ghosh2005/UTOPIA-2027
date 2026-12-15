# UTOPIA 2027 · Clean Folder Map

The codebase is grouped into **4 simple layers** so every page and shared system is easy to find without deep nesting:

## 1. Content & Data (`data/`) — Only 2 Files
- [data/site.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/site.ts): Site config, dates/venue, navigation, socials, brand logo assets, sponsor tiers & reach, schedule, team directory, gallery clusters, and coordinator contacts.
- [data/events.ts](file:///c:/Users/nirno/Codes/utopia-2027/data/events.ts): All on-stage, off-stage, and live events, plus official Flight of Feet & L'Allure rules/audition details.

## 2. Pages (`app/`) — Everything for Each Route Lives Inside Its Folder
| Route | Folder (`app/`) | Files |
| --- | --- | --- |
| **Home** (`/`) | `app/_home/` | `page.tsx`, `HomeHero.tsx` (includes countdown), `HomeShowcase.tsx` (includes lineup reveal & sponsor marquee), `UniverseScene.tsx` |
| **About** (`/about`) | `app/about/` | `page.tsx`, `AboutExperience.tsx` (includes 3D acts & FAQ) |
| **Events** (`/events`) | `app/events/` | `page.tsx`, `EventsExplorer.tsx`, `DayOneStage.tsx`, `DayTwoStage.tsx`, `OffstageStage.tsx` |
| **Event Detail** (`/events/[slug]`) | `app/events/[slug]/` | `page.tsx`, `FlightOfFeetDetail.tsx`, `LAllureDetail.tsx`, `EventDetailShared.tsx` |
| **Schedule** (`/schedule`) | `app/schedule/` | `page.tsx`, `ScheduleTimeline.tsx` |
| **Gallery** (`/gallery`) | `app/gallery/` | `page.tsx`, `GalleryArchive.tsx`, `CurvedSpatialGallery.tsx` |
| **Team** (`/team`) | `app/team/` | `page.tsx`, `TeamDirectory.tsx`, `TeamSpiralCanvas.tsx` |
| **Sponsors** (`/sponsors`) | `app/sponsors/` | `page.tsx`, `SponsorsExperience.tsx` (includes reach & event carousel), `SponsorsExperience.module.css`, plus `payment/[tier]/page.tsx` |
| **Contact** (`/contact`) | `app/contact/` | `page.tsx`, `ContactExperience.tsx` |
| **404 / TBA** | `app/revealing-soon/`, `app/not-found.tsx` | `RevealingSoonView.tsx` |

## 3. Shared UI & Shell (`components/`) — Flat Root Only
- `components/Navbar.tsx`, `components/Footer.tsx`, `components/Logo.tsx`, `components/SponsorBanner.tsx`
- `components/ui.tsx`: `Button`, `Badge`, `Card`, `ImageWithText`, `Magnetic`, `SectionHeading`, `TBA`, `TransitionLink`
- `components/MotionSystem.tsx` & `components/Preloader.tsx`

## 4. Core Utilities & Theme (`lib/`) — 4 Flat Files
- `lib/utils.ts`: Environment config (`ENV`) & class/link helpers
- `lib/fonts.ts`: Google Fonts setup
- `lib/theme.tsx`: Active **Echoes of Euphoria** palette, tokens & SVG motifs
- `lib/motion.ts`: BeatClock, GSAP/SplitType primitives & device capability hooks
