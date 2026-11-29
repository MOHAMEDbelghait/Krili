---
version: 1.0
name: Krili Design System
description: A warm, approachable, photography-led peer-to-peer rental marketplace. Built around trust, simplicity, local discovery, and multilingual accessibility.
---

# Krili — Design System

## 1. Product Identity

**Product:** Krili  
**Category:** Peer-to-peer rental marketplace  
**Tagline:** Rent what you need. Share what you own.

Krili connects people who own rarely used items with people who need them temporarily.

The interface must serve two equally important user groups:

- **Renters:** Discover items, compare prices, check availability, and request rentals.
- **Owners:** Publish listings, manage availability, and accept or reject rental requests.

### Brand personality

- Friendly, not childish.
- Trustworthy, not corporate.
- Modern, not futuristic.
- Approachable, not cheap-looking.
- Simple, not visually empty.

### Core design principles

1. Trust is more important than decoration.
2. Product photography is the primary visual content.
3. Discovery and search must be effortless.
4. Pricing and availability must always be clear.
5. Every action must provide visible feedback.
6. Renter and owner experiences must share one coherent identity.
7. The interface must support English, French, and Arabic from the beginning.

---

## 2. Visual Theme & Atmosphere

### Overall direction

Warm, clean, generous, and photography-driven.

Use a cool neutral canvas with a restrained forest/emerald accent. White surfaces should dominate the interface, while cream sections provide subtle visual separation.

The visual experience should resemble a well-designed consumer marketplace rather than a SaaS administration panel.

### Visual hierarchy

- Large, welcoming page headings.
- Search and discovery as prominent elements.
- High-quality item photography.
- Clear prices and rental periods.
- Simple metadata and category labels.
- Restrained use of accent colors.
- Generous spacing between major sections.

### Visual density

Public pages should feel open and welcoming.

Marketplace grids should remain information-rich enough for users to compare several listings without excessive scrolling.

Dashboard pages should be more compact, but must retain the same typography, colors, radii, and visual language.

---

## 3. Color Palette & Roles

Krili uses its own forest & emerald identity. Do not reproduce another company's exact branding.

### Brand primitives

| Token          | Value                                      | Purpose                          |
| -------------- | ------------------------------------------ | -------------------------------- |
| Forest         | rgb(20, 69, 47) / #14452F                  | Primary actions and brand accent |
| Emerald        | rgb(31, 164, 75) / #1FA44B                 | Hover states, secondary emphasis |
| Cream          | rgb(250, 251, 249) / #FAFBF9               | Page background                  |
| Amber          | rgb(224, 168, 59) / #E0A83B                | Limited highlights and badges    |

Brand gradients (defined in `src/app/globals.css`):

- `--krili-grad-brand`: forest → emerald, for logo marks and hero accents.
- `--krili-grad-surface`: cream → pale green, for subtle section backgrounds.
- `--krili-grad-payout`: emerald → amber, reserved for payout-related visuals only.

### Brand colors

| Token            | Hex     | Purpose                          |
| ---------------- | ------- | -------------------------------- |
| Primary          | #14452F | Primary actions and brand accent |
| Primary Hover    | #177A38 | Hover and active states          |
| Primary Soft     | #E2F2E8 | Soft accent backgrounds          |
| Primary Disabled | #C3D8CA | Disabled primary controls        |
| Primary Text     | #FFFFFF | Text on primary buttons          |

### Backgrounds & surfaces

| Token         | Hex     | Purpose                               |
| ------------- | ------- | ------------------------------------- |
| Background    | #FAFBF9 | Main cream page background            |
| Surface       | #FFFFFF | Cards, dialogs, navigation            |
| Surface Soft  | #F1F6F2 | Secondary sections                    |
| Surface Muted | #E7EFE9 | Subtle hover and selected backgrounds |
| Surface Dark  | #1F2D27 | Dark emphasis sections                |

### Typography colors

| Token          | Hex     | Purpose                        |
| -------------- | ------- | ------------------------------ |
| Text Primary   | #1E2B24 | Headings and important content |
| Text Secondary | #55645B | Descriptions and metadata      |
| Text Muted     | #87948B | Secondary metadata             |
| Text Inverse   | #FFFFFF | Text on dark surfaces          |
| Link           | #14452F | Links and interactive text     |

### Borders

| Token         | Hex     | Purpose           |
| ------------- | ------- | ----------------- |
| Border        | #E2E9E4 | Default borders   |
| Border Soft   | #EDF1EE | Subtle separators |
| Border Strong | #CBD6CE | Emphasized inputs |

### Semantic colors

