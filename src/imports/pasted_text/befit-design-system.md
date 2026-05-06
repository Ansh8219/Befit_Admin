# BE.FIT by Maulee World - Complete Design System

## 🎨 Brand Identity

### Logo & Branding
- **Brand Name**: MAULEE WORLD
- **Product Name**: BE.FIT
- **Tagline**: Premium Sports Community Platform
- **Super Admin Portal**: Corporate & Community Management System
- **Corporate Admin Portal**: Company Booking Management System

---

## 🌈 Color System

### Primary Brand Colors

#### Orange Gradient (Primary Accent)
```
Primary Orange: #FF6B35
Hover Orange: #FF8555
Light Orange: #FF5520 (light mode hover)

Gradient:
linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)
```

**Usage:**
- Primary buttons
- Active navigation items
- Important CTAs
- Hover effects on cards
- Revenue/KPI highlights
- Links and interactive elements

#### Green (BE.FIT Socials - Community Theme)
```
Primary Green: #2E7D32
Success Green: #22C55E
Light Green Background: rgba(46, 125, 50, 0.1)
Green Border: rgba(46, 125, 50, 0.3)
```

**Usage:**
- BE.FIT Socials module only
- Community-related features
- Success states
- Active subscriptions
- Positive metrics

---

## 🎭 Dark Theme Colors

### Background Colors
```css
--bg-primary: #000000        /* Pure black - Page background */
--bg-secondary: #050505      /* Very dark grey - Input fields */
--bg-elevated: #0A0A0A       /* Darker grey - Cards, modals */
--bg-hover: rgba(255, 255, 255, 0.03)  /* Hover states */
--sidebar-bg: #000000        /* Sidebar background */
--card-bg: #0A0A0A          /* Card background */
```

### Text Colors
```css
--text-primary: #FFFFFF      /* Primary text - Headings, important text */
--text-secondary: #B8B8B8    /* Secondary text - Descriptions, labels */
--text-tertiary: #7A7A7A     /* Tertiary text - Hints, disabled text */
```

### Border Colors
```css
--border-color: rgba(255, 255, 255, 0.08)   /* Default borders */
--border-hover: rgba(255, 255, 255, 0.15)   /* Hover borders */
```

### Orange Accent (Dark Mode)
```css
--accent-gold: #FF6B35                      /* Primary orange */
--accent-gold-hover: #FF8555                /* Hover orange */
--accent-gold-light: rgba(255, 107, 53, 0.15)  /* Light background */
--gradient-primary: linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)
--gradient-card: linear-gradient(135deg, rgba(255, 107, 53, 0.08) 0%, rgba(255, 133, 85, 0.03) 100%)
```

### Status Colors (Dark Mode)
```css
/* Success */
--success: #2E7D32
--success-light: rgba(46, 125, 50, 0.1)

/* Warning */
--warning: #F9A825
--warning-light: rgba(249, 168, 37, 0.1)

/* Danger/Error */
--danger: #C62828
--danger-light: rgba(198, 40, 40, 0.1)

/* Inactive/Disabled */
Inactive Grey: #A0A0A0
Inactive Background: rgba(160, 160, 160, 0.1)
Inactive Border: rgba(160, 160, 160, 0.2)
```

### Shadows (Dark Mode)
```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.4)
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.6)
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.8)
--shadow-gold: 0 4px 20px rgba(255, 107, 53, 0.25)
```

### Page Background Gradient (Dark Mode)
```css
background: radial-gradient(ellipse at top, rgba(255, 107, 53, 0.08) 0%, #000000 40%);
```

---

## ☀️ Light Theme Colors

### Background Colors
```css
--bg-primary: #FFFFFF        /* White - Page background */
--bg-secondary: #F8F8F8      /* Light grey - Input fields */
--bg-elevated: #FFFFFF       /* White - Cards, modals */
--bg-hover: rgba(0, 0, 0, 0.04)  /* Hover states */
--sidebar-bg: #FFFFFF        /* Sidebar background */
--card-bg: #FFFFFF          /* Card background */
```

