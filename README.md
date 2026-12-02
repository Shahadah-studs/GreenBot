# GreenBot

GreenBot is an interactive virtual robot that lives in the browser. It follows click and keyboard movement, tracks the pointer with animated eyes and a tilting head, switches between idle and walking states, and responds with randomized greeting bubbles.

**Live demo:** [https://shahadah-studs.github.io/GreenBot/](https://shahadah-studs.github.io/GreenBot/) 

## Features

- Click anywhere on the page to send GreenBot to that location
- Move with **WASD** or the **arrow keys**
- Move the mouse to control eye tracking and head tilt
- Click GreenBot to display a random greeting
- Responsive movement constrained to the visible browser window
- Walking, idle, happy, and speech-bubble animations
- Accessible robot control with a keyboard-focusable button and ARIA label

## Demo Controls

| Action | Control |
|---|---|
| Move GreenBot | Click anywhere in the window |
| Walk | Arrow keys or `W`, `A`, `S`, `D` |
| Say hello | Click GreenBot |
| Look around | Move the mouse |

## Built With

- HTML5
- CSS
- TypeScript
- TypeScript Compiler (`tsc`)

## Project Structure

```text
GreenBot/
├── index.html       # Page structure and GreenBot DOM elements
├── style.css        # Robot artwork, layout, and animations
├── app.ts           # Movement, input, tracking, and greeting behavior
├── tsconfig.json    # TypeScript compiler configuration
├── package.json     # Build script and TypeScript dependency
└── dist/
    └── app.js       # Generated browser JavaScript loaded by index.html
```

## Getting Started

### Prerequisites

- A modern web browser
- [Node.js](https://nodejs.org/) and npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Shahadah-studs/GreenBot.git
cd GreenBot
```

Install the development dependency:

```bash
npm install
```

### Build

Compile `app.ts` into `dist/app.js`:

```bash
npm run build
```

The TypeScript configuration uses the `ES2020` module target and enables strict type checking.

### Run Locally

After building, serve the repository with any local static server. For example:

```bash
npx serve .
```

Then open the local URL printed by the server.

You can also open `index.html` in a browser, but a local server is recommended so the page and module script behave consistently.

## How It Works

### Movement

GreenBot has separate current, target, and mouse positions. Clicking updates the target position, while keyboard input adjusts it incrementally. The animation loop moves GreenBot toward the target at a fixed walking speed and updates its DOM position each frame.

### Eye and Head Tracking

The pointer position is compared with GreenBot's location to calculate an angle and distance. Its eyes translate within a limited range, while the head tilts and lifts using clamped values to avoid excessive movement.

### Animation States

The script applies CSS classes based on GreenBot's state:

- `idle` when it reaches its destination
- `walking` while moving
- `happy` after being clicked

The speech bubble appears for two seconds and then hides automatically.

## Deployment

This repository is configured for GitHub Pages and is published from the main project files. Before pushing TypeScript changes, run:

```bash
npm run build
```

Confirm that `dist/app.js` is included in the repository and that `index.html` references:

```html
<script type="module" src="./dist/app.js"></script>
```

## Browser Support

GreenBot works in modern browsers that support:

- ES2020 JavaScript modules
- `requestAnimationFrame`
- CSS custom styling and transforms
- Pointer and keyboard events

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run build`
5. Open a pull request

Please keep changes focused and test movement, tracking, and greeting behavior in a browser after editing.

## License

No license has been added to this repository. All rights are reserved by default. Add a license file if you intend to allow others to use or redistribute the project.
