# UI/UX Blueprint

## Principles
- **Clarity first**: single primary action per screen
- **Low friction**: one-handed core flows and obvious controls
- **Progress visibility**: training and export jobs always show status
- **Consistency**: same control patterns across tabs

## Motion Guidelines
- Screen transitions: 220–280ms, ease-out
- Card hover/press: scale to 0.98 with subtle shadow shift
- Long-running jobs: determinate loaders + non-blocking toasts

## Layout Tokens
- Base spacing: 4, 8, 12, 16, 24, 32
- Radius: 12 (cards), 20 (primary CTA)
- Typography scale:
  - Display: 28/34
  - H1: 22/28
  - Body: 16/24
  - Caption: 13/18

## Color Roles
- Primary: action buttons and sliders
- Surface: cards and panels
- Accent: voice waveforms/progress rings
- Success/Warning/Error for model training and export status

## Key Screen Notes

### Home
- Hero card: “Continue project”
- Analytics row: recordings, voice minutes, profiles
- Quick actions: New Script, Train Voice, Start Recording

### Voice Lab
- Voice profile cards with avatar + status badges
- Sample upload dropzone + in-app recorder
- Tuning panel with real-time preview controls

### Teleprompter
- Split mode: editor + live preview
- Scroll speed slider pinned to bottom
- Mirror toggle and theme controls near playback controls

### Recording Studio
- Camera preview with teleprompter overlay
- Start/Stop floating action button
- Audio monitor meter + denoise switch

### Profile/Settings
- Theme mode (light/dark/system)
- Export defaults and storage preferences
- Privacy and voice consent settings