### Text Colors
```css
--text-primary: #000000      /* Black - Headings, important text */
--text-secondary: #5A5A5A    /* Dark grey - Descriptions, labels */
--text-tertiary: #8A8A8A     /* Medium grey - Hints, disabled text */
```

### Border Colors
```css
--border-color: rgba(0, 0, 0, 0.12)   /* Default borders */
--border-hover: rgba(0, 0, 0, 0.2)    /* Hover borders */
```

### Orange Accent (Light Mode)
```css
--accent-gold: #FF6B35                      /* Primary orange */
--accent-gold-hover: #FF5520                /* Darker hover orange */
--accent-gold-light: rgba(255, 107, 53, 0.1)   /* Light background */
--gradient-primary: linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)
--gradient-card: linear-gradient(135deg, rgba(255, 107, 53, 0.05) 0%, rgba(255, 133, 85, 0.02) 100%)
```

### Status Colors (Light Mode)
```css
/* Success */
--success: #2E7D32
--success-light: rgba(46, 125, 50, 0.1)

/* Warning */
--warning: #F9A825
--warning-light: rgba(249, 168, 37, 0.1)

/* Danger/Error */
--danger: #C62828
--danger-light: rgba(198, 40, 40, 0.1)

/* Same as dark mode */
```

### Shadows (Light Mode)
```css
--shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.06)
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.08)
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.12)
--shadow-gold: 0 4px 20px rgba(255, 107, 53, 0.2)
```

### Page Background Gradient (Light Mode)
```css
background: radial-gradient(ellipse at top, rgba(255, 107, 53, 0.05) 0%, #FFFFFF 50%);
```

---

## 📐 Typography System

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

### Font Sizes (Do NOT use Tailwind text-* classes)
```
Heading 1: 2.5rem (40px)
Heading 2: 2rem (32px)
Heading 3: 1.5rem (24px)
Heading 4: 1.25rem (20px)
Body Large: 1rem (16px)
Body: 0.875rem (14px)
Small: 0.75rem (12px)
Tiny: 0.625rem (10px)
```

### Font Weights
```
Regular: 400
Medium: 500
Semibold: 600
Bold: 700
Extrabold: 800
```

### Line Heights
```
Tight: 1.25
Normal: 1.5
Relaxed: 1.75
```

---

## 🧩 Component Styles

### Glass Card (Premium Card Style)

#### Dark Mode
```css
.glass-card {
  background: #0A0A0A;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.8);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.glass-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(135deg, #FF6B35 0%, #FF8555 100%);
  opacity: 0;
  transition: opacity 0.3s;
}

.glass-card:hover::before {
  opacity: 0.8;
}

.glass-card:hover {
  border-color: rgba(255, 107, 53, 0.4);
  box-shadow: 0 8px 32px rgba(255, 107, 53, 0.2), 0 0 60px rgba(255, 107, 53, 0.08);
  transform: translateY(-2px);
}
```

#### Light Mode
```css
.glass-card {
  background: #FFFFFF;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 16px;
  backdrop-filter: blur(20px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.glass-card::before {
  /* Same gradient top border */
  opacity: 0;
}

.glass-card:hover::before {
  opacity: 1;
}

.glass-card:hover {
  border-color: rgba(255, 107, 53, 0.3);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08), 0 0 40px rgba(255, 107, 53, 0.08);
  transform: translateY(-2px);
}
```

---

### Primary Button (Orange Gradient)

```css
.btn-gold {
  background: linear-gradient(135deg, #FF6B35 0%, #FF8555 100%);
  color: #FFFFFF;
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  box-shadow: 0 4px 20px rgba(255, 107, 53, 0.25);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-gold:hover {
  box-shadow: 0 6px 24px rgba(255, 107, 53, 0.4), 0 0 40px rgba(255, 107, 53, 0.2);
  transform: translateY(-2px);
}

.btn-gold:active {
  transform: scale(0.98);
}
```

---

### Secondary Button

