# The 3D Story Portfolio: Complete Documentation

**Project:** Varshini J's portfolio
**Live site:** <https://varshinijayaprabhu.github.io/>
**Written:** 28 December 2026

This document explains what the site does, how it works, why it was built this way, what went wrong, and how to change it. You do not need to know 3D programming to follow it. New words are explained in the [glossary](#18-glossary).

## Contents

1. [The project in one minute](#1-the-project-in-one-minute)
2. [What a visitor experiences](#2-what-a-visitor-experiences)
3. [Tech stack and why each part was chosen](#3-tech-stack-and-why-each-part-was-chosen)
4. [Folder and file guide](#4-folder-and-file-guide)
5. [The complete technical flow](#5-the-complete-technical-flow)
6. [How the 3D was built](#6-how-the-3d-was-built)
7. [How a scene tells its story](#7-how-a-scene-tells-its-story)
8. [Every place in detail](#8-every-place-in-detail)
9. [The five project planets](#9-the-five-project-planets)
10. [Voice and sound](#10-voice-and-sound)
11. [The feedback form and the resume](#11-the-feedback-form-and-the-resume)
12. [Design and accessibility](#12-design-and-accessibility)
13. [Speed: how the lag was reduced](#13-speed-how-the-lag-was-reduced)
14. [Difficulties, choices and outcomes](#14-difficulties-choices-and-outcomes)
15. [Sources](#15-sources)
16. [Testing](#16-testing)
17. [Running, changing and publishing the site](#17-running-changing-and-publishing-the-site)
18. [Glossary](#18-glossary)
19. [Known limits](#19-known-limits)

---

## 1. The project in one minute

Most portfolios are a page you scroll. This one is a **story you walk through**. The visitor gets lost in a dark forest, is rescued, and arrives at Varshini's home. A small 3D Varshini then shows her certificates, work, projects and education, speaking in Varshini's own voice.

Three versions live on the same site:

| Version | For whom | Address |
|---|---|---|
| **3D story** | Anyone who wants the experience | `#story` |
| **Quick view** | Recruiters with two minutes | `#quick` |
| **Earlier portfolio** | Shown on a tablet inside the story, and still reachable | `#simple` |

**Ideas behind the design**

- **Show, don't list.** A project about air quality is told inside a city whose air becomes clean.
- **Nothing invented.** Numbers and facts come from Varshini's own notebooks, code, certificates and account of her work.
- **The visitor is in charge.** They can pause, skip a line, skip a place, or jump anywhere with the map.
- **No server to run.** The site is only files, so it can be hosted for free.

## 2. What a visitor experiences

```text
First page
 ├── Just the facts ──────────────► Quick view (one page)
 └── Live my story
      Forest → rescue drive → house → puppy → visitors' seat
        → certificate stairs → her room → scooty ride → strange remote
        → PROJECT GALAXY  ◄────────────┐
             ├── choose any planet ────┘ (always returns to the choice)
             ├── Where I studied → black hole → 3 campuses → home
             └── Feedback and resume → home
      Home: greeting → feedback → resume → goodbye
```

From the moment the 3D starts, the **Map** button can take the visitor to any of these places.

| Button | What it does |
|---|---|
| **Pause / Continue** | Stops and restarts her voice and movement. The space bar does the same. |
| **Next** | Skips only the line she is saying now |
| **Skip…** | Skips the whole place |
| **Voice** | Turns speech and sound on or off |
| **Map** | Jumps to any part |

## 3. Tech stack and why each part was chosen

### Languages

| Language | Used for | Why |
|---|---|---|
| **JavaScript (with JSX)** | All site logic, 3D scenes and games | It is the language browsers run, and the original portfolio already used it |
| **CSS** | Layout, colours, small animations | Plain CSS is enough, with no extra library to load |
| **HTML** | The one starting page, `index.html` | Every website needs it |
| **GLSL** | Small programs that run on the graphics chip | Needed for glows, the black hole and similar effects |
| **Python** | Making the voice recordings, on the laptop only | The voice tool is a Python library. No Python runs on this website. |

### Main libraries on the site

| Library | What it does here | Why it was chosen |
|---|---|---|
| **React 19** | Builds the screens: buttons, captions, forms, map | Already used in the portfolio, and good at keeping the screen in step with what is happening |
| **three.js 0.188** | Draws all 3D | The most widely used 3D library for the web. It works directly with the browser's graphics (WebGL). |
| **Vite 7** | Runs the site while developing, and packs it for publishing | Very fast, and splits the site into small files that load only when needed |
| **@fontsource** (Poppins, Playfair Display, Outfit) | The fonts | The fonts are served from this site, so no outside font service is needed |

### Libraries used by the earlier portfolio

| Library | What it does |
|---|---|
| **framer-motion** | Movement when sections appear |

**Listed in `package.json` but not used by the current code:** `react-tsparticles`, `tsparticles`, `lottie-react`, `@emotion/is-prop-valid`, and the image tools `@squoosh/lib`, `vite-plugin-imagemin` and `@vheemstra/vite-plugin-imagemin`. They are left from earlier versions and could be removed in a future clean-up.

### Development tools

| Tool | Use |
|---|---|
| **ESLint** | Finds mistakes in the code |
| **Git and GitHub** | Keeps every version of the code |
| **GitHub Pages** | Hosts the site for free |

### Outside service

| Service | Use |
|---|---|
| **Web3Forms** | Turns a feedback message into an email, because a website made only of files cannot send email itself |

### Browser features used directly

| Feature | Used for |
|---|---|
| **WebGL 2** | 3D drawing. Without it, the visitor gets the quick view. |
| **Web Audio** | All sound effects |
| **Canvas 2D** | Signs, screens, textures and mini-games |
| **`<dialog>`** | The map and game windows, which work with a keyboard |

### Why three.js without "React Three Fiber"

There is a library that lets you write three.js as React components. We used plain three.js instead:

- Each scene is one self-contained piece that React only starts and stops.
- React does not have to do work on every frame.
- There is one library fewer to download.

## 4. Folder and file guide

```text
portfolio/
├── index.html            the starting page
├── DOCUMENTATION.md      this file
├── package.json          list of libraries and commands
├── vite.config.js        how the site is packed
├── .env.local            the feedback key (never uploaded to GitHub)
├── public/               files served as they are: certificates, resume
│   └── world/            small, fast versions used inside the 3D
└── src/
    ├── main.jsx          starts React
    ├── App.jsx           the "stage manager": decides which place is on screen
    ├── ClassicApp.jsx    the earlier portfolio
    ├── components/       sections of the earlier portfolio
    ├── data.js           facts: projects, certificates, education, contact
    ├── start/            first page and quick view
    ├── map/              the map
    ├── intro/            forest, rescue, house, puppy, reading table
    ├── stairs/           certificate staircase
    ├── world/            her room, plus tools shared by every place
    ├── ride/             scooty ride and tech park
    ├── space/            remote, spaceship, galaxy
    ├── planet/           tools shared by the project planets
    ├── carbon/ forecast/ aqi/ mindsafe/ dataguard/    one folder per project
    ├── campus/           black hole, three campuses, home, feedback
    └── voice/            the voice recordings
```

**The same pattern repeats in the 3D folders.** Once you understand one, you understand most of them:

| File | Holds |
|---|---|
| `Something.jsx` | The React part: buttons, captions, order of events |
| `scene.js` | The 3D part: objects, camera, movement |
| `script.js` | The words she says |
| `facts.js` | The real numbers, with a note on where they come from |
| `games.jsx` | The optional games |

**Shared files worth knowing**

| File | Job |
|---|---|
| `world/character.js` | Builds the 3D Varshini and her poses |
| `world/kit.js` | "Building blocks": box, cylinder, ball, sign, picture frame |
| `world/narrate.js` | Shows a line, speaks it, and handles pause and skip |
| `world/voice.js` | Finds and plays the right recording |
| `world/voiceLines.js` | The list of lines and their recording names |
| `planet/stage.js` | Landing, walking, camera and screens for a planet |
| `planet/pace.js` | Lowers the detail on slow computers |

## 5. The complete technical flow

### Step 1: The page opens

`index.html` loads `main.jsx`, which starts `App.jsx`. The 3D code is **not** downloaded yet, so the first page is light.

### Step 2: The address decides what to show

`App.jsx` reads the part of the address after `#`:

- `#quick` opens the quick view.
- `#simple` opens the earlier portfolio.
- A story address, such as `#ride`, opens that place.
- Anything else opens the first page.

If the device cannot draw 3D, story addresses open the quick view instead.

Story addresses: `#story` `#house` `#stairs` `#world` `#ride` `#remote` `#galaxy` `#carbon` `#forecast` `#aqi` `#mindsafe` `#dataguard` `#study` `#home`

### Step 3: One place is loaded at a time

Each place is a separate file, loaded only when needed:

```js
const LOAD = {
  stairs: () => import("./stairs/Stairs"),
  ride: () => import("./ride/Ride"),
  // ...
};
```

`import()` means "download this only when I ask".

### Step 4: Moving between places

1. The current place calls `onDone`.
2. `App.jsx` places the next one behind it, invisible.
3. When its 3D is ready, it calls `onReady`.
4. It fades in, and the old place is removed and its memory freed.

If this takes longer than half a second, the message "Opening the next place…" appears.

The files of the next place are downloaded early. The heavier work of *building* it early happens at only two moments, because it can cause a stutter: while the visitor looks at the remote, and during the black hole.

### Step 5: The galaxy is a hub

`space/Space.jsx` waits for a choice. `App.jsx` remembers which planets were opened and marks them **Visited**. Every planet returns to this choice.

### Step 6: The end

At home, the visitor can send feedback and take the resume. A thank-you page with contact links closes the story.

## 6. How the 3D was built

### No downloaded models

The character, house, scooty, planets and campuses are **made with code** from simple shapes. No 3D model files were bought or downloaded. Reasons:

- Small downloads: a shape is a few numbers, not a large file.
- No licence questions.
- Everything can be changed by editing a number.

### The four things every scene needs

| Part | Everyday meaning |
|---|---|
| **Scene** | The stage |
| **Camera** | The visitor's eyes |
| **Lights** | Sun and lamps |
| **Renderer** | The painter that draws the picture again and again |

### From shapes to objects

An object is a **geometry** (shape) plus a **material** (colour and shine). `world/kit.js` makes this short:

```js
box: (p, w, h, d, m, x, y, z, r = .05) => /* a box with soft corners */
cyl: (p, a, b, h, m, x, y, z)          => /* a cylinder */
ball: (p, r, m, x, y, z)               => /* a ball */
```

A table is one box and four cylinders. Many small parts put together become a scooty or a house.

### The 3D Varshini

`world/character.js` builds her as a stylised doll: black churidar set, beige dupatta with block-print elephants, jhumkas, blue ID lanyard and heeled sandals. Arms, legs and head are separate groups, so they can turn like joints. Her walk, wave, talking and blinking are made by changing those angles a little on every frame.

### Signs, screens and patterns

Text and patterns are drawn on a normal 2D canvas, and that picture is placed on a 3D surface. This is how name boards, project screens and the dupatta print are made.

### Movement

A loop runs for every frame. It measures the time since the last frame, and moves everything by the right amount for that time. This way she walks at the same speed on fast and slow computers.

```js
const loop = (ms) => {
  requestAnimationFrame(loop);                        // ask for the next frame
  const dt = Math.min(0.05, (ms - last) / 1000 * tempo.rate); // time passed
  last = ms;
  step(dt);                                           // move and draw
};
```

`tempo.rate` is normally 1. It becomes 3 after **Next**, so she walks faster to the next point.

### Special effects

| Effect | How |
|---|---|
| Black hole and Milky Way | A detailed picture is painted once by the graphics chip, then reused |
| Glowing edges | A small GLSL program that is brighter where a surface curves away |
| Planet surfaces | Pictures painted once and saved as `globe-*.webp` |
| Crowds of trees, windows or gems | Repeated shapes are joined (merged) or drawn together (instanced) |

### Cleaning up

When a place closes, its shapes, pictures and renderer are removed with `dispose()`. Without this, the browser would slowly run out of memory.

## 7. How a scene tells its story

A place is written almost like a film script, using `async` / `await`. `await` means "wait until this is finished, then go on".

```js
await scene.walkTo(i);        // walk to certificate number i
setAt(i);                     // show its title
await say(FRAMES[i].line);    // say the line, in her voice
```

`narrate.js` gives two tools to every place: `wait` and `say`.

- `say(text)` types the caption, plays the recording and moves her mouth. It finishes when both text and voice are done.
- If **Pause** is pressed, the clock inside `wait` and `say` stops.
- If **Next** is pressed, `skipLine()` stops the current line and lets the story go on.
- If the visitor leaves, a `gone` flag stops the old story quietly, so two stories never talk over each other.

## 8. Every place in detail

### First page (`start/Welcome.jsx`)

Two halves: **Live my story** and **Just the facts**. It was added because recruiters may not have time for a story.

### Quick view (`start/QuickView.jsx`)

Summary, skills, work, projects and education on one page.

### Forest and rescue (`intro/`)

The visitor sees through their own eyes. A phone rings, a caller asks who they are, something comes closer, and an orange rescue car arrives. They catch three fireflies to scare off the danger. The answers only change what the driver says. They are never stored or sent.

A clock then runs from midnight to 6 AM while the sky changes from dark to light. This shows a move from confusion to clarity.

### The house (`intro/heritage.js`, `lounge.js`)

A Karnataka courtyard house (*thotti mane*) with a red-tiled roof, carved pillars, tulsi, pooja room and kitchen. A brown and white puppy greets the visitor and finds them a seat.

On the table:

| Item | Content |
|---|---|
| Small book | Varshini in short |
| Three newspapers | BCA (2021 to 2024), MCA (2024 to 2026), 2026 internships |
| Envelope | The resume, which also downloads |
| Tablet, brought by the puppy | The earlier portfolio |

The newspapers use certificate images only. Personal photos were left out for privacy.

### Certificate stairs (`stairs/`)

Five certificates: KrupaDecon 2023, IEEE ICCCNT 2025 and IJARETY (papers), and Outstanding Cloud 9 Collaborator and Outstanding Teamplayer (awards). They hang in order of date. The first version had 17. It was reduced so visitors reach the important parts sooner.

### Her room (`world/`)

She offers a seat, sits on her swing and tells her professional summary: full stack, data engineering and machine learning.

### Scooty ride (`ride/`)

A ride from Hoodi to the tech park, laid out on real OpenStreetMap streets.

- **Gesix Solutions:** the internship rounds, and the data quality project she led.
- **Bandhan Technologies:** a data platform for AI on Microsoft Fabric, and a full stack app for Synapse to Fabric migration.

### Strange remote and galaxy (`space/`)

A remote with a single button calls a spaceship, which carries them to a galaxy. Each planet is one project, circling a black hole. The visitor chooses which to open, in any order.

### Education (`campus/`)

The black hole leads to a tunnel of books and graduation caps. Bamboo copters and an "Anywhere Door" then take them to:

1. **Ujjval Vidyalaya**, her school
2. **Krupanidhi Degree College**, BCA, CGPA 9.16
3. **CMR Institute of Technology**, MCA, CGPA 9.36

The campuses were modelled from photos and videos of the real places.

### Home

The same house in evening light. She asks for feedback, gives the resume as a gift and says goodbye.

## 9. The five project planets

Each planet explains the problem, why it matters, how the project was built, the tools, what she learned, and links to the code. The world itself *is* the topic.

| Planet | World | What it explains | Helper | Optional games |
|---|---|---|---|---|
| **Carbon Pulse** | A smoky city at dusk | Predicting a vehicle's CO₂ from fuel use and engine size | Meters above vehicles | Guess the CO₂, Clear the air |
| **ForecastIQ** | Floating weather islands | Predicting rain and temperature | Cloud whales | Beat the forecast, Keep the puppy dry |
| **AQI Insight** | A city whose air becomes clean | Turning six pollutants into one air quality score | A penguin | Find the troublemaker, Fly to fresh air |
| **MindSafe** | An evening garden | Hiding hurtful messages and supporting people | A butterfly | Guard the garden, Breathe with the lotus |
| **DataGuard** | A crystal valley | Checking whether data can be trusted | A crystal dragon | Guard the river, What is wrong here? |

**Where the numbers come from**

- **Carbon Pulse:** her own notebook. 1,046 vehicles: 836 to train, 210 to test. Random forest was best, with a score of 0.97.
- **ForecastIQ:** her own notebook. 6,562 weather records from 543 places in India: 5,249 to learn, 1,313 to test. Extra Trees reached 92.99% for rain, and XGBoost 97.72% for temperature type.
- **AQI Insight:** the score tables in her own code, which follow the United States EPA.
- **MindSafe:** the rules in her own hackathon code. It is described as a student project, not a doctor, and Indian helpline numbers are shown.
- **DataGuard:** a real run of the project's code on 12 made-up rows: 8 clean, 4 set aside. It was a team project that she led at Gesix.

Games never start by themselves. While one is open, the story waits.

## 10. Voice and sound

### Voice

Everything the 3D Varshini says is a recording in Varshini's voice.

1. She recorded one voice sample.
2. **Chatterbox**, a free voice tool, ran on the laptop. The sample was not sent to an online voice service.
3. A Python script made one recording for each line, with calm or hurried feeling.
4. Another script compared the recordings with her sample to check the likeness.
5. The recordings were saved as MP3 files in `src/voice/`.

There are 227 recording files. The driver, caller and other characters use a different voice. A name such as `00-stairs-08-ieee.mp3` tells the site which line it belongs to.

Varshini's lines are never spoken by a computer voice: if a recording is missing, that line stays silent. Only the other characters fall back to the browser's voice. The original sample and the voice tool are kept outside this project.

### Sound effects

Footsteps, bark, engine, spaceship and chimes are **created live by the browser** with Web Audio. For example, the bark is a tone that slides up and down through a filter shaped like a mouth. This means there are no sound files to download and no licences to check.

## 11. The feedback form and the resume

### Feedback

```text
Visitor presses "Send to Varshini"
  → send.js sends the message to Web3Forms
  → Web3Forms emails it to Varshini
  → the story continues
If sending fails → the words are kept, and the visitor's own email opens, already written
```

The key is kept in `.env.local`:

```text
VITE_WEB3FORMS_KEY=your-key-here
```

- Git ignores this file, so the key is not saved with the code.
- Vite places the key in the published site when it is built, so a visitor could find it there. This is expected with Web3Forms. The key only allows sending messages to the owner's address.
- **If you build on another computer, create this file there first.** Without it, the form uses the visitor's own email instead.

### Resume

The resume is `public/VARSHINI_RESUME.pdf`. The envelope shows two pictures of its pages. When you replace the PDF, also replace `public/world/resume-1.webp` and `resume-2.webp`.

## 12. Design and accessibility

| Choice | Purpose |
|---|---|
| Dark forest to sunrise to warm home | The colours tell the story before the words do |
| **Playfair Display** for headings, **Poppins** for text | A storybook feeling, with easy reading |
| Purple main buttons, amber Map button | The visitor always finds the next action |
| Small caption at the bottom, choices on the right | The 3D stays visible |
| The scene pauses and darkens at most choices | It is clear that it is the visitor's turn |
| Karnataka house, elephants, tulsi, filter coffee | The site feels like Varshini, not a template |

**For everyone**

- Captions show everything that is spoken.
- The space bar pauses the story, and buttons work from the keyboard.
- Text for screen readers is included beside the 3D.
- If a device asks for less motion, many movements are reduced.
- The layout adapts to phones, tablets and laptops.
- The story pauses when the visitor changes browser tab.

## 13. Speed: how the lag was reduced

After the first release, the 3D felt slow. These are measurements on Varshini's laptop (AMD Radeon 740M):

| | Before | After |
|---|---|---|
| Stairs | 27 frames a second | 41 |
| Scooty ride | 24 frames a second | 39 |
| Longest freeze, stairs | 350 ms | 100 ms |
| Longest freeze, ride | 617 ms | 133 ms |

**What was changed**

1. **Fewer dots to draw.** High-resolution screens draw at most 1.5 times the normal sharpness, instead of 2.
2. **It adapts.** `pace.js` measures the speed. If it is slow, it lowers the sharpness, then redraws shadows only on every third frame.
3. **No building in the background.** The next place is no longer built while the current one plays.
4. **Planets painted in advance.** Painting them on each visit caused a wait of about 9 seconds. They are now saved pictures.
5. **Load only what is needed.** Each place is its own download.

## 14. Difficulties, choices and outcomes

| Difficulty | What we chose | Outcome |
|---|---|---|
| Recruiters may not have time for a story | A first page with two paths | A one-page view is one click away |
| The story played by itself, project after project | A galaxy where the visitor picks | Any project, in any order |
| Long explanations | A **Next** button beside **Skip** | One line or a whole place can be skipped |
| The 3D was slow | The changes in section 13 | About 40 frames a second instead of about 25 |
| A blank screen before the galaxy | Saved planet pictures, and preparing it while the visitor looks at the remote | No waiting message in the test |
| A computer voice did not feel personal | Chatterbox with her own sample | Every line of the guide sounds like her |
| Making speech is slow on a laptop without a strong graphics card (about 2 minutes a line) | Record in advance and only remake changed lines | Nothing has to be generated during a visit |
| Preparing the next place cut off the voice, and the story stopped | Only the active place may stop speech | The story continues correctly |
| Feedback emails did not arrive. The first service, FormSubmit, timed out and returned a server error. | Tried opening the visitor's Gmail, then moved to Web3Forms | One click, with email as a backup |
| 17 certificates took too long | Keep only papers and awards | Five certificates |
| The butterfly overlapped Varshini | Keep helpers clear of her path | She stays visible |
| Campuses must look like the real places | Rebuild them from photos and videos | Recognisable gates, boards and buildings |
| Privacy | No personal photos, and no phone number on the site or its resume | Only certificates and work details are shown |
| Written notes and code did not always agree | Trust the actual run of the code | The numbers shown come from real results |

**Ideas that were tried and changed**

- 30 small worlds were built as a tour, then removed because the story already covered them.
- Planets in a straight row became a galaxy around a black hole.
- MindSafe's guardian was first an elephant, then a butterfly.
- Automatic flights between planets were replaced by the visitor's choice.

## 15. Sources

| Source | Used for |
|---|---|
| Varshini's certificates, resume and own account | All personal facts |
| Her GitHub projects and notebooks | Project explanations and numbers |
| Her photos and a video of Ujjval Vidyalaya | The school |
| Krupanidhi campus video, <https://www.youtube.com/watch?v=ZO-ROBwUc3o> | The BCA campus |
| CMRIT campus tour, <https://www.youtube.com/watch?v=udRFbuY4tfQ> | The MCA campus |
| OpenStreetMap, © OpenStreetMap contributors, ODbL | Streets and buildings of the ride |
| three.js, <https://threejs.org/> | 3D library |
| Chatterbox, <https://github.com/resemble-ai/chatterbox> | Voice recordings |
| Web3Forms, <https://web3forms.com/> | Feedback emails |
| Devicon | Skill icons in the earlier portfolio |

The photos and videos were used only as a reference for building the campuses. The bamboo copter and Anywhere Door are inspired by gadgets from the *Doraemon* stories and were modelled from scratch.

**How it was made:** Varshini directed the story, design and content, and approved the changes. The 3D version was coded with the help of Claude, an AI assistant by Anthropic. `PROCESS.md` describes the use of Gemini for the first version. The projects, certificates and research shown are her own work, or team work where stated.

## 16. Testing

A real browser was controlled by small scripts that pressed buttons like a visitor. They checked that:

- every place opens without errors or missing files
- the story reaches the end, with and without sound
- the correct recording plays on every stair stop, with no computer voice
- **Next**, **Skip**, the map and the project choice work
- the feedback form handles success, failure and an empty message
- buttons fit on laptop, phone and sideways phone screens
- all files on the live site match the tested version

These scripts are not part of this project folder. Phone checks used phone screen sizes in a desktop browser, not a real phone.

## 17. Running, changing and publishing the site

### Run it on a laptop

You need Node.js.

```bash
npm install
npm run dev
```

Then open the address it shows, normally <http://localhost:5173/>.

### Common changes

| To change | Edit |
|---|---|
| Projects, education, contact, certificates | `src/data.js` |
| Certificates on the stairs | `src/stairs/frames.js` |
| Quick view text | `src/start/facts.js` |
| Work story | `src/ride/script.js` |
| What a planet says | `script.js` in that project's folder |
| Places on the map | `src/map/StoryMap.jsx` |
| Colours of common buttons and captions | `src/world/world.css` |

**Important:** if you change words she speaks, the old recording no longer matches and that line becomes silent. The caption still appears. Make a new recording and give it the name listed in `src/world/voiceLines.js`.

### Branches

| Branch | Holds |
|---|---|
| `source` | The working code |
| `main` | The same code, shown first on GitHub |
| `gh-pages` | The finished site that visitors see |

Never put the finished site on `main`, because that would replace the code.

### Publish

The `deploy` command needs a small tool called `gh-pages`, which is **not** in this project yet. Install it once:

```bash
npm install --save-dev gh-pages
```

Then, each time you want to publish (on Windows):

```bash
npm run deploy
```

This builds the site into the `dist` folder and sends it to the `gh-pages` branch. Check that `.env.local` exists first, or the feedback button will fall back to the visitor's own email. The releases of 28 December 2026 were sent to that branch directly with Git, without this tool.

Wait about a minute, then refresh the live site with **Ctrl + F5**.

## 18. Glossary

| Word | Meaning |
|---|---|
| **Component** | A reusable piece of screen in React |
| **Frame** | One picture of a moving scene. More frames a second look smoother. |
| **Geometry** | The shape of a 3D object |
| **Material** | The colour and shine of a 3D object |
| **Texture** | A picture placed on a 3D surface |
| **Shader / GLSL** | A small program that runs on the graphics chip |
| **WebGL** | The browser feature that draws 3D |
| **Build** | Packing the code into small, fast files |
| **Static site** | A site made only of files, with no server program |
| **Hash** | The part of an address after `#` |
| **Lazy loading** | Downloading something only when it is needed |

## 19. Known limits

- 3D needs a reasonably modern device. Older ones will show less detail.
- Going straight to "Feedback and resume" can take several seconds the first time, because that world is large.
- The site has not been tested on a wide range of real phones.
- AQI Insight and MindSafe have no public live page, so their planets link to the code.
- The earlier portfolio and the quick view still count all 17 certificates. Only the stairs show five.
- The older `README.md` and `PROCESS.md` describe the first version of the portfolio. For the 3D version, use this document.
