# Design Guidelines for Myanmar Operators Store

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern e-commerce platforms like Shopify and mobile-first fintech apps, adapted for Myanmar telecom market aesthetics.

## Core Design Elements

### A. Color Palette
**Dark Theme Primary** (matching provided mockups):
- Background: 220 15% 8% (deep navy-charcoal)
- Surface: 220 12% 12% (elevated card backgrounds)
- Primary Brand: 200 100% 50% (vibrant cyan-blue for operator branding)
- Text Primary: 0 0% 95% (near-white)
- Text Secondary: 0 0% 70% (muted gray)
- Success: 120 60% 50% (approved orders, credit additions)
- Warning: 45 100% 60% (pending approvals)
- Error: 0 70% 60% (insufficient balance, rejections)

**Operator Brand Colors**:
- Atom: 280 80% 60% (purple)
- MPT: 25 95% 55% (orange-red)
- Mytel: 210 100% 50% (blue)
- Ooredoo: 0 85% 55% (red)

### B. Typography
**Primary**: Inter (Google Fonts) - clean, modern sans-serif
- Headings: 600-700 weight
- Body: 400-500 weight
- UI Elements: 500 weight
**Secondary**: JetBrains Mono for numbers, credits, phone numbers

### C. Layout System
**Tailwind Spacing Units**: Consistent use of 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, m-2
- Standard spacing: p-4, gap-4
- Section spacing: py-8, my-12
- Large spacing: py-16

### D. Component Library

**Navigation**:
- Sticky header with operator logos
- Hamburger menu for mobile
- Profile dropdown with blur backdrop

**Product Cards**:
- Rounded corners (rounded-lg)
- Subtle border with operator accent colors
- Price prominence with credit conversion
- Hover elevation effects

**Forms & Inputs**:
- Dark theme consistent styling
- Floating labels for payment forms
- Upload areas for payment proofs with drag-drop styling

**Admin Panel**:
- Sidebar navigation with role-based visibility
- Data tables with pagination
- Status badges for approvals (pending, approved, rejected)

**Credit System UI**:
- Balance display with Myanmar Kyat ↔ Credit conversion
- Payment method selection cards (K Pay, Wave Pay)
- Progress indicators for approval workflow

### E. Key Interactions

**Product Flow**:
1. Operator selection with large branded cards
2. Category filtering with pill-style buttons
3. Product grid with pricing in both MMK and credits
4. Phone number input with Myanmar format validation
5. Order confirmation modal with cost breakdown

**Credit Purchase**:
1. Amount selection (preset + custom options)
2. Payment method selection
3. Proof upload with preview
4. Pending approval status display

**Admin Dashboard**:
- Toggle switches for user management
- Inline editing for product details
- Bulk approval actions
- Real-time status updates

### Images Section
**No Large Hero Image**: The design focuses on functional navigation rather than marketing imagery.

**Required Images**:
- Operator logos (Atom, MPT, Mytel, Ooredoo) as SVGs
- Payment method icons (K Pay, Wave Pay)
- Product category icons (Data, Minutes, Points, etc.)
- Status indicator icons (pending, approved, declined)
- Profile placeholder avatars

**Image Placement**:
- Operator cards: Logo + gradient overlay
- Product cards: Small category icons
- Payment proofs: User-uploaded screenshots in modal previews
- Admin panel: Status badges and user avatars

This design prioritizes functionality while maintaining visual appeal appropriate for Myanmar's telecom market, ensuring seamless user experience across the complex credit and approval workflows.