```css
.btn-secondary {
  background: rgba(255, 107, 53, 0.1);
  color: #FF6B35;
  padding: 12px 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 107, 53, 0.2);
  font-weight: 600;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background: rgba(255, 107, 53, 0.15);
  border-color: rgba(255, 107, 53, 0.3);
}
```

---

### Input Fields

```css
.input-premium {
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 14px 16px;
  border-radius: 12px;
  transition: all 0.2s;
}

.input-premium::placeholder {
  color: var(--text-secondary);
}

.input-premium:focus {
  outline: none;
  border-color: #FF6B35;
  box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.15);
}

.input-premium:hover:not(:focus) {
  border-color: var(--border-hover);
}
```

---

### Status Badges

#### Active/Published
```css
background: rgba(34, 197, 94, 0.1);
color: #22C55E;
border: 1px solid rgba(34, 197, 94, 0.2);
padding: 4px 12px;
border-radius: 12px;
font-size: 12px;
font-weight: 600;
```

#### Inactive/Draft
```css
background: rgba(160, 160, 160, 0.1);
color: #A0A0A0;
border: 1px solid rgba(160, 160, 160, 0.2);
```

#### Expired/Error
```css
background: rgba(239, 68, 68, 0.1);
color: #EF4444;
border: 1px solid rgba(239, 68, 68, 0.2);
```

#### Pending/Warning
```css
background: rgba(249, 168, 37, 0.1);
color: #F9A825;
border: 1px solid rgba(249, 168, 37, 0.2);
```

---

### KPI Cards (Left Border Accent)

```css
.kpi-card {
  background: var(--bg-elevated);
  border: 1px solid var(--border-color);
  border-left: 4px solid #FF6B35;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s;
}

.kpi-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-4px);
  border-left-width: 6px;
}
```

---

### Sidebar Navigation

#### Container
```css
width: 260px; /* Expanded */
width: 80px;  /* Collapsed */
background: var(--sidebar-bg);
border-right: 1px solid var(--border-color);
transition: width 0.3s;
```

#### Navigation Item (Inactive)
```css
background: transparent;
color: var(--text-secondary);
padding: 12px 16px;
border-radius: 12px;
font-weight: 500;
transition: all 0.2s;
```

#### Navigation Item (Active)
```css
background: rgba(255, 107, 53, 0.15);
color: #FF6B35;
font-weight: 600;
border-radius: 12px;
```

#### Navigation Item (Hover)
```css
background: var(--bg-hover);
```

---

## 📏 Spacing System

### Padding/Margin Scale
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
```

### Component Spacing
```
Card Padding: 24px (1.5rem)
Modal Padding: 32px (2rem)
Page Padding: 32px (2rem)
Section Gap: 24px (1.5rem)
Grid Gap: 24px (1.5rem)
```

---

## 🎯 Border Radius System

```
Small: 8px    /* Badges, small buttons */
Medium: 12px  /* Inputs, buttons, navigation items */
Large: 16px   /* Cards, modals */
XL: 20px      /* Feature cards, hero sections */
Round: 50%    /* Avatars, circular buttons */
```

---

## 📊 Chart Colors

### Primary Chart Colors
```
Orange: #FF6B35      /* Revenue, main metrics */
Green: #2E7D32       /* Success, growth */
Blue: #3B82F6        /* Secondary metrics */
Purple: #9333EA      /* Tertiary metrics */
Yellow: #F59E0B      /* Warnings, highlights */
Red: #EF4444         /* Errors, declines */
```

### Chart Gradients
```
Orange Gradient: #FF6B35 → #FF8555
Green Gradient: #2E7D32 → #22C55E
Blue Gradient: #3B82F6 → #60A5FA
```

---

## 🎨 Icon System

### Icon Library
**Lucide React** - All icons from lucide-react package

### Icon Sizes
```
Small: 16px
Medium: 20px
Large: 24px
XL: 32px
```

### Icon Colors
```
Primary: var(--text-primary)
Secondary: var(--text-secondary)
Tertiary: var(--text-tertiary)
Accent: #FF6B35
Success: #22C55E
Error: #EF4444
```

---

## 🔲 Module Color Coding

### Corporate Booking System
**Primary Color**: Orange (#FF6B35)
- Dashboard
- Companies
- Venues
- Sports
- Schedules
- Bookings
- Users
- Invoices
- Reports

### BE.FIT Socials (Community)
**Primary Color**: Green (#2E7D32)
- Socials Dashboard
- Manage Socials
- Plans Manager
- Payment Tracking

**Visual Indicator**: Left border accent in green

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 639px) { }

/* Tablet */
@media (min-width: 640px) and (max-width: 1023px) { }

/* Desktop */
@media (min-width: 1024px) { }

/* Large Desktop */
@media (min-width: 1280px) { }
```