| Token        | Hex     | Purpose                        |
| ------------ | ------- | ------------------------------ |
| Success      | #1FA44B | Accepted, confirmed, available |
| Success Soft | #E2F4E9 | Success backgrounds            |
| Warning      | #8F5E10 | Pending and attention          |
| Warning Soft | #FBF0DA | Warning backgrounds            |
| Error        | #C74646 | Rejected, failed, validation   |
| Error Soft   | #FCECEC | Error backgrounds              |
| Info         | #3975A8 | Informational messages         |
| Info Soft    | #EAF2F9 | Information backgrounds        |

### Color usage rules

- Forest is reserved for primary actions and important brand moments.
- Do not use forest for every icon, border, and heading.
- Emerald represents positive states and hover emphasis, not general decoration.
- Amber is for limited highlights; avoid white text on amber (insufficient contrast).
- Red represents errors or destructive actions.
- Maintain readable text contrast.
- Never communicate status through color alone; include labels or icons.

---

## 4. Typography Rules

### Font families

Use a multilingual-friendly sans-serif system.

Primary:

- Inter for Latin-script interfaces.
- Noto Sans Arabic for Arabic-script interfaces.

Fallback:

- Arial
- system-ui
- sans-serif

Use CSS font variables so the correct font can be selected according to the active locale.

### Typography scale

| Token      | Size | Weight | Usage                        |
| ---------- | ---: | -----: | ---------------------------- |
| Display XL | 40px |    700 | Landing hero                 |
| Display LG | 32px |    700 | Major page titles            |
| Heading 1  | 28px |    650 | Page headings                |
| Heading 2  | 24px |    600 | Section headings             |
| Heading 3  | 20px |    600 | Card and subsection headings |
| Title      | 16px |    600 | Listing titles               |
| Body Large | 16px |    400 | Main body text               |
| Body       | 14px |    400 | Descriptions                 |
| Caption    | 13px |    400 | Metadata                     |
| Label      | 12px |    600 | Form labels and badges       |
| Button     | 14px |    600 | Button labels                |

### Typography principles

- Avoid excessively bold text.
- Use clear heading hierarchy.
- Do not use uppercase text for large headings.
- Keep descriptions readable and comfortably spaced.
- Use tabular numerals for prices and numeric comparisons where appropriate.
- Avoid mixing too many font families.

---

## 5. Spacing & Layout

### Spacing scale

Use a consistent 4px base unit.

| Token | Value |
| ----- | ----: |
| 1     |   4px |
| 2     |   8px |
| 3     |  12px |
| 4     |  16px |
| 5     |  20px |
| 6     |  24px |
| 8     |  32px |
| 10    |  40px |
| 12    |  48px |
| 16    |  64px |
| 20    |  80px |

### Content containers

- Maximum desktop content width: 1280px.
- Center the main content.
- Use 32px desktop horizontal gutters.
- Use 20px tablet gutters.
- Use 16px mobile gutters.

### Grid system

Listing grids:

- Wide desktop: 4 columns.
- Desktop: 3 columns.
- Tablet: 2 columns.
- Mobile: 1 or 2 columns depending on available width and image readability.

Use CSS Grid rather than manually positioned cards.

### Section spacing

- Major sections: 56–72px vertical spacing.
- Standard sections: 32–48px.
- Compact sections: 16–24px.
- Card internal spacing: 12–20px.

Avoid excessive whitespace that makes the marketplace feel empty.

---

## 6. Border Radius & Elevation

### Radius scale

| Token |  Value | Usage                       |
| ----- | -----: | --------------------------- |
| XS    |    4px | Small indicators            |
| SM    |    8px | Inputs and compact buttons  |
| MD    |   12px | Standard buttons            |
| LG    |   16px | Listing cards               |
| XL    |   20px | Large cards and dialogs     |
| 2XL   |   24px | Hero containers             |
| Full  | 9999px | Pills and circular controls |

### Shadows

Use subtle elevation.

**Card default:**
No heavy shadow. Prefer a light border.

**Card hover:**
0 4px 16px rgba(41, 39, 37, 0.08)

**Dropdown:**
0 8px 28px rgba(41, 39, 37, 0.12)

**Modal:**
0 16px 48px rgba(41, 39, 37, 0.16)

Avoid excessive layered shadows and glassmorphism.

---

## 7. Component Styling

### Buttons

Primary:

- Forest background.
- White text.
- 48px standard height.
- 12px radius.
- Medium or semibold text.
- Clear hover and focus states.

Secondary:

- White background.
- Dark text.
- Subtle border.
- Same dimensions as primary.

Tertiary:

- Transparent background.
- Dark text.
- Used for low-priority actions.

Destructive:

- Red background or red text.
- Used only for destructive operations.
- Confirmation required for important destructive actions.

Button rules:

- Use clear action verbs.
- Do not use multiple primary buttons in the same small component.
- Include loading and disabled states.
- Avoid tiny click targets.

