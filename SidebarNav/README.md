# Recurly Sidebar Navigation Component

A dark-themed sidebar navigation component for Recurly, implemented in React with Tailwind CSS based on the Figma design.

## Files

- `SidebarNav.tsx` - Main component file containing all navigation components

## Component Structure

### Main Component
- **SidebarNav** - The main sidebar navigation container

### Sub-components
- **NavIcon** - Icon component for navigation items with support for multiple icon types
- **SubmenuExpandable** - Expandable indicator for submenu items
- **NavSiteSelectorMenu** - Site selector dropdown menu

## Features

- Dark theme (background: #0d0d0b)
- Recurly logo at the top
- Site selector dropdown
- Navigation sections:
  - AI Answers
  - Customers
  - Compass
  - Analytics
  - Payments (with expandable submenu)
  - Revenue Recognition
  - Configuration
  - App Management
  - Integrations
  - Admin
  - Recurly Admin
  - Current Environment

## Usage

```tsx
import SidebarNav from './SidebarNav';

function App() {
  return (
    <div className="h-screen w-[220px]">
      <SidebarNav />
    </div>
  );
}
```

## Requirements

- React 18+
- Tailwind CSS 3+
- TypeScript 4.5+

## CSS Variables

The component uses CSS variables for theming. Define these in your global CSS:

```css
:root {
  /* Colors */
  --background: #0d0d0b;
  --text: #ffffff;
  --fg-inverse: #ffffff;
  --siteselector\/currentsite: #ffffff;
  --siteselector\/chevroncolor: #ccc9b8;
  --siteselector\/border: #55534d;

  /* Typography */
  --font-family-sans-serif: "FT_Polar_Trim:Regular", sans-serif;
  --font-weight-normal: normal;
  --font-size-s: 13px;
  --font-size-xs: 12px;
  --line-height-s: 20px;
  --line-height-xs: 19px;

  /* Spacing */
  --spacing-0: 0px;
  --spacing-2: 4px;
  --spacing-3: 8px;
  --spacing-5: 16px;
  --spacing-6: 24px;

  /* Border Radius */
  --radius-2: 4px;
}
```

## Image Assets

The component references image assets hosted on Figma's servers. These URLs expire after 7 days. For production use, you should:

1. Download the images from the URLs in the component
2. Save them to your project's public/assets directory
3. Update the image constants to reference your local paths

## Customization

### Change Navigation Items

Modify the navigation sections in the main `SidebarNav` component to add/remove items.

### Update Icons

The `NavIcon` component supports these icon types:
- "Admin"
- "Analytics"
- "App Management"
- "Configuration"
- "Customers"
- "Integrations"
- "Rev Rec"
- "Environment"
- "Compass"
- "AI Answers"

### Expandable Sections

To add more expandable sections like the Payments menu, wrap menu items in a `.Nav / Section Links` div structure.

## Notes

- All Figma node IDs are preserved in `data-node-id` attributes for reference
- The component uses Tailwind's arbitrary values for precise spacing
- Font Awesome fonts are referenced for some icons (chevrons, sparkles)
