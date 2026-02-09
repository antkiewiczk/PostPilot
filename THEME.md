# PostPilot Theme & Design System

## Brand Identity

### Logo
Custom logo featuring an orange gradient circle with a stylized chat/speech bubble icon representing communication and ideas.

### Color Palette

| Name | Color | Usage |
|------|-------|-------|
| Primary | `#E85D04` | Main CTAs, accents, highlights |
| Primary Light | `#F48C06` | Gradients, hover states |
| Primary Dark | `#DC2F02` | Active states, errors |
| Secondary | `#264653` | Hero sections, footers, secondary backgrounds |
| Accent | `#2A9D8F` | Decorative elements, icons |
| Background | `#FAFBFC` | Page backgrounds |
| Surface | `#FFFFFF` | Cards, headers, modals |
| Text Primary | `#1A1A2E` | Headings, primary text |
| Text Secondary | `#4A4A68` | Body text, descriptions |
| Text Muted | `#8888A0` | Placeholders, hints |
| Border | `#E8E8EF` | Borders, dividers |
| Success | `#10B981` | Success states |
| Warning | `#F59E0B` | Warnings, demo mode |

### Typography
- **Font**: Inter (via Next.js Geist font)
- **Style**: Clean, modern, professional
- **Scale**: Modular scale for consistent sizing

### Visual Style
- **Border Radius**: Rounded corners (8px-24px)
- **Shadows**: Subtle, soft shadows for depth
- **Icons**: Lucide React icons
- **Illustrations**: Custom SVG graphics

## Key Messaging

### Value Proposition (PL)
> "Odpowiedz na kilka prostych pytań. My przygotujemy gotowy, ustrukturyzowany plan treści na 3 miesiące."

### Value Proposition (EN)
> "Answer a few simple questions. We'll prepare a complete, structured content plan for 3 months."

### Tone of Voice
- Professional but approachable
- Focus on business value, not technology
- Clear and direct
- Encouraging and supportive

## Component Guidelines

### Buttons
- Primary: Orange gradient background
- Secondary: Dark teal background
- Outline: Transparent with border
- Ghost: Text-only with hover effect

### Cards
- White background
- Subtle border
- Rounded corners (16px)
- Shadow on hover for interactive cards

### Forms
- Clean white inputs
- Orange focus ring
- Error state in red
- Clear labels with good contrast

## Usage

### CSS Custom Properties
```css
:root {
  --color-primary: #E85D04;
  --color-primary-light: #F48C06;
  --color-primary-dark: #DC2F02;
  --color-secondary: #264653;
  --color-accent: #2A9D8F;
  --color-background: #FAFBFC;
  --color-surface: #FFFFFF;
  --color-text-primary: #1A1A2E;
  --color-text-secondary: #4A4A68;
  --color-text-muted: #8888A0;
  --color-border: #E8E8EF;
}
```

### Tailwind Usage
```jsx
<div className="text-[var(--color-primary)] bg-[var(--color-secondary)]">
  Content
</div>
```
