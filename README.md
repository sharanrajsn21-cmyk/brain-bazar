# Brain Bazar

A market-themed quiz game for Classes 8 to 12. Answer a question correctly and you buy the item. The player with the most valuable basket after 5 minutes wins.

**Play it:** https://brainbazarm.netlify.app/

## Why I built it

Revision is boring when it is only a list of questions. A market gives every question a price, so players choose between an easy ₹40 potato and a hard ₹1,500 fan. That adds strategy to practice.

## How it works

1. Pick your class and enter the bazar.
2. Tap an item. Each one is tied to a subject and a difficulty level.
3. Answer within 15 seconds to add it to your basket.
4. Finish with the highest total.

## Features

- Practice mode against 9 computer rivals
- Multiplayer rooms for 2 to 10 players, joined with a code
- Maths, Science, History, Aptitude and Reasoning questions
- No question repeats within a game until the bank runs out
- Live leaderboard and final podium

## Built with

HTML, CSS and JavaScript, with Firebase Realtime Database for multiplayer. No framework and no build step.

I designed the game and its rules, and wrote the code with AI assistance.

## Run it

Open `index.html` in a browser. Practice mode works straight away.

For multiplayer, create a Firebase project with a Realtime Database, then add your web config to `firebase-config.js`. Set database rules before you share it, because players are not signed in.

## What I would do next

- Add more questions, as some class and subject pairs have only a few
- Delete old rooms automatically
- Check scores on a server, since they are currently trusted from the player's browser
