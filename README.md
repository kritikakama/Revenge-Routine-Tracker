# ⚔️ Revenge Routine Tracker ⚔️

**Turn your daily grind into an 8-bit RPG quest. Defeat the Sloth Ghost and level up your life.**

`RoutineRevenge` is a gamified, 2-month schedule tracker that transforms mundane habits into high-stakes RPG missions. Built with a retro "Neo-brutalist" pixel aesthetic, it helps you stay disciplined by treating your life like a level-up grind.

---

## 🕹️ Game Features

* **Quest-Based Tracking**: Every task is a quest. Completing "Exercise" or "Coding" earns you XP based on difficulty.
* **Hero Progression**: Track your Level and XP. Reach 100 XP to level up your character and evolve your rank.
* **Weekly Boss Fight**: Face the **Sloth Ghost**. The boss has 100 HP, and every completed task throughout the week deals damage. Defeat it by hitting your weekly completion goals.
* **Inventory & Stats**: View your total quests finished and your consistency percentage.
* **Quest Configuration**: A full-featured editor to customize your weekday and weekend "Quest Lines".
* **Save System**: Your hero data and quest progress are automatically saved to your local browser storage.

---

## 🛠️ The Tech Stack

* **Framework**: [Next.js 14](https://nextjs.org/) (App Router).
* **Language**: [TypeScript](https://www.typescriptlang.org/) for type-safe hero data.
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom pixel-shadow themes.
* **Icons**: [Lucide React](https://lucide.dev/) (Sword, Shield, Heart, and more).
* **Date Logic**: [date-fns](https://date-fns.org/).

---

## 🚀 Quick Start

### 1. Requirements

* Node.js (v18 or higher)
* npm or yarn

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/your-username/RoutineRevenge.git

# Enter the project directory
cd RoutineRevenge

# Install the 8-bit engine
npm install

```

### 3. Run the Game

```bash
npm run dev

```

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) to start your journey.

---

## 📁 Project Structure

```text
src/
├── app/              # Next.js App Router (Entry point)
├── components/       # Pixel UI components (BossFight, RoutineEditor, etc.)
├── data/             # Default Quest Lines (Weekday/Weekend)
├── hooks/            # useLocalStorage for persistent saves
├── types/            # TypeScript Interfaces for Tasks and Users
└── Home.tsx          # Main Game Dashboard

```

---

## 🎨 Styling Customization

This project uses **Tailwind v4**'s `@theme` block in `src/app/globals.css` to create the pixelated effect.

```css
@theme inline {
  --shadow-pixel: 4px 4px 0px 0px rgba(0, 0, 0, 1);
  --font-mono: "Press Start 2P", monospace;
  
  --color-background: #F3E8FF; /* Cute Pastel Purple */
  --color-primary: #8B5CF6;    /* Heroic Purple */
}

```

---

## 📜 Quest Log (Current Default)

* **Weekdays**: 12 Quests (Start 6:45 AM - End 12:45 AM).
* **Weekends**: 9 Quests (Deep work and longer sessions).
