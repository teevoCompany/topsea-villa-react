# Topsea Villa: Hero Section Design Rules

These rules dictate the strict aesthetic and structural guidelines for maintaining the premium, 5-star "Quiet Luxury" aesthetic established in the Topsea Villa hero section.

## 1. Structural Layout & Centering
*   **Unified Centering:** Never separate the main text from the interactive widgets (like the booking bar). Group the headline, subtext, and widget into a single `flex-1 flex-col justify-center items-center` block. This ensures the entire composition rests perfectly in the true vertical center of the screen.
*   **Fixed Widget Margins:** Do not pin the booking widget to the absolute bottom of the screen (`mt-auto`). Instead, use a fixed, deliberate gap (e.g., `mt-12 md:mt-16`) below the text. This prevents the layout from feeling disjointed or stretching awkwardly on tall screens.

## 2. Typographic Scaling & Hierarchy
*   **Massive, But Restrained Headlines:** Scale the hero headline aggressively for maximum impact (up to `9.2rem` on `xl` screens), but **never** allow it to become so large that it forces awkward line-breaks or vertical crowding.
*   **Delicate Subtext:** Create intense typographic contrast by keeping the subtext relatively small (`lg:text-xl`) and artificially restricting its width (`max-w-2xl`). This makes the subtext look highly refined and editorial beneath the massive headline.
*   **Line-Height Breathing Room:** When using massive fonts, always manually loosen the line-height (e.g., `lineHeight: 0.95`) to allow the descenders and ascenders of the typography to breathe.

## 3. Advanced Contrast & Readability (The "Halo" Effect)
*   **Zero-Offset Blurs over Drop Shadows:** Never use standard directional drop shadows (e.g., `20px` down) for hero text over videos. Instead, stack multiple layers of **0-offset blurs** with massive spreads (e.g., `30px`, `60px`, `100px`). This creates a localized dark "halo" or vignette immediately behind the text.
*   **Cinematic Shadow Colors:** Do not use pure `#000000` (opacity 1) for the shadow core, as it looks artificial and "cut out". Instead, use a very dark, dense grey (e.g., `rgba(40,40,40,0.95)`) which blends cinematically into the bright and dark spots of the video background.

## 4. Brand Tone & Copywriting
*   **Brand Authority:** Always use the punchy, authoritative brand name **"Topsea"** instead of "Topseavilla" in the main copy.
*   **Five-Star Vocabulary:** Lean heavily on experiential luxury keywords: *Five-Star, Absolute Serenity, Beachfront Luxury, Exclusive Oceanfront, Curated Experiences.* Avoid listing generic amenities in hero/header spaces.
