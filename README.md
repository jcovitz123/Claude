# Spiers Rd

A text adventure that runs in your browser. You wake up on the floor of a model home in **Spiers Rd**, a brand-new Halcyon Living community outside Calder Falls. The lawns are mowed and the cars sit in the driveways, but nobody is home, and you can't remember how you got there.

Explore the houses, scavenge food and water, survive the nights, and piece the mystery together on your Clue Board.

## How to play

Open `index.html` in any modern browser. There's nothing to install. The game saves automatically every time you change rooms, and there are three manual save slots.

- **Type** commands in plain English: `search the desk`, `break window with brick`, `read diary`, `enter 1234`.
- **Or click** things in the scene, your inventory, exits, and houses on the map.
- **Clue Board:** select two clues and press *Connect* to make deductions.
- **Hint** gives progressively stronger hints for your current goal.
- Type `help` in the game for the full list of commands.

## Current state: Act One

Act One covers eight houses on Spiers Rd. It has survival (food, water, energy, health), a day/night cycle with danger at night, a map that fills in as you explore, a Clue Board with deductions, and several endings, including deaths. Act Two, "The Station," is next.

## ⚠️ Spoilers

`story/` holds the whole mystery: every clue, solution and ending. **Don't open it if you want to play fresh.** The engine in `js/` has no story content.
