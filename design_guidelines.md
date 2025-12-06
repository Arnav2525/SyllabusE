# Syllabus Extractor - Design Guidelines

## Design Approach
Reference-based approach inspired by **Notion + Linear** aesthetics with a nostalgic twist, emphasizing clean utility with personality. The design balances modern SaaS polish with subtle retro elements that evoke early 2000s web nostalgia.

## Color Palette
**Primary Colors:**
- Deep Purple: `#6B46C1` (primary accent, headings)
- Electric Blue: `#3B82F6` (interactive elements, links)
- Rich Black: `#0F0F0F` (backgrounds)

**Supporting Colors:**
- Soft Purple: `#8B5CF6` (hover states, gradients)
- Midnight Blue: `#1E293B` (card backgrounds, secondary surfaces)
- Slate Gray: `#64748B` (secondary text)
- Light Gray: `#F1F5F9` (text on dark backgrounds)
- White: `#FFFFFF` (primary text on dark)

## Typography
**Fonts:**
- Primary: Inter or DM Sans (body, UI elements)
- Accent: Space Grotesk or Outfit (headings - nostalgic feel with modern clarity)

**Scale:**
- Hero/H1: 48px, bold, letter-spacing: 0.02em
- H2: 32px, semi-bold, letter-spacing: 0.01em
- H3: 24px, medium, letter-spacing: 0.01em
- Body: 16px, regular, line-height: 1.6
- Small: 14px, regular
- Caption: 12px, medium, uppercase, letter-spacing: 0.05em (for labels)

## Layout System
**Spacing Scale:** Use Tailwind units - 2, 4, 6, 8, 12, 16, 24, 32 (px equivalent)

**Container Structure:**
- Max-width: 1200px for main container
- Main card: Max-width 600px, centered
- Padding: 32px desktop, 16px mobile
- Card border-radius: 16px
- Button border-radius: 12px (rounded, modern)

## Component Library

### Header (Sticky)
- Height: 72px
- Background: Semi-transparent black with backdrop blur
- Logo/Title: "Syllabus Extractor" - 24px, bold, purple gradient text
- Centered alignment

### Main Card
- Background: Midnight blue with subtle gradient overlay
- Box-shadow: Large, soft (0 20px 60px rgba(107, 70, 193, 0.2))
- Border: 1px solid rgba(255, 255, 255, 0.1) (subtle glow effect)
- Padding: 48px desktop, 24px mobile

### Tab Switcher
- Two tabs: "Upload PDF" | "Paste Text"
- Active tab: Purple background, white text
- Inactive tab: Transparent, gray text with hover to soft purple
- Tab height: 48px
- Smooth slide indicator underneath active tab
- Transition: 300ms ease

### Drag-and-Drop Upload Zone
- Height: 240px
- Border: 2px dashed electric blue (changes to solid purple on drag-over)
- Background: Subtle gradient from transparent to very dark purple
- Icon: Large upload cloud icon (64px) in blue
- Text: "Drag & drop your syllabus PDF here" + "or click to browse"
- Hover: Scale 1.01, border glows brighter

### Textarea (Paste Text Mode)
- Min-height: 240px
- Background: Slightly darker midnight blue
- Border: 1px solid rgba(59, 130, 246, 0.3)
- Focus: Border glows blue, subtle shadow
- Padding: 16px
- Font: Monospace for pasted content feel (Courier New or JetBrains Mono)

### Buttons
**Primary (Generate Summary, Download JSON):**
- Background: Purple to blue gradient
- Text: White, 16px, semi-bold
- Padding: 14px 32px
- Hover: Scale 1.02, increased brightness, subtle shadow
- Active: Scale 0.98
- Transition: 200ms ease

**Secondary:**
- Background: Transparent with blue border
- Text: Blue
- Same size and hover behavior

### Accordion Sections (Results)
- Header: Purple text, 20px, with chevron icon
- Background: Dark midnight blue, slightly lighter than card
- Expanded state: Slide down animation (300ms)
- Content padding: 24px
- Divider: 1px solid rgba(255, 255, 255, 0.05)
- Each section shows: Instructor Info, Office Hours, Grading Breakdown, Major Deadlines, Weekly Topics, Course Policies

### Loading Spinner
- Position: Fixed center of viewport
- Background: Semi-transparent black overlay
- Spinner: Animated gradient ring (purple to blue)
- Size: 64px
- Text below: "Extracting syllabus data..." (14px, gray)

### Error Messages
- Background: Dark red with subtle transparency
- Border-left: 4px solid bright red
- Icon: Warning triangle
- Padding: 16px
- Border-radius: 8px

### Footer
- Background: Pure black
- Height: 120px
- Links: About | Privacy | GitHub (14px, blue, hover to purple)
- Centered, spaced with 24px gaps
- Subtle top border: 1px solid rgba(255, 255, 255, 0.05)

## Animations
- Page transitions: Fade in content (400ms)
- Button hovers: Scale 1.02 + brightness increase (200ms)
- Accordion expand/collapse: Slide down/up (300ms ease-in-out)
- Loading spinner: Continuous rotation with gradient shift
- Tab switching: Slide indicator movement (300ms)
- Drag-over state: Pulse glow effect on border

## Nostalgic Elements
- Subtle scanline texture overlay on dark backgrounds (very faint)
- Soft inner glow on active elements (purple/blue)
- Pixel-perfect borders with slight blur for CRT monitor effect
- Monospace font for textarea content
- Gradient text on title (retro web 2.0 aesthetic)

## Images
No hero images required. This is a utility-focused web app centered around the upload card interface. The visual interest comes from the gradient backgrounds, glowing elements, and clean component design.

## Responsive Behavior
- Desktop (1024px+): Full card layout, side-by-side elements where appropriate
- Tablet (768px-1023px): Slightly narrower card, maintain layout
- Mobile (<768px): Stack all elements vertically, reduce padding, maintain core functionality and visual hierarchy