---

## ⚡ Animation & Transitions

### Standard Transitions
```css
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

### Hover Effects
```css
transform: translateY(-2px);  /* Lift up */
transform: translateY(-4px);  /* Stronger lift */
transform: scale(1.05);       /* Scale up */
```

### Fade In Animation
```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 🎯 Usage Rules

### DO's ✅
- Use CSS variables for all colors
- Maintain 4px spacing increments
- Use orange gradient for primary actions
- Use green only for BE.FIT Socials module
- Add hover states to all interactive elements
- Use glass card style for all content containers
- Maintain consistent border radius (12px-16px)
- Use proper text hierarchy (primary, secondary, tertiary)

### DON'Ts ❌
- Don't use hardcoded color values
- Don't mix green in corporate module (orange only)
- Don't use Tailwind text-* classes for font sizes
- Don't create buttons without hover states
- Don't use box-shadows inconsistently
- Don't ignore dark/light mode variations
- Don't use colors outside the defined palette

---

## 🎨 Figma Color Variables Setup

### Create These Color Styles in Figma:

#### Backgrounds (Dark)
- bg-primary-dark: #000000
- bg-secondary-dark: #050505
- bg-elevated-dark: #0A0A0A
- bg-hover-dark: rgba(255, 255, 255, 0.03)

#### Backgrounds (Light)
- bg-primary-light: #FFFFFF
- bg-secondary-light: #F8F8F8
- bg-elevated-light: #FFFFFF
- bg-hover-light: rgba(0, 0, 0, 0.04)

#### Text (Dark)
- text-primary-dark: #FFFFFF
- text-secondary-dark: #B8B8B8
- text-tertiary-dark: #7A7A7A

#### Text (Light)
- text-primary-light: #000000
- text-secondary-light: #5A5A5A
- text-tertiary-light: #8A8A8A

#### Accent
- accent-orange: #FF6B35
- accent-orange-hover: #FF8555
- accent-green: #2E7D32
- success: #22C55E
- warning: #F9A825
- danger: #EF4444

#### Borders (Dark)
- border-dark: rgba(255, 255, 255, 0.08)
- border-hover-dark: rgba(255, 255, 255, 0.15)

#### Borders (Light)
- border-light: rgba(0, 0, 0, 0.12)
- border-hover-light: rgba(0, 0, 0, 0.2)

---

## 📦 Export Settings for Figma

### Card/Component Shadows
```
Dark Mode Shadow: 0 4px 16px rgba(0, 0, 0, 0.8)
Light Mode Shadow: 0 2px 8px rgba(0, 0, 0, 0.06)
Gold Glow Shadow: 0 4px 20px rgba(255, 107, 53, 0.25)
```

### Border Radius Presets
```
Small: 8px
Medium: 12px
Large: 16px
XL: 20px
```

### Effect Styles
- Glass blur: 20px
- Hover lift: 2px up
- Strong hover lift: 4px up

---

## 🔄 Corporate Admin vs Super Admin

**SAME COLOR THEME** - No difference in colors

**Differences:**
- **Super Admin**: Full access to all modules (Corporate + Socials)
- **Corporate Admin**: Access only to their company data (no Socials module)

**Visual Treatment**: Identical
- Same orange gradient theme
- Same dark/light modes
- Same component styles
- Same typography
- Same spacing

Only difference is **feature access**, not visual design.

---

This design system ensures complete consistency across all admin interfaces, whether Super Admin or Corporate Admin.