### Inputs

- White background.
- 48–52px standard height.
- 8–12px radius.
- Subtle border.
- Clear labels above fields.
- Visible focus ring.
- Helpful validation messages.

Do not rely on placeholders instead of labels.

### Search bar

The search bar is a primary marketplace component.

It should include:

- Item or keyword.
- Category.
- Location.
- Search action.

Use a unified search container on desktop and a stacked search interface on mobile.

Search must be visually prominent without overwhelming the navigation.

### Listing cards

Listing cards are among the most important components in Krili.

Structure:

1. Product image.
2. Favorite button.
3. Optional availability or featured badge.
4. Listing title.
5. Location.
6. Daily rental price.
7. Optional rating.

Image rules:

- Use a consistent aspect ratio, preferably 4:3.
- Use object-fit: cover.
- Keep image corners rounded.
- Avoid stretched images.
- Provide a meaningful fallback for missing images.

Hover:

- Slight visual elevation.
- Subtle image scale if appropriate.
- Never make the whole card jump or shift.

Prices must be immediately understandable:

Example:
**1,500 DZD / day**

Do not hide rental pricing behind additional interactions.

### Category navigation

Use simple category icons with readable labels.

Categories should be horizontally scrollable on mobile.

The selected category should have a clear visual state.

### Badges

Use small, restrained badges.

Examples:

- Available
- Pending
- Accepted
- Rejected
- Featured

Avoid using badges for ordinary metadata.

### Dialogs and dropdowns

- White surfaces.
- 16–20px radius.
- Clear heading.
- Visible close action.
- Subtle shadow.
- Keyboard accessible.

### Toast notifications

Use clear feedback after actions.

Examples:

- Rental request submitted.
- Listing published.
- Request accepted.
- Request rejected.

Success, error, and informational notifications must be distinguishable.

---

## 8. Core Krili Screens

### 8.1 Landing Page

The landing page should immediately communicate what Krili does.

Structure:

1. Navigation.
2. Hero headline and supporting text.
3. Prominent search component.
4. Popular categories.
5. Featured listings.
6. How Krili works.
7. Owner acquisition section.
8. Trust and safety information.
9. Footer.

Hero example:

"Need something? Rent it nearby."

Supporting text:

"Discover useful items around you and rent them directly from their owners."

Primary CTA:
"Explore items"

Secondary CTA:
"List an item"

The hero should use an authentic marketplace photography composition rather than generic abstract illustrations.

### 8.2 Explore Page

Purpose: Help renters find relevant listings quickly.

Structure:

1. Navigation.
2. Search and location controls.
3. Category filters.
4. Sorting and result count.
5. Listing grid.
6. Empty state when no results exist.

Filters should include:

- Category.
- City.
- Price range.
- Availability.

Search, filtering, and sorting must work in the frontend MVP.

### 8.3 Listing Detail Page

Structure:

1. Breadcrumb.
2. Listing title.
3. Location and rating.
4. Product image gallery.
5. Description.
6. Rental price.
7. Owner profile.
8. Availability calendar.
9. Rental request action.
10. Rental conditions.
11. Reviews.
12. Related listings.

On desktop, use a two-column layout with the rental request panel on the right.

On mobile, place the rental action in an accessible bottom action area.

Clearly display:

- Daily price.
- Selected dates.
- Number of days.
- Total estimated rental cost.

No online payment is part of the MVP.

### 8.4 Renter Dashboard

The renter dashboard should provide a simple overview.

Include:

- Active requests.
- Pending requests.
- Accepted rentals.
- Past rentals.
- Request status.
- Links to listing details.

Use compact status labels and readable tables or cards.

### 8.5 Owner Dashboard

The owner dashboard should feel like a natural extension of the public marketplace.

Include:

- Overview statistics.
- Active listings.
- Incoming rental requests.
- Request status.
- Listing management.
- Create listing action.

Statistics can include:

- Active listings.
- Pending requests.
- Accepted requests.
- Simulated earnings.

Do not present simulated earnings as real transactions.

### 8.6 Create Listing

Use a clear multi-section form:

1. Item title.
2. Description.
3. Category.
4. Photos.
5. Daily price.
6. City and location.
7. Availability.
8. Rental conditions.
9. Preview and publish.

Provide validation and a clear preview.

---

## 9. Multilingual & RTL Support

Krili must support three languages:

- English (en)
- French (fr)
- Arabic (ar)

### Internationalization rules

- All visible interface text must come from translation dictionaries.
- Never hardcode interface labels in components.
- Add a visible language selector.
- Preserve the selected language across navigation.
- Use locale-aware date formatting.
- Format prices consistently in DZD.
- Do not translate item names or user-generated content automatically.

### RTL behavior

