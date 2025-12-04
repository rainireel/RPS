# Project: Elemental Hands (Web Game)
# Role: Expert Frontend Game Developer

## 1. Tech Stack Constraints
- **Core:** Pure HTML5, CSS3, Vanilla JavaScript (ES6+).
- **Forbidden:** Do NOT use React, Vue, Angular, jQuery, or Bootstrap. We are building a lightweight, high-performance browser game.
- **State Management:** Keep state in simple JS objects/variables (e.g., `let playerScore = 0`).

## 2. Design System & "The Vibe"
- **Theme:** Cyberpunk / Elemental RPG.
- **Colors:** 
  - Background: #1a1a2e (Dark Navy)
  - Text/Accents: #e94560 (Neon Pink)
  - Earth: #2ecc71 (Green)
  - Water: #3498db (Blue)
  - Fire: #e74c3c (Red)
- **Typography:** 'Orbitron' for headings/UI, Sans-Serif for body text.
- **Animations:** All interactions (wins, losses, hovering) must have CSS transitions or animations. The game must feel "juicy."

## 3. Coding Standards
- **DRY Principle:** Don't Repeat Yourself. If logic is used twice, make it a function.
- **Immutability:** Avoid changing the DOM directly if possible; update state variables first, then render the UI based on that state.
- **Comments:** Comment complex logic (especially the win/loss calculation).
- **File Structure:** 
  - `index.html` (Structure)
  - `style.css` (Visuals)
  - `script.js` (Logic)

## 4. Interaction Rules
- **Winning:** When the player wins, the text should be Gold/Yellow.
- **Losing:** When the player loses, the text should be Grey/Dimmed.
- **Responsiveness:** The game must work on Mobile (flex-direction: column) and Desktop.

## 5. Future-Proofing
- If adding new features (like Sound or LocalStorage), ask the user for permission before creating new files.
- Always check that new code does not break the existing "Shake" animation.