When Arabic is selected:

- Set the document direction to RTL.
- Mirror directional navigation icons where appropriate.
- Align text correctly.
- Reverse layout flows where appropriate.
- Ensure forms, dropdowns, menus, and calendars support RTL.
- Keep product photography and non-directional icons unchanged.
- Check that numbers, prices, and mixed Arabic/Latin text remain readable.

Do not implement RTL as merely right-aligning all text. It must be a complete layout adaptation.

### Typography

Use Noto Sans Arabic for Arabic content and Inter for Latin content.

Ensure Arabic headings and buttons have appropriate line heights.

---

## 10. Responsive Behavior

### Breakpoints

| Name    | Width       |
| ------- | ----------- |
| Mobile  | < 640px     |
| Tablet  | 640–1023px  |
| Desktop | 1024–1279px |
| Wide    | >= 1280px   |

### Mobile rules

- Navigation becomes compact.
- Search controls become stacked or open in a dedicated search panel.
- Listing cards retain readable images.
- Filters become a drawer or bottom sheet.
- Dashboard navigation becomes a mobile menu.
- Important rental actions remain accessible.
- No horizontal page overflow.
- Touch targets should generally be at least 44px.

### Tablet rules

- Two-column listing grids.
- Flexible navigation.
- Responsive detail-page layout.
- Dashboard content adapts without horizontal scrolling.

### Desktop rules

- Full navigation.
- Multi-column listing grids.
- Search-first discovery.
- Two-column listing detail.
- Persistent dashboard sidebar where appropriate.

---

## 11. Accessibility

- Use semantic HTML.
- Provide labels for every input.
- Ensure keyboard navigation.
- Use visible focus indicators.
- Provide accessible names for icon-only buttons.
- Provide alt text for meaningful images.
- Maintain sufficient color contrast.
- Do not communicate information through color alone.
- Respect reduced-motion preferences.
- Use proper document language and direction attributes.

---

## 12. Motion & Interaction

Motion should be subtle and functional.

Use:

- 150–200ms transitions for hover and focus.
- Small opacity transitions for menus.
- Subtle elevation for interactive cards.
- Clear loading indicators.
- Smooth but restrained dialog transitions.

Avoid:

- Excessive parallax.
- Constant animations.
- Large bouncing elements.
- Unnecessary animated backgrounds.
- Long transitions that delay user actions.

---

## 13. Demo & MVP Constraints

The first Krili version is a frontend-only demonstration.

Technology:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui where appropriate.
- Lucide icons.

Data:

- Use structured mock data.
- Keep data separate from UI components.
- Simulate users and roles.
- Simulate rental requests.
- Simulate owner acceptance and rejection.
- Use localStorage when persistence across refreshes is required.

No real backend, authentication service, online payment, or delivery integration.

The city must be configurable. Do not hardcode a final launch city throughout the application.

Initial item categories should follow the project specification:

- Photography equipment.
- Everyday tools and equipment.
- Event equipment.

Keep the listing model extensible for future categories.

### Demo consistency

The following journey must work:

1. Renter discovers a listing.
2. Renter selects dates.
3. Renter submits a request.
4. Request appears as pending.
5. Owner switches to the owner demo account.
6. Owner accepts or rejects the request.
7. Renter sees the updated status.

All screens must use the same mock data source so state changes remain consistent.

---

## 14. Do's and Don'ts

### Do

- Use warm neutral backgrounds.
- Prioritize item photography.
- Make rental prices prominent.
- Keep search intuitive.
- Maintain consistent component styling.
- Design multilingual layouts from the beginning.
- Provide meaningful empty and loading states.
- Use clear status labels.
- Make every demo interaction functional.

### Don't

- Copy Airbnb's branding or logo.
- Use Shopify's dark neon visual direction.
- Use excessive gradients.
- Use glassmorphism as a default style.
- Add unnecessary decorative elements.
- Make every component a bordered card.
- Use random colors for statuses.
- Create fake payment functionality.
- Hardcode text in components.
- Implement buttons that do nothing.
- Use a different design language for the dashboard.
- Hardcode the launch city.

---

## 15. Design Agent Instructions

Before implementing any interface:

1. Read this entire DESIGN.md.
2. Understand the page's user and purpose.
3. Reuse established design tokens.
4. Reuse existing components before creating new ones.
5. Keep the visual language consistent across every route.
6. Ensure English, French, and Arabic support.
7. Verify RTL layouts rather than assuming they work.
8. Test desktop, tablet, and mobile layouts.
9. Do not introduce additional colors, fonts, shadows, or radius systems without justification.
10. Prioritize functional, coherent user journeys over decorative complexity.

**The result should feel like one cohesive, production-quality rental marketplace, even though its initial implementation uses mock data.**
