import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Search, Shuffle, Check, RotateCcw, Plus, X, ChevronLeft, ChevronRight,
  Brain, Code2, Sparkles, GraduationCap, ListChecks, Eye, RefreshCw, CornerDownLeft
} from "lucide-react";

/* ============================================================================
   FLASHLAB — Frontend & Design Developer Study Deck
   One shuffled card at a time · next / previous · mark off what you know.
   Grayscale + electric blue · glassmorphism · motion.
   Drop into a Vite app as src/App.jsx (see storage note at the bottom).
============================================================================ */

/* ----------------------------- CONCEPT CARDS ------------------------------ */
/* Answers written plain and simple, like explaining it to a friend. */
const CONCEPTS = [
  // JavaScript
  { id: "js1", cat: "JavaScript", level: 1, q: "What is JavaScript and where does it run?", a: "It's the code that makes a website actually do stuff, like buttons that work or things that move. It runs in your browser, and it can also run on a server with Node.js." },
  { id: "js2", cat: "JavaScript", level: 1, q: "var vs let vs const?", a: "Use const for things that won't change. Use let for things that will change. var is the old way and acts weird with scope, so most people skip it now." },
  { id: "js3", cat: "JavaScript", level: 1, q: "Name the main data types in JavaScript.", a: "Number, string (text), boolean (true or false), null, undefined, object, symbol, and bigint." },
  { id: "js4", cat: "JavaScript", level: 2, q: "What is an arrow function?", a: "It's a shorter way to write a function using =>. The handy part is it doesn't make its own 'this', it just borrows 'this' from the code around it." },
  { id: "js5", cat: "JavaScript", level: 2, q: "What is hoisting?", a: "Before your code runs, JS pulls the variable and function names up to the top. Just the names move up, not the values you give them." },
  { id: "js6", cat: "JavaScript", level: 2, q: "What is a Promise?", a: "Think of it like an IOU for something that takes time, like loading data. It can be waiting (pending), worked out (fulfilled), or failed (rejected)." },
  { id: "js7", cat: "JavaScript", level: 2, q: "== vs ===?", a: "== checks if two things are kind of equal and will change their type to match. === checks if they're really the same with no type changing. Use === to stay safe." },
  { id: "js8", cat: "JavaScript", level: 2, q: "What is destructuring?", a: "It's a quick way to grab values out of an array or object and drop them straight into variables.", code: "const { name, age } = person;\nconst [first, second] = arr;" },
  { id: "js9", cat: "JavaScript", level: 2, q: "What is event delegation?", a: "Instead of putting a click on every single button, you put one listener on the parent. Then you check what got clicked. Way less code to manage." },
  { id: "js10", cat: "JavaScript", level: 3, q: "What is a closure?", a: "It's a function that still remembers the variables around it, even after the outer function already finished. It kind of keeps a little memory." },
  { id: "js11", cat: "JavaScript", level: 3, q: "What is the event loop?", a: "It's the thing that decides what code runs and when. It keeps the page from freezing while it waits on stuff like timers or data coming back." },
  { id: "js12", cat: "JavaScript", level: 3, q: "How does the 'this' keyword work?", a: "'this' is whatever object is calling the function. But in arrow functions, 'this' just comes from the code around it instead." },
  { id: "js13", cat: "JavaScript", level: 3, q: "What is prototypal inheritance?", a: "Objects can borrow stuff from another object called their prototype. That's how objects share the same methods without copying them over and over." },
  { id: "js14", cat: "JavaScript", level: 3, q: "Debounce vs throttle?", a: "Debounce waits until you STOP doing something before it runs, like waiting til you finish typing. Throttle just limits it to once every set amount of time." },
  { id: "js15", cat: "JavaScript", level: 3, q: "How do you handle errors with async/await?", a: "Put your await code inside a try block and catch the error if it goes wrong. For fetch, also check that res.ok is true before using the data." },
  { id: "js16", cat: "JavaScript", level: 4, q: "What is memoization?", a: "It just means saving the answer so you don't have to do the same hard math again. Same input, same saved answer, way faster." },
  { id: "js17", cat: "JavaScript", level: 4, q: "Promise.all vs Promise.allSettled?", a: "Promise.all quits if even one of them fails. allSettled waits for all of them and tells you how each one went, win or lose." },
  { id: "js18", cat: "JavaScript", level: 5, q: "Microtasks vs macrotasks?", a: "Microtasks like Promise.then run right after the current code, before the screen updates. Macrotasks like setTimeout run later in the loop." },
  { id: "js19", cat: "JavaScript", level: 5, q: "What is a generator?", a: "It's a special function that can pause in the middle with 'yield' and pick back up later. Good for handing out stuff one piece at a time." },
  { id: "js20", cat: "JavaScript", level: 2, q: "What are ES modules?", a: "They're files that share code using import and export. So you can split your code up and reuse it instead of cramming it all in one file." },
  { id: "js21", cat: "JavaScript", level: 2, q: "What do map, filter, and reduce do?", a: "map makes a new array by changing each item. filter keeps only the items that pass a test. reduce squishes the whole array down into one value." },
  { id: "js22", cat: "JavaScript", level: 2, q: "What does the spread/rest (...) operator do?", a: "Spread (...) opens up an array or object so you can copy it or join it. Rest (...) does the opposite and gathers a bunch of stuff into one array." },
  { id: "js23", cat: "JavaScript", level: 2, q: "What are template literals?", a: "They're strings you write with backtick marks. You can drop variables right inside using ${ } and write across more than one line." },
  { id: "js24", cat: "JavaScript", level: 1, q: "null vs undefined?", a: "undefined means a variable exists but has no value yet. null means you set it to empty on purpose. Both are 'nothing' but for different reasons." },
  { id: "js25", cat: "JavaScript", level: 2, q: "What are truthy and falsy values?", a: "Some values count as false even though they aren't the word false, like 0, empty string, null, undefined, and NaN. Everything else counts as true." },
  { id: "js26", cat: "JavaScript", level: 3, q: "What is optional chaining (?.)?", a: "You use ?. to reach deep into an object without crashing if a part is missing. Instead of an error, you just get undefined." },
  { id: "js27", cat: "JavaScript", level: 2, q: "What is JSON?", a: "It's a text way to store and send data that looks like a JS object. JSON.stringify turns data into text, and JSON.parse turns it back into data." },

  // CSS
  { id: "css1", cat: "CSS", level: 1, q: "What is the box model?", a: "Every element is like a box with 4 parts: the content in the middle, padding around it, then a border, then margin on the outside." },
  { id: "css2", cat: "CSS", level: 1, q: "What is Flexbox?", a: "It lines stuff up in one direction, a row or a column, and makes it easy to space things out and center them." },
  { id: "css3", cat: "CSS", level: 2, q: "What is CSS Grid?", a: "It lets you build layouts with rows AND columns at the same time, like a real grid. It's great for laying out a whole page." },
  { id: "css4", cat: "CSS", level: 2, q: "When do you use Grid vs Flexbox?", a: "Use Grid when you need rows and columns together (2D). Use Flexbox when it's just one row or one column (1D)." },
  { id: "css5", cat: "CSS", level: 2, q: "What is specificity?", a: "It's how CSS picks a winner when two rules fight over the same thing. Power order: inline styles beat IDs, IDs beat classes, classes beat plain tags." },
  { id: "css6", cat: "CSS", level: 2, q: "What is the cascade?", a: "When lots of rules apply, the cascade decides which one wins. It checks importance first, then specificity, then whichever rule comes last." },
  { id: "css7", cat: "CSS", level: 2, q: "How do media queries work?", a: "They let you change styles only at certain screen sizes, like making things smaller on phones. Example: @media (max-width: 600px) { ... }." },
  { id: "css8", cat: "CSS", level: 2, q: "Pseudo-class vs pseudo-element?", a: "A pseudo-class like :hover styles an element in a certain state. A pseudo-element like ::before lets you add and style extra bits that aren't really in the HTML." },
  { id: "css9", cat: "CSS", level: 2, q: "rem vs em vs px?", a: "px is a fixed size. em is based on the parent's font size. rem is based on the root font size on the html tag. rem is usually the safe pick." },
  { id: "css10", cat: "CSS", level: 2, q: "What are CSS custom properties (variables)?", a: "They're CSS variables. You make one like --main: blue; and use it with var(--main). So you can change a color everywhere at once." },
  { id: "css11", cat: "CSS", level: 2, q: "justify-content vs align-items?", a: "justify-content moves stuff along the main line. align-items moves stuff along the cross line. Use both together to center something." },
  { id: "css12", cat: "CSS", level: 2, q: "What is responsive design?", a: "It's making your site look good on any screen, phone or desktop. You use flexible sizes and media queries, and you start with mobile first." },
  { id: "css13", cat: "CSS", level: 2, q: "What does box-sizing: border-box do?", a: "It makes padding and border count INSIDE the width you set. Without it, padding makes your boxes bigger than you wanted and messes up layouts." },
  { id: "css14", cat: "CSS", level: 2, q: "What do the CSS position values do?", a: "static is the default. relative nudges it from its spot. absolute places it inside a parent. fixed sticks it to the screen. sticky sticks it once you scroll past." },
  { id: "css15", cat: "CSS", level: 2, q: "display: block vs inline vs inline-block?", a: "block takes the whole line, like a div. inline sits in the text and ignores width, like a span. inline-block sits inline but you can still set its width and height." },
  { id: "css16", cat: "CSS", level: 2, q: "Transitions vs animations?", a: "A transition smoothly changes one thing from A to B, like on hover. An animation with @keyframes can run a whole multi-step sequence." },
  { id: "css17", cat: "CSS", level: 4, q: "Reflow vs repaint?", a: "Reflow is the browser figuring out the layout all over again, which is slow. Repaint is just redrawing looks like color. Reflow costs way more, so don't cause a bunch of them." },
  { id: "css18", cat: "CSS", level: 4, q: "What is layout thrashing?", a: "It's when your code keeps reading the layout and then changing it over and over, which makes the browser redo a ton of work. Fix it by reading everything first, then writing." },
  { id: "css19", cat: "CSS", level: 4, q: "What is critical CSS?", a: "It's just the small bit of CSS needed to show the top of the page fast. People put it right in the HTML so the page looks ready sooner." },

  // HTML / Accessibility
  { id: "h1", cat: "HTML / A11y", level: 1, q: "What is HTML?", a: "It's the language that builds the structure of a web page, like the headings, paragraphs, links, and images. CSS makes it pretty and JS makes it work." },
  { id: "h2", cat: "HTML / A11y", level: 1, q: "Why use semantic HTML?", a: "It means using tags that say what they are, like header, nav, main, and footer. It helps screen readers and Google actually understand your page." },
  { id: "h3", cat: "HTML / A11y", level: 1, q: "What does the alt attribute do?", a: "alt is the text that describes a picture. Screen readers read it out loud, and it also shows up if the image can't load." },
  { id: "h4", cat: "HTML / A11y", level: 2, q: "How do you build accessible forms?", a: "Give every input a label so people know what it's for. Pick the right input type like email or password. That helps everyone, especially screen reader users." },
  { id: "h5", cat: "HTML / A11y", level: 2, q: "What is the meta viewport tag?", a: "It's a tag in the head that tells phones to size the page right. Without it, your site shows up tiny and zoomed out on mobile." },
  { id: "h6", cat: "HTML / A11y", level: 2, q: "What is accessibility (a11y)?", a: "It's building your site so people with disabilities can use it too. Stuff like labels on forms, alt text, good color contrast, and being able to use it with a keyboard." },
  { id: "h7", cat: "HTML / A11y", level: 3, q: "What are ARIA attributes?", a: "ARIA is extra labels you add to tell screen readers what something is or does, like role or aria-label. Use it when plain HTML can't say enough on its own." },
  { id: "h8", cat: "HTML / A11y", level: 3, q: "Can ARIA fix bad HTML semantics?", a: "Not really. ARIA helps, but you should use the right HTML tags first and only reach for ARIA when you really have to." },

  // React
  { id: "r1", cat: "React", level: 1, q: "What is React?", a: "It's a JavaScript tool for building screens out of small reusable pieces called components. You build the page kind of like LEGO blocks." },
  { id: "r2", cat: "React", level: 1, q: "What is JSX?", a: "It's HTML written right inside your JavaScript. React turns it into real elements behind the scenes." },
  { id: "r3", cat: "React", level: 1, q: "Props vs state?", a: "Props are stuff you pass INTO a component from outside, and it can't change them. State is the component's own data that it CAN change." },
  { id: "r4", cat: "React", level: 2, q: "Why do list items need a key?", a: "When you make a list, each item needs a key, which is a unique id. It helps React tell which items changed so it updates the right ones." },
  { id: "r5", cat: "React", level: 2, q: "Controlled vs uncontrolled inputs?", a: "Controlled means React's state holds the input's value. Uncontrolled means the browser holds it and you grab it later with a ref." },
  { id: "r6", cat: "React", level: 2, q: "What is lifting state up?", a: "When two components need the same data, you move that data up to the parent they share. Then the parent passes it down to both." },
  { id: "r7", cat: "React", level: 2, q: "What are hooks?", a: "Hooks are functions like useState and useEffect that let you use React features inside a regular function component." },
  { id: "r8", cat: "React", level: 2, q: "What is conditional rendering?", a: "It's showing different things based on a condition. You can use && to show something only if it's true, or a ? : to pick between two things." },
  { id: "r9", cat: "React", level: 2, q: "What is a Fragment?", a: "A Fragment lets you return a few elements without wrapping them in an extra div. You write it as <> </>. Keeps your HTML cleaner." },
  { id: "r10", cat: "React", level: 3, q: "How does useEffect work?", a: "It runs side stuff after the component shows up, like fetching data. It can also clean up after itself when the component leaves or the inputs change." },
  { id: "r11", cat: "React", level: 3, q: "What is Context?", a: "Context lets you share data with a bunch of components without passing props down through every single level. A Provider hands out the value." },
  { id: "r12", cat: "React", level: 3, q: "What is prop drilling?", a: "It's when you pass props down through a bunch of components just to get them to a deep one. It gets annoying, which is why people use Context." },
  { id: "r13", cat: "React", level: 3, q: "What is useRef for?", a: "useRef gives you a little box to hold a value that sticks around between renders but doesn't cause a re-render. It's often used to grab a DOM element." },
  { id: "r14", cat: "React", level: 3, q: "What is a custom hook?", a: "It's your own function that starts with 'use' and bundles up reusable logic, like useFetch. It keeps your components clean and shares the logic." },
  { id: "r15", cat: "React", level: 3, q: "How do you manage global state?", a: "For small apps, React Context works. For big ones, people use tools like Redux or Zustand. For server data, React Query is really nice." },
  { id: "r16", cat: "React", level: 4, q: "What is memoization in React?", a: "useMemo saves a calculated value, useCallback saves a function, and React.memo stops a component from re-rendering when its props didn't change. All to skip extra work." },
  { id: "r17", cat: "React", level: 4, q: "What is reconciliation (virtual DOM)?", a: "React keeps a copy of the page in memory called the virtual DOM. When something changes, it compares old vs new and only updates the parts that actually changed." },
  { id: "r18", cat: "React", level: 4, q: "SSR vs client-side rendering?", a: "SSR builds the HTML on the server so the page shows up fast and Google can read it. Client-side builds it in the browser. A lot of apps do SSR first, then take over in the browser." },

  // Design
  { id: "des1", cat: "Design", level: 1, q: "What is a design system?", a: "It's a set of reusable parts and rules for a product, like the colors, fonts, buttons, and spacing. So everything matches and you're not rebuilding the same stuff every time." },
  { id: "des2", cat: "Design", level: 2, q: "What are design tokens?", a: "They're your design values like colors, font sizes, and spacing, but saved with names like --color-primary. Change the token once and it updates everywhere." },
  { id: "des3", cat: "Design", level: 1, q: "What is visual hierarchy?", a: "It's making the important stuff stand out so eyes go there first. You do it with size, color, bold text, and spacing." },
  { id: "des4", cat: "Design", level: 1, q: "Why does whitespace matter?", a: "It's the empty space around things, and it's not wasted. It gives stuff room to breathe and makes a page way easier to read." },
  { id: "des5", cat: "Design", level: 2, q: "What are the basics of good typography?", a: "Pick a font or two that go together, keep your sizes consistent with a type scale, and make titles big and body text smaller. Don't use a ton of different fonts." },
  { id: "des6", cat: "Design", level: 2, q: "What is color contrast and why does it matter?", a: "Text has to stand out enough from its background so people can actually read it, including folks with low vision. There are contrast ratios like 4.5:1 you should hit." },
  { id: "des7", cat: "Design", level: 2, q: "What is a grid system in design?", a: "It's invisible columns you line your design up to. It keeps spacing even and makes the whole layout feel neat instead of random." },
  { id: "des8", cat: "Design", level: 2, q: "What is a spacing system (like 4 or 8px)?", a: "You pick a base number like 4 or 8 and only use spacing that's a multiple of it, like 8, 16, or 24. It keeps everything lined up and consistent." },
  { id: "des9", cat: "Design", level: 1, q: "What is Figma and how do devs use it?", a: "Figma is a design tool where the look of the app gets made. As a dev, you open the file to grab the colors, sizes, spacing, and images you need to build it." },
  { id: "des10", cat: "Design", level: 1, q: "UX vs UI, what's the difference?", a: "UX is how it works and feels to use, like is the flow easy. UI is how it looks, like the buttons, colors, and layout. You need both to be good." },
  { id: "des11", cat: "Design", level: 2, q: "Wireframe vs mockup vs prototype?", a: "A wireframe is a rough sketch with no style. A mockup is the full look with real colors and fonts. A prototype is clickable so you can test how it flows." },
  { id: "des12", cat: "Design", level: 2, q: "What are UI states and why design all of them?", a: "Buttons and inputs look different at different moments: normal, hover, focused, pressed, and disabled. Design all of them, not just the normal one." },
  { id: "des13", cat: "Design", level: 1, q: "Why does consistency matter in design?", a: "Use the same buttons, spacing, and colors all over. When things look and act the same across the app, people learn it faster and trust it more." },
  { id: "des14", cat: "Design", level: 1, q: "Why is alignment important?", a: "Line things up on an invisible edge. Messy alignment looks sloppy even when you can't say why. Clean alignment just looks professional." },
  { id: "des15", cat: "Design", level: 2, q: "What is mobile-first design?", a: "You design the phone version first, then add more as the screen gets bigger. That's easier than cramming a big desktop design into a tiny screen later." },
  { id: "des16", cat: "Design", level: 2, q: "What is affordance?", a: "It's a visual hint that tells you how to use something. Like a button that looks raised so you just know you can click it." },
  { id: "des17", cat: "Design", level: 2, q: "How do you support dark mode?", a: "Dark mode is a darker color theme that's easier on the eyes at night. You build it with color variables so you can swap the whole theme at once." },
  { id: "des18", cat: "Design", level: 1, q: "What is a CTA (call to action)?", a: "It's the main button you want people to click, like 'Sign up'. Make it stand out with color and put it where the eyes naturally land." },

  // Git
  { id: "g1", cat: "Git", level: 1, q: "What is Git?", a: "It's a tool that saves the history of your code so you can go back, and so a team can work together without wrecking each other's stuff." },
  { id: "g2", cat: "Git", level: 2, q: "Working directory vs staging vs commit?", a: "The working directory is the files you're editing. Staging is the pile of changes you picked to save next. A commit locks that pile into the history." },
  { id: "g3", cat: "Git", level: 1, q: "What is a branch?", a: "A branch is its own copy of the project where you can try things without touching the main code. Great for building one feature at a time." },
  { id: "g4", cat: "Git", level: 1, q: "What is a remote?", a: "A remote is a copy of your repo stored somewhere else, like GitHub. You push your changes up to it and pull other people's changes down." },
  { id: "g5", cat: "Git", level: 3, q: "Merge vs rebase?", a: "Merge ties two branches together and makes a merge commit. Rebase moves your commits on top of another branch so the history looks like one straight line." },
  { id: "g6", cat: "Git", level: 2, q: "What is a pull request?", a: "It's when you ask to merge your branch into another one. Usually a teammate reviews your code first before it gets added in." },
  { id: "g7", cat: "Git", level: 2, q: "How do you undo a commit you haven't pushed?", a: "Use git reset --soft HEAD~1 to undo the commit but keep your changes. Use --hard if you want to throw the changes away too." },
  { id: "g8", cat: "Git", level: 2, q: "What is git stash?", a: "It tucks away your unsaved changes so your folder is clean and you can switch branches. Get them back later with git stash pop." },
  { id: "g9", cat: "Git", level: 3, q: "What is a detached HEAD?", a: "It means you checked out a single commit instead of a branch. Any new commits you make there can get lost unless you make a branch to hold them." },
  { id: "g10", cat: "Git", level: 3, q: "What is cherry-pick?", a: "It grabs one specific commit from one branch and copies it onto another branch." },
  { id: "g11", cat: "Git", level: 1, q: "What are the most common Git commands?", a: "git init starts a repo, git add stages files, git commit saves them, git push sends them up, git pull grabs the latest, and git branch/switch handle branches." },

  // Performance
  { id: "p1", cat: "Performance", level: 2, q: "What slows a web page down?", a: "Big images, too much JavaScript, loading a ton of separate files, and heavy work running on the main thread." },
  { id: "p2", cat: "Performance", level: 2, q: "How do you make a page faster?", a: "Shrink and lazy-load images, split your code, squish your files, use caching and a CDN, and keep your JavaScript small." },
  { id: "p3", cat: "Performance", level: 4, q: "What are Core Web Vitals?", a: "They're Google's scores for how good your page feels: how fast it loads (LCP), how fast it reacts (INP), and how much stuff jumps around (CLS)." },
  { id: "p4", cat: "Performance", level: 3, q: "What is the critical rendering path?", a: "It's all the steps the browser takes before it can show your page. The fewer steps, the faster the page shows up." },
  { id: "p5", cat: "Performance", level: 4, q: "What are code-splitting and lazy-loading?", a: "Instead of one giant file, you break your code into smaller pieces and only load each one when it's actually needed." },
  { id: "p6", cat: "Performance", level: 4, q: "What is tree-shaking?", a: "It's the build tool throwing out any code you imported but never used, so the final file ends up smaller." },
  { id: "p7", cat: "Performance", level: 3, q: "What is HTTP caching?", a: "The browser saves files so it doesn't re-download them every visit. Headers like Cache-Control tell it how long to hang onto them." },
  { id: "p8", cat: "Performance", level: 4, q: "What is a service worker?", a: "It's a script that runs in the background. It can save files for offline use and handle push notifications." },
  { id: "p9", cat: "Performance", level: 3, q: "How do you optimize images?", a: "Make them the right size, use newer formats like WebP, serve different sizes for different screens, and lazy-load the ones that are off screen." },

  // Security
  { id: "s1", cat: "Security", level: 4, q: "What is XSS and how do you prevent it?", a: "It's when a bad actor sneaks their own script into your page. Stop it by cleaning user input and never dumping raw HTML straight into the page." },
  { id: "s2", cat: "Security", level: 3, q: "What is CORS?", a: "It's a browser rule about getting data from a different website. That other server has to say it's okay using a special header." },
  { id: "s3", cat: "Security", level: 4, q: "What is CSRF?", a: "It tricks your logged-in browser into doing something you didn't mean to do. You block it with secret tokens and SameSite cookies." },
  { id: "s4", cat: "Security", level: 4, q: "What is a Content Security Policy (CSP)?", a: "It's a setting that says which scripts and files your page is allowed to load. It helps stop XSS attacks." },

  // Browser & Data
  { id: "b1", cat: "Browser & Data", level: 2, q: "What happens when you type a URL and hit enter?", a: "The browser looks up the website's address (DNS), connects to the server, asks for the page, downloads all the files, then builds it and shows it to you." },
  { id: "b2", cat: "Browser & Data", level: 2, q: "How does the browser process files from the server?", a: "It reads the HTML to build the page structure (DOM), reads the CSS for styles (CSSOM), puts them together, figures out the layout, paints it, and runs the JS." },
  { id: "b3", cat: "Browser & Data", level: 3, q: "What is the render tree?", a: "It's the DOM and the CSS styles combined into one thing the browser uses to figure out the layout and draw the page." },
  { id: "b4", cat: "Browser & Data", level: 2, q: "localStorage vs cookies?", a: "localStorage saves data in the browser with no expiration, and the server never sees it. Cookies are tiny bits of data that DO get sent to the server with every request." },
  { id: "b5", cat: "Browser & Data", level: 2, q: "What is an API?", a: "An API is a way for two programs to talk to each other. On the web, you usually call one to get or send data, like getting a list of users." },
  { id: "b6", cat: "Browser & Data", level: 2, q: "What are the main HTTP methods?", a: "GET grabs data, POST sends new data, PUT or PATCH updates data, and DELETE removes it. They tell the server what you're trying to do." },

  // Testing
  { id: "t1", cat: "Testing", level: 1, q: "Why test your code?", a: "Tests catch bugs early and make sure stuff still works after you change things. They save you from breaking the app by accident." },
  { id: "t2", cat: "Testing", level: 2, q: "What kinds of tests are there?", a: "Unit tests check tiny pieces. Integration tests check pieces working together. End-to-end tests act like a real user clicking through the app." },
  { id: "t3", cat: "Testing", level: 2, q: "What are common frontend testing tools?", a: "Jest and React Testing Library are common for small and component tests. Cypress or Playwright handle full end-to-end tests." },

  // Algorithms
  { id: "a1", cat: "Algorithms", level: 1, q: "What is an algorithm?", a: "It's just a step-by-step plan to solve a problem, like the steps to sort a list or to find something in it." },
  { id: "a2", cat: "Algorithms", level: 2, q: "What is Big O notation?", a: "It's a way to say how much slower something gets as the data gets bigger. It's about how it grows, not the exact time." },
  { id: "a3", cat: "Algorithms", level: 1, q: "What are good problems to practice?", a: "Easy warm-ups: reverse a string, find the biggest number, remove duplicates, and check if a word is a palindrome." },

  // Behavioral
  { id: "bh1", cat: "Behavioral", level: 1, q: "Tell me about yourself.", a: "I'm a frontend developer. I like taking designs and turning them into real websites that work and look good. I mostly use HTML, CSS, JavaScript, and React, and I really care about making things fast and easy to use." },
  { id: "bh2", cat: "Behavioral", level: 2, q: "Walk me through a project you built.", a: "Say what you built, the problem it fixed, what YOU did on it, the tools you used, one tricky part, and how it turned out. Keep it short and to the point." },
  { id: "bh3", cat: "Behavioral", level: 2, q: "What is your debugging process?", a: "First I try to make the bug happen again. Then I check the console and dev tools for clues. I look at the code, add some logs, and change small things until I find it. Then I test to be sure it's really fixed." },
  { id: "bh4", cat: "Behavioral", level: 3, q: "Give a STAR answer about improving performance.", a: "Situation: a page was loading slow. Task: make it faster. Action: I checked dev tools, found huge images and a big JS file, so I shrunk the images, lazy-loaded them, and split the JS. Result: it went from 6 seconds down to 2, and people stuck around longer." },
  { id: "bh5", cat: "Behavioral", level: 1, q: "What do you do when you get stuck?", a: "I say what I already tried and what I'm thinking. I try a simpler version first. If I'm still stuck, I re-read the question or ask one clear question. I just stay calm and keep a plan." },
  { id: "bh6", cat: "Behavioral", level: 1, q: "What questions will you ask the interviewer?", a: "How big is the team? What tools do you use? Is it remote or in the office? How do you tell if someone's doing well in this role? What's one thing you'd want to fix in the product right now?" },
];

/* ----------------------------- CODE DRILLS -------------------------------- */
const DRILLS = [
  { id: "d1", cat: "JavaScript", level: 1, q: "Write a function that returns the square of a number.", code: "function square(n) {\n  return n * n;\n}" },
  { id: "d2", cat: "JavaScript", level: 1, q: "Double every number in [1,2,3,4] using map.", code: "[1, 2, 3, 4].map(x => x * 2); // [2, 4, 6, 8]" },
  { id: "d3", cat: "JavaScript", level: 2, q: "Make a Promise that resolves with 'done' after 1 second.", code: "const p = new Promise(resolve =>\n  setTimeout(() => resolve('done'), 1000)\n);" },
  { id: "d4", cat: "JavaScript", level: 2, q: "Turn greet() into an arrow function.", code: "// before: function greet(name) { return 'Hi ' + name; }\nconst greet = name => 'Hi ' + name;" },
  { id: "d5", cat: "JavaScript", level: 3, q: "Make a counter using a closure.", code: "function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();\nnext(); // 1   next(); // 2" },
  { id: "d6", cat: "JavaScript", level: 3, q: "Build your own version of map().", code: "function myMap(arr, fn) {\n  const out = [];\n  for (let i = 0; i < arr.length; i++) {\n    out.push(fn(arr[i], i, arr));\n  }\n  return out;\n}\nmyMap([1,2,3], x => x * 2); // [2,4,6]" },
  { id: "d7", cat: "JavaScript", level: 3, q: "Write a debounce function.", code: "function debounce(fn, wait) {\n  let timer = null;\n  return function (...args) {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn.apply(this, args), wait);\n  };\n}\nconst onResize = debounce(() => console.log('resized'), 300);" },
  { id: "d8", cat: "JavaScript", level: 3, q: "Write a throttle function.", code: "function throttle(fn, limit) {\n  let inThrottle = false;\n  return function (...args) {\n    if (!inThrottle) {\n      fn.apply(this, args);\n      inThrottle = true;\n      setTimeout(() => (inThrottle = false), limit);\n    }\n  };\n}\nconst onScroll = throttle(() => console.log('scroll'), 200);" },
  { id: "d9", cat: "JavaScript", level: 2, q: "Reverse an array without using .reverse().", code: "function reverseArray(arr) {\n  let i = 0, j = arr.length - 1;\n  while (i < j) {\n    [arr[i], arr[j]] = [arr[j], arr[i]];\n    i++; j--;\n  }\n  return arr;\n}\nreverseArray([1,2,3,4]); // [4,3,2,1]" },
  { id: "d10", cat: "JavaScript", level: 3, q: "Fetch JSON with async/await and handle errors.", code: "async function getData(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error('Network error');\n    return await res.json();\n  } catch (err) {\n    console.error('Fetch failed:', err);\n    return null;\n  }\n}" },
  { id: "d11", cat: "JavaScript", level: 2, q: "Use reduce to add up all numbers in an array.", code: "[5, 10, 15].reduce((sum, n) => sum + n, 0); // 30" },
  { id: "d12", cat: "JavaScript", level: 5, q: "Sketch a tiny custom Promise with then support.", code: "function SimplePromise(executor) {\n  this.state = 'pending';\n  this.value = undefined;\n  this.handlers = [];\n  const settle = (state, val) => {\n    if (this.state !== 'pending') return;\n    this.state = state; this.value = val;\n    this.handlers.forEach(h => h[state](val));\n  };\n  try { executor(v => settle('fulfilled', v),\n                 e => settle('rejected', e)); }\n  catch (e) { settle('rejected', e); }\n}" },
  { id: "d13", cat: "CSS", level: 1, q: "Center a box across and down with Flexbox.", code: ".wrapper {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 100vh;\n}" },
  { id: "d14", cat: "CSS", level: 2, q: "Two-column grid: left is 200px, right fills the rest.", code: ".grid {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  gap: 16px;\n}" },
  { id: "d15", cat: "CSS", level: 2, q: "Fade an element in over 1 second.", code: ".fade-in {\n  animation: fade 1s ease forwards;\n}\n@keyframes fade {\n  from { opacity: 0; }\n  to   { opacity: 1; }\n}" },
  { id: "d16", cat: "CSS", level: 2, q: "Media query: gray background under 480px.", code: "@media (max-width: 480px) {\n  body { background: lightgray; }\n}" },
  { id: "d17", cat: "CSS", level: 3, q: "3-column page layout with header and footer (Grid).", code: ".container {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  grid-template-columns: 200px 1fr 200px;\n  gap: 16px;\n  min-height: 100vh;\n}\n.header, .footer { grid-column: 1 / -1; }" },
  { id: "d18", cat: "React", level: 1, q: "Build a counter component with useState.", code: "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(c => c + 1)}>\n      Count: {count}\n    </button>\n  );\n}" },
  { id: "d19", cat: "React", level: 3, q: "useEffect: fetch on mount with cleanup.", code: "useEffect(() => {\n  let cancelled = false;\n  (async () => {\n    const res = await fetch(url);\n    const json = await res.json();\n    if (!cancelled) setData(json);\n  })();\n  return () => { cancelled = true; };\n}, [url]);" },
  { id: "d20", cat: "React", level: 3, q: "Share a 'dark' theme using Context.", code: "const ThemeContext = React.createContext('light');\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value=\"dark\">\n      <Child />\n    </ThemeContext.Provider>\n  );\n}\nfunction Child() {\n  const theme = useContext(ThemeContext);\n  return <p>{theme}</p>;\n}" },
  { id: "d21", cat: "React", level: 2, q: "Pass a name prop into a Hello component.", code: "function Hello({ name }) {\n  return <h1>Hello, {name}</h1>;\n}\n// usage: <Hello name=\"Dwight\" />" },
  { id: "d22", cat: "React", level: 2, q: "Show a message only when a list is empty.", code: "{items.length === 0 && <p>No items yet.</p>}" },
];

const LEVELS = {
  1: { label: "Foundational", short: "L1" },
  2: { label: "Core", short: "L2" },
  3: { label: "Intermediate", short: "L3" },
  4: { label: "Advanced", short: "L4" },
  5: { label: "Expert", short: "L5" },
};

/* ------------------------- FRONTEND + DESIGN CHECKLIST -------------------- */
const CHECKLIST = [
  { group: "HTML & Accessibility", items: [
    "Use semantic tags (header, nav, main, footer)",
    "Build forms with proper labels and input types",
    "Add alt text to every image",
    "Know basic ARIA roles and when to use them",
    "Check color contrast and keyboard navigation",
    "Set the meta viewport tag for mobile",
  ]},
  { group: "CSS & Layout", items: [
    "Build layouts with Flexbox (1D)",
    "Build layouts with CSS Grid (2D)",
    "Make a page fully responsive, mobile-first",
    "Understand the box model and box-sizing",
    "Use CSS variables for theming",
    "Know specificity and the cascade",
    "Animate with transitions and keyframes",
  ]},
  { group: "JavaScript", items: [
    "var / let / const and scope",
    "Functions, arrow functions, and 'this'",
    "Array methods: map, filter, reduce",
    "Promises and async/await",
    "Closures and the event loop",
    "Fetch data and handle errors",
    "Write debounce and throttle",
  ]},
  { group: "React", items: [
    "Build components with props and state",
    "Use useState and useEffect",
    "Render and key lists correctly",
    "Share state with lifting up or Context",
    "Handle controlled form inputs",
    "Write a custom hook",
    "Optimize with memo / useMemo / useCallback",
  ]},
  { group: "Design Fundamentals", items: [
    "Understand visual hierarchy and whitespace",
    "Use a type scale and pair fonts well",
    "Build a color system with good contrast",
    "Use a spacing system (4 / 8px)",
    "Read and build from a Figma file",
    "Design all UI states (hover, focus, disabled)",
    "Keep things consistent across the app",
  ]},
  { group: "Tooling & Git", items: [
    "Manage packages with npm or yarn",
    "Commit, branch, merge, and rebase in Git",
    "Open and review pull requests",
    "Set up a project with Vite",
    "Use ESLint and Prettier",
  ]},
  { group: "Performance", items: [
    "Optimize and lazy-load images",
    "Code-split and lazy-load routes",
    "Understand Core Web Vitals",
    "Use caching and a CDN",
  ]},
  { group: "Security", items: [
    "Prevent XSS",
    "Understand CORS",
    "Protect against CSRF",
  ]},
  { group: "APIs & Data", items: [
    "Know HTTP methods and status codes",
    "Call a REST API and handle the response",
    "Use localStorage vs cookies correctly",
  ]},
  { group: "Testing", items: [
    "Write unit tests with Jest",
    "Test components with React Testing Library",
    "Know what end-to-end testing is",
  ]},
  { group: "Interview & Soft Skills", items: [
    "Have a tight 'tell me about yourself'",
    "Explain a project using STAR",
    "Show a clear debugging process",
    "Prepare questions to ask the interviewer",
  ]},
];

/* ------------------------------ STORAGE ----------------------------------- */

// Uses the artifact storage API when present; falls back to memory otherwise.
const store = {
  async get(key) {
    try { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : null; }
    catch { return null; }
  },
  async set(key, value) { try { await window.storage.set(key, JSON.stringify(value)); } catch {} },
};

/* ------------------------------ HELPERS ----------------------------------- */

function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function seededShuffle(arr, seed) {
  const rand = mulberry32(seed);
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const randSeed = () => Math.floor(Math.random() * 99999) + 1;

/* ============================== COMPONENT ================================== */
export default function App() {
  const [tab, setTab] = useState("study");           // study | checklist
  const [deck, setDeck] = useState("concepts");        // concepts | drills
  const [cat, setCat] = useState("all");
  const [level, setLevel] = useState("all");
  const [search, setSearch] = useState("");
  const [showKnown, setShowKnown] = useState(false);   // include mastered cards
  const [shuffleSeed, setShuffleSeed] = useState(randSeed);
  const [pos, setPos] = useState(0);
  const [dir, setDir] = useState("next");
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState({});              // { id: true }  "don't study again"
  const [checks, setChecks] = useState({});            // checklist progress
  const [custom, setCustom] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // load persisted state
  useEffect(() => {
    (async () => {
      const k = await store.get("flashlab_known_v2");
      const ch = await store.get("flashlab_checks_v2");
      const c = await store.get("flashlab_custom_v2");
      if (k) setKnown(k);
      if (ch) setChecks(ch);
      if (c && Array.isArray(c)) setCustom(c);
      setLoaded(true);
    })();
  }, []);
  useEffect(() => { if (loaded) store.set("flashlab_known_v2", known); }, [known, loaded]);
  useEffect(() => { if (loaded) store.set("flashlab_checks_v2", checks); }, [checks, loaded]);
  useEffect(() => { if (loaded) store.set("flashlab_custom_v2", custom); }, [custom, loaded]);

  const baseCards = useMemo(
    () => (deck === "concepts" ? [...custom, ...CONCEPTS] : DRILLS),
    [deck, custom]
  );

  const categories = useMemo(() => {
    const set = new Set(baseCards.map((c) => c.cat));
    return ["all", ...Array.from(set)];
  }, [baseCards]);

  // full filtered pool (NOT minus known), then shuffled once per seed → stable order
  const pool = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = baseCards.filter((c) => {
      if (cat !== "all" && c.cat !== cat) return false;
      if (level !== "all" && c.level !== Number(level)) return false;
      if (term) {
        const hay = (c.q + " " + (c.a || "") + " " + (c.code || "")).toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
    return seededShuffle(list, shuffleSeed);
  }, [baseCards, cat, level, search, shuffleSeed]);

  // the active stack: drop mastered cards unless "show known" is on
  const stack = useMemo(
    () => (showKnown ? pool : pool.filter((c) => !known[c.id])),
    [pool, known, showKnown]
  );

  // reset position when the stack identity changes (filters / deck / shuffle / tab)
  useEffect(() => { setPos(0); setFlipped(false); }, [deck, cat, level, search, shuffleSeed, showKnown, tab]);
  // keep pos valid after mastering shrinks the stack
  useEffect(() => { setPos((p) => (stack.length === 0 ? 0 : Math.min(p, stack.length - 1))); }, [stack.length]);

  const card = stack[pos];

  const goNext = useCallback(() => {
    if (stack.length === 0) return;
    setDir("next"); setFlipped(false);
    setPos((p) => (p + 1) % stack.length);
  }, [stack.length]);
  const goPrev = useCallback(() => {
    if (stack.length === 0) return;
    setDir("prev"); setFlipped(false);
    setPos((p) => (p - 1 + stack.length) % stack.length);
  }, [stack.length]);

  const markKnown = useCallback(() => {
    if (!card) return;
    setDir("next"); setFlipped(false);
    setKnown((k) => ({ ...k, [card.id]: true }));
    // pos stays the same → the next card slides into this slot
  }, [card]);

  const resetKnown = () => { if (confirm("Bring all the cards you marked off back into the stack?")) setKnown({}); };

  // stats over the current deck (whole pool, ignoring known filter)
  const stats = useMemo(() => {
    const total = pool.length;
    const mastered = pool.filter((c) => known[c.id]).length;
    return { total, mastered, left: showKnown ? total : total - mastered, pct: total ? Math.round((mastered / total) * 100) : 0 };
  }, [pool, known, showKnown]);

// keyboard controls (study tab)
  useEffect(() => {
    const handleKeyDown = (event) => {
      // SPACEBAR: Only flip the card
      if (event.code === 'Space') {
        event.preventDefault();
        setFlipped((prev) => !prev);
      }

      // ENTER: Only move to next card
      if (event.code === 'Enter') {
        event.preventDefault();
        console.log("Enter pressed: Moving to next card!");
        goNext(); // Using your goNext function
      }

      // ARROWS: 
      if (event.code === 'ArrowRight') goNext();
      if (event.code === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev]); // Added dependencies to stop ESLint warnings

  // checklist stats
  const clStats = useMemo(() => {
    let total = 0, done = 0;
    CHECKLIST.forEach((g, gi) => g.items.forEach((_, ii) => { total++; if (checks[`cl-${gi}-${ii}`]) done++; }));
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }, [checks]);

  return (
    <div className="fl-root">
      <style>{CSS}</style>
      <div className="fl-aurora" aria-hidden="true" />
      <div className="fl-grid-bg" aria-hidden="true" />

      <div className="fl-shell">
        {/* HEADER */}
        <header className="fl-header">
          <div className="fl-brand">
            <div className="fl-logo"><Sparkles size={18} /></div>
            <div>
              <h1>FLASH<span>LAB</span></h1>
              <p className="fl-tag">FRONTEND &amp; DESIGN · INTERVIEW PREP</p>
            </div>
          </div>
          <nav className="fl-tabs">
            <button className={tab === "study" ? "on" : ""} onClick={() => setTab("study")}><Brain size={15} /> Study</button>
            <button className={tab === "checklist" ? "on" : ""} onClick={() => setTab("checklist")}><ListChecks size={15} /> Checklist</button>
          </nav>
        </header>

        {tab === "study" ? (
          <>
            {/* DECK + FILTER BAR */}
            <div className="fl-controls">
              <div className="fl-deckswitch">
                <button className={deck === "concepts" ? "on" : ""} onClick={() => setDeck("concepts")}><Brain size={14} /> Concepts</button>
                <button className={deck === "drills" ? "on" : ""} onClick={() => setDeck("drills")}><Code2 size={14} /> Code Drills</button>
              </div>

              <div className="fl-searchbox">
                <Search size={15} />
                <input placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
                {search && <button className="fl-clear" onClick={() => setSearch("")}><X size={13} /></button>}
              </div>

              <select className="fl-select" value={cat} onChange={(e) => setCat(e.target.value)}>
                {categories.map((c) => <option key={c} value={c}>{c === "all" ? "All topics" : c}</option>)}
              </select>
              <select className="fl-select narrow" value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="all">All levels</option>
                {[1, 2, 3, 4, 5].map((l) => <option key={l} value={l}>{LEVELS[l].short} · {LEVELS[l].label}</option>)}
              </select>

              <button className="fl-icbtn" onClick={() => { setShuffleSeed(randSeed()); }} title="Shuffle the order"><Shuffle size={15} /></button>
              <button className={`fl-icbtn ${showKnown ? "active" : ""}`} onClick={() => setShowKnown((v) => !v)} title="Show cards you marked off"><Eye size={15} /></button>
              {deck === "concepts" && <button className="fl-icbtn" onClick={() => setShowAdd(true)} title="Add your own card"><Plus size={15} /></button>}
            </div>

            {/* PROGRESS */}
            <div className="fl-progress">
              <div className="fl-progress-meta">
                <span><strong>{stats.left}</strong> in stack</span>
                <span className="fl-dot" />
                <span className="fl-mastered"><Check size={12} /> {stats.mastered} marked off</span>
                <span className="fl-pct">{stats.pct}%</span>
                {stats.mastered > 0 && <button className="fl-reset" onClick={resetKnown}><RotateCcw size={12} /> reset</button>}
              </div>
              <div className="fl-bar"><div className="fl-bar-fill" style={{ width: `${stats.pct}%` }} /></div>
            </div>

            {/* STACK */}
            {stack.length === 0 ? (
              <div className="fl-empty">
                <GraduationCap size={42} />
                <p>{stats.total === 0 ? "No cards match these filters." : "Nice — you've marked off everything here!"}</p>
                {stats.mastered > 0
                  ? <button className="fl-btn primary" onClick={resetKnown}><RefreshCw size={15} /> Study them again</button>
                  : <button className="fl-btn" onClick={() => { setCat("all"); setLevel("all"); setSearch(""); }}>Clear filters</button>}
              </div>
            ) : (
              <div className="fl-stage">
                <button className="fl-nav" onClick={goPrev} title="Previous (←)"><ChevronLeft size={22} /></button>

                <div className="fl-card-wrap">
                  <div
                    key={card.id + "-" + dir}
                    className={`fl-card ${flipped ? "flip" : ""} in-${dir}`}
                    onClick={() => setFlipped((f) => !f)}
                  >
                    <div className="fl-card-inner">
                      {/* FRONT */}
                      <div className="fl-face fl-front">
                        <div className="fl-face-top">
                          <span className="fl-catbadge">{card.cat}</span>
                          <span className="fl-lvl">{LEVELS[card.level].short} · {LEVELS[card.level].label}</span>
                        </div>
                        <div className="fl-q-wrap"><p className="fl-q">{card.q}</p></div>
                        <div className="fl-face-bot">
                          <span className="fl-hint"><CornerDownLeft size={12} /> tap or press space to flip</span>
                          {known[card.id] && <span className="fl-knownbadge"><Check size={11} /> known</span>}
                        </div>
                      </div>
                      {/* BACK */}
                      <div className="fl-face fl-back">
                        <div className="fl-face-top">
                          <span className="fl-catbadge back">{card.cat}</span>
                          <span className="fl-lvl">answer</span>
                        </div>
                        <div className="fl-a-scroll">
                          {card.a && <p className="fl-a">{card.a}</p>}
                          {card.code && <pre className="fl-code"><code>{card.code}</code></pre>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button className="fl-nav" onClick={goNext} title="Next (→)"><ChevronRight size={22} /></button>
              </div>
            )}

            {stack.length > 0 && (
              <div className="fl-actions-row">
                <div className="fl-counter">{pos + 1} <span>/ {stack.length}</span></div>
                <button className="fl-btn known" onClick={markKnown}><Check size={16} /> I know this — skip it (K)</button>
              </div>
            )}

            <footer className="fl-foot">← → move · space flip · K to mark off · order is random, reshuffle anytime</footer>
          </>
        ) : (
          /* CHECKLIST TAB */
          <div className="fl-checklist">
            <div className="fl-cl-head">
              <div>
                <h2>Frontend &amp; Design Developer Checklist</h2>
                <p>Tick off what you can already do. The rest is your study list.</p>
              </div>
              <div className="fl-cl-score">
                <div className="fl-cl-ring" style={{ background: `conic-gradient(var(--blue) ${clStats.pct * 3.6}deg, rgba(255,255,255,0.08) 0deg)` }}>
                  <div className="fl-cl-ring-in">{clStats.pct}%</div>
                </div>
                <span>{clStats.done} / {clStats.total}</span>
              </div>
            </div>

            <div className="fl-cl-groups">
              {CHECKLIST.map((g, gi) => {
                const done = g.items.filter((_, ii) => checks[`cl-${gi}-${ii}`]).length;
                return (
                  <div className="fl-cl-group" key={gi}>
                    <div className="fl-cl-grouphead">
                      <h3>{g.group}</h3>
                      <span>{done}/{g.items.length}</span>
                    </div>
                    {g.items.map((item, ii) => {
                      const id = `cl-${gi}-${ii}`;
                      const on = !!checks[id];
                      return (
                        <button key={id} className={`fl-cl-item ${on ? "on" : ""}`} onClick={() => setChecks((c) => ({ ...c, [id]: !c[id] }))}>
                          <span className="fl-cl-box">{on && <Check size={13} />}</span>
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
            <footer className="fl-foot">Saved on this device · tap a row to toggle it</footer>
          </div>
        )}
      </div>

      {showAdd && <AddModal onClose={() => setShowAdd(false)} onAdd={(c) => { setCustom((s) => [c, ...s]); setShowAdd(false); }} />}
    </div>
  );
}

/* ------------------------------ ADD MODAL --------------------------------- */
function AddModal({ onClose, onAdd }) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");
  const [code, setCode] = useState("");
  const [cat, setCat] = useState("JavaScript");
  const [level, setLevel] = useState(2);
  const cats = ["JavaScript", "CSS", "HTML / A11y", "React", "Design", "Git", "Performance", "Security", "Browser & Data", "Testing", "Algorithms", "Behavioral"];
  const submit = () => {
    if (!q.trim() || (!a.trim() && !code.trim())) return;
    onAdd({ id: "c-" + Date.now(), cat, level: Number(level), q: q.trim(), a: a.trim() || undefined, code: code.trim() || undefined });
  };
  return (
    <div className="fl-modal-bg" onClick={onClose}>
      <div className="fl-modal" onClick={(e) => e.stopPropagation()}>
        <div className="fl-modal-head"><h3>Add a study card</h3><button onClick={onClose}><X size={18} /></button></div>
        <label>Question</label>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. What is hydration in SSR?" />
        <label>Answer <span className="fl-opt">(optional if you add code)</span></label>
        <textarea value={a} onChange={(e) => setA(e.target.value)} placeholder="Write it in your own simple words…" rows={3} />
        <label>Code <span className="fl-opt">(optional)</span></label>
        <textarea className="mono" value={code} onChange={(e) => setCode(e.target.value)} placeholder="// optional code example" rows={4} />
        <div className="fl-modal-row">
          <div><label>Topic</label><select value={cat} onChange={(e) => setCat(e.target.value)}>{cats.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div><label>Level</label><select value={level} onChange={(e) => setLevel(e.target.value)}>{[1, 2, 3, 4, 5].map((l) => <option key={l} value={l}>{LEVELS[l].short} · {LEVELS[l].label}</option>)}</select></div>
        </div>
        <div className="fl-modal-actions"><button className="fl-btn ghost" onClick={onClose}>Cancel</button><button className="fl-btn primary" onClick={submit}>Add card</button></div>
        <p className="fl-modal-note">Saved on this device, in the Concepts deck.</p>
      </div>
    </div>
  );
}

/* ================================ STYLES ================================== */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

.fl-root {
  --bg:#0a0b0e; --panel:rgba(255,255,255,0.035); --panel-2:rgba(255,255,255,0.06);
  --border:rgba(255,255,255,0.08); --border-2:rgba(255,255,255,0.16);
  --text:#eef0f3; --muted:#8b919c; --faint:#565c66;
  --blue:#2f6bff; --blue-br:#5b8dff; --blue-dim:rgba(47,107,255,0.16);
  --known:#34d399;
  --font-d:'Bricolage Grotesque',sans-serif; --font-b:'Hanken Grotesk',sans-serif; --font-m:'JetBrains Mono',monospace;
  position:relative; min-height:100vh; background:var(--bg); color:var(--text); font-family:var(--font-b); overflow-x:hidden;
}
.fl-root * { box-sizing:border-box; }

.fl-aurora { position:fixed; inset:-20% -10% auto -10%; height:60vh; z-index:0; pointer-events:none;
  background: radial-gradient(60% 80% at 20% 0%, rgba(47,107,255,0.20), transparent 60%), radial-gradient(50% 70% at 90% 10%, rgba(47,107,255,0.10), transparent 55%);
  filter:blur(20px); animation:auroraDrift 16s ease-in-out infinite alternate; }
@keyframes auroraDrift { from{transform:translate3d(-2%,0,0) scale(1);} to{transform:translate3d(3%,2%,0) scale(1.08);} }
.fl-grid-bg { position:fixed; inset:0; z-index:0; pointer-events:none; opacity:0.5;
  background-image:linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px);
  background-size:46px 46px; mask-image:radial-gradient(120% 90% at 50% 0%,#000 30%,transparent 85%); }

.fl-shell { position:relative; z-index:1; max-width:1080px; margin:0 auto; padding:30px 22px 54px; }

/* header */
.fl-header { display:flex; align-items:center; justify-content:space-between; gap:18px; margin-bottom:24px; flex-wrap:wrap; }
.fl-brand { display:flex; align-items:center; gap:13px; }
.fl-logo { width:42px; height:42px; display:grid; place-items:center; border-radius:12px; color:#fff;
  background:linear-gradient(135deg,var(--blue),#1745b8); box-shadow:0 0 0 1px rgba(255,255,255,0.12),0 8px 24px rgba(47,107,255,0.45); }
.fl-brand h1 { margin:0; font-family:var(--font-d); font-weight:800; font-size:25px; letter-spacing:-0.5px; line-height:1; }
.fl-brand h1 span { color:var(--blue-br); }
.fl-tag { margin:5px 0 0; font-family:var(--font-m); font-size:9.5px; letter-spacing:2.2px; color:var(--faint); }
.fl-tabs { display:flex; gap:6px; background:var(--panel); border:1px solid var(--border); border-radius:12px; padding:4px; }
.fl-tabs button { display:inline-flex; align-items:center; gap:7px; padding:9px 15px; border:none; background:none; cursor:pointer;
  border-radius:9px; color:var(--muted); font-family:var(--font-b); font-weight:600; font-size:13.5px; transition:all .18s; }
.fl-tabs button:hover { color:var(--text); }
.fl-tabs button.on { color:#fff; background:var(--blue-dim); box-shadow:0 0 0 1px rgba(47,107,255,0.3); }

/* controls */
.fl-controls { display:flex; flex-wrap:wrap; gap:9px; align-items:center; margin-bottom:16px; }
.fl-deckswitch { display:flex; background:var(--panel); border:1px solid var(--border); border-radius:11px; padding:3px; }
.fl-deckswitch button { display:inline-flex; align-items:center; gap:6px; padding:8px 13px; border:none; background:none; cursor:pointer;
  border-radius:8px; color:var(--muted); font-family:var(--font-b); font-weight:600; font-size:13px; transition:all .18s; }
.fl-deckswitch button:hover { color:var(--text); }
.fl-deckswitch button.on { color:#fff; background:var(--blue-dim); }
.fl-searchbox { flex:1; min-width:150px; display:flex; align-items:center; gap:9px; padding:0 13px; height:42px;
  background:var(--panel); border:1px solid var(--border); border-radius:11px; color:var(--muted); backdrop-filter:blur(12px); }
.fl-searchbox:focus-within { border-color:rgba(47,107,255,0.55); box-shadow:0 0 0 3px var(--blue-dim); }
.fl-searchbox input { flex:1; background:none; border:none; outline:none; color:var(--text); font-family:var(--font-b); font-size:14px; }
.fl-searchbox input::placeholder { color:var(--faint); }
.fl-clear { background:none; border:none; color:var(--faint); cursor:pointer; display:grid; place-items:center; }
.fl-clear:hover { color:var(--text); }
.fl-select { height:42px; padding:0 12px; border-radius:11px; border:1px solid var(--border); background:var(--panel); color:var(--text);
  font-family:var(--font-b); font-size:13px; cursor:pointer; outline:none; max-width:170px; }
.fl-select.narrow { max-width:135px; }
.fl-select:focus { border-color:rgba(47,107,255,0.55); }
.fl-icbtn { width:42px; height:42px; display:grid; place-items:center; border-radius:11px; border:1px solid var(--border);
  background:var(--panel); color:var(--muted); cursor:pointer; transition:all .18s; backdrop-filter:blur(12px); }
.fl-icbtn:hover { color:var(--text); border-color:var(--border-2); transform:translateY(-1px); }
.fl-icbtn.active { color:var(--blue-br); background:var(--blue-dim); border-color:rgba(47,107,255,0.45); }

/* progress */
.fl-progress { margin-bottom:22px; }
.fl-progress-meta { display:flex; align-items:center; gap:10px; font-size:13px; color:var(--muted); margin-bottom:8px; flex-wrap:wrap; }
.fl-progress-meta strong { color:var(--text); font-weight:700; }
.fl-dot { width:3px; height:3px; border-radius:50%; background:var(--faint); }
.fl-mastered { display:inline-flex; align-items:center; gap:4px; color:var(--known); }
.fl-pct { margin-left:auto; font-family:var(--font-m); font-weight:600; color:var(--blue-br); }
.fl-reset { display:inline-flex; align-items:center; gap:4px; background:none; border:none; color:var(--faint); cursor:pointer; font-family:var(--font-m); font-size:11px; }
.fl-reset:hover { color:var(--text); }
.fl-bar { height:6px; border-radius:99px; background:rgba(255,255,255,0.07); overflow:hidden; }
.fl-bar-fill { height:100%; border-radius:99px; background:linear-gradient(90deg,var(--blue),var(--blue-br)); box-shadow:0 0 12px rgba(47,107,255,0.6); transition:width .6s cubic-bezier(.2,.9,.3,1); }

/* stage / stack */
.fl-stage { display:flex; align-items:center; gap:16px; }
.fl-card-wrap { flex:1; perspective:1600px; }
.fl-nav { width:46px; height:46px; flex-shrink:0; display:grid; place-items:center; border-radius:50%; cursor:pointer;
  background:var(--panel); border:1px solid var(--border); color:var(--text); transition:all .18s; }
.fl-nav:hover { background:var(--blue-dim); border-color:rgba(47,107,255,0.5); transform:scale(1.07); }

.fl-card { position:relative; width:100%; height:360px; cursor:pointer; }
.fl-card.in-next { animation:dealNext .42s cubic-bezier(.2,.9,.3,1) both; }
.fl-card.in-prev { animation:dealPrev .42s cubic-bezier(.2,.9,.3,1) both; }
@keyframes dealNext { from{opacity:0; transform:translateX(40px) scale(.96) rotate(1deg);} to{opacity:1; transform:none;} }
@keyframes dealPrev { from{opacity:0; transform:translateX(-40px) scale(.96) rotate(-1deg);} to{opacity:1; transform:none;} }
.fl-card-inner { position:relative; width:100%; height:100%; transform-style:preserve-3d; transition:transform .6s cubic-bezier(.3,.9,.25,1); }
.fl-card.flip .fl-card-inner { transform:rotateY(180deg); }

.fl-face { position:absolute; inset:0; border-radius:22px; padding:30px 32px; backface-visibility:hidden; display:flex; flex-direction:column;
  border:1px solid var(--border); background:linear-gradient(165deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02));
  backdrop-filter:blur(16px); box-shadow:0 1px 0 rgba(255,255,255,0.06) inset,0 22px 60px rgba(0,0,0,0.5); }
.fl-front { border-top:1px solid rgba(255,255,255,0.14); }
.fl-back { transform:rotateY(180deg); background:linear-gradient(165deg,rgba(47,107,255,0.14),rgba(255,255,255,0.02)); border-color:rgba(47,107,255,0.3); }

.fl-face-top { display:flex; align-items:center; justify-content:space-between; }
.fl-catbadge { font-family:var(--font-m); font-size:10px; letter-spacing:1.6px; text-transform:uppercase; color:var(--muted); padding:5px 9px; border-radius:7px; background:rgba(255,255,255,0.06); }
.fl-catbadge.back { color:var(--blue-br); background:rgba(47,107,255,0.18); }
.fl-lvl { font-family:var(--font-m); font-size:10px; letter-spacing:1px; color:var(--faint); text-transform:uppercase; }

.fl-q-wrap { flex:1; display:flex; align-items:center; }
.fl-q { font-family:var(--font-d); font-weight:700; font-size:27px; line-height:1.3; letter-spacing:-0.4px; margin:0; }

.fl-face-bot { display:flex; align-items:center; justify-content:space-between; }
.fl-hint { display:inline-flex; align-items:center; gap:6px; font-family:var(--font-m); font-size:10px; letter-spacing:0.8px; color:var(--faint); text-transform:uppercase; }
.fl-knownbadge { display:inline-flex; align-items:center; gap:4px; font-size:10px; font-weight:700; padding:3px 8px; border-radius:6px; text-transform:uppercase; color:var(--known); background:rgba(52,211,153,0.14); }

.fl-a-scroll { flex:1; overflow-y:auto; display:flex; flex-direction:column; justify-content:center; margin-top:18px; }
.fl-a-scroll::-webkit-scrollbar { width:6px; }
.fl-a-scroll::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.16); border-radius:9px; }
.fl-a { font-size:19px; line-height:1.55; color:#e6eaf1; margin:0; }
.fl-code { font-family:var(--font-m); font-size:13.5px; line-height:1.6; color:#d7e2ff; background:rgba(0,0,0,0.42); border:1px solid rgba(47,107,255,0.22); border-radius:12px; padding:16px; margin:14px 0 0; overflow:auto; white-space:pre; }
.fl-code::-webkit-scrollbar { height:6px; }
.fl-code::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.16); border-radius:9px; }

/* actions row */
.fl-actions-row { display:flex; align-items:center; gap:14px; margin-top:20px; }
.fl-counter { font-family:var(--font-m); font-size:15px; font-weight:600; color:var(--text); }
.fl-counter span { color:var(--faint); }
.fl-btn { display:inline-flex; align-items:center; gap:8px; height:46px; padding:0 18px; cursor:pointer; border-radius:13px;
  background:var(--panel); border:1px solid var(--border); color:var(--text); font-family:var(--font-b); font-weight:600; font-size:14px; transition:all .18s; }
.fl-btn:hover { border-color:var(--border-2); transform:translateY(-1px); }
.fl-btn.ghost { background:none; }
.fl-btn.primary { background:var(--blue); color:#fff; border-color:var(--blue); box-shadow:0 6px 18px rgba(47,107,255,0.4); }
.fl-btn.primary:hover { background:var(--blue-br); }
.fl-btn.known { margin-left:auto; color:#fff; background:rgba(52,211,153,0.16); border-color:rgba(52,211,153,0.4); }
.fl-btn.known:hover { background:rgba(52,211,153,0.28); }

.fl-empty { display:flex; flex-direction:column; align-items:center; gap:18px; padding:70px 20px; color:var(--faint); text-align:center; }
.fl-empty p { font-size:16px; color:var(--muted); margin:0; }

.fl-foot { margin-top:30px; text-align:center; font-family:var(--font-m); font-size:10.5px; letter-spacing:0.8px; color:var(--faint); }

/* checklist */
.fl-checklist { animation:fadeIn .3s ease; }
.fl-cl-head { display:flex; align-items:center; justify-content:space-between; gap:20px; margin-bottom:24px; flex-wrap:wrap; }
.fl-cl-head h2 { margin:0; font-family:var(--font-d); font-weight:800; font-size:23px; letter-spacing:-0.4px; }
.fl-cl-head p { margin:6px 0 0; color:var(--muted); font-size:14px; }
.fl-cl-score { display:flex; align-items:center; gap:12px; }
.fl-cl-ring { width:56px; height:56px; border-radius:50%; display:grid; place-items:center; transition:background .5s; }
.fl-cl-ring-in { width:44px; height:44px; border-radius:50%; background:var(--bg); display:grid; place-items:center; font-family:var(--font-m); font-weight:600; font-size:13px; color:var(--blue-br); }
.fl-cl-score > span { font-family:var(--font-m); font-size:14px; color:var(--muted); }
.fl-cl-groups { columns:2; column-gap:16px; }
.fl-cl-group { break-inside:avoid; margin-bottom:16px; padding:16px; border-radius:16px; background:var(--panel); border:1px solid var(--border); backdrop-filter:blur(12px); }
.fl-cl-grouphead { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
.fl-cl-grouphead h3 { margin:0; font-family:var(--font-d); font-weight:700; font-size:15px; }
.fl-cl-grouphead span { font-family:var(--font-m); font-size:11px; color:var(--faint); }
.fl-cl-item { display:flex; align-items:flex-start; gap:10px; width:100%; text-align:left; padding:8px 8px; border:none; background:none; cursor:pointer;
  border-radius:9px; color:var(--muted); font-family:var(--font-b); font-size:13.5px; line-height:1.4; transition:all .15s; }
.fl-cl-item:hover { background:rgba(255,255,255,0.04); color:var(--text); }
.fl-cl-item.on { color:var(--text); }
.fl-cl-box { flex-shrink:0; width:19px; height:19px; margin-top:1px; border-radius:6px; border:1px solid var(--border-2); display:grid; place-items:center; color:#fff; transition:all .15s; }
.fl-cl-item.on .fl-cl-box { background:var(--blue); border-color:var(--blue); box-shadow:0 0 10px rgba(47,107,255,0.5); }
.fl-cl-item.on span:last-child { text-decoration:line-through; text-decoration-color:var(--faint); }

/* modal */
@keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
.fl-modal-bg { position:fixed; inset:0; z-index:100; display:grid; place-items:center; padding:20px; background:rgba(5,6,8,0.7); backdrop-filter:blur(6px); animation:fadeIn .2s ease; }
.fl-modal { width:100%; max-width:520px; max-height:90vh; overflow-y:auto; padding:24px; border-radius:20px; background:linear-gradient(165deg,#14161b,#0c0d11); border:1px solid var(--border-2); box-shadow:0 30px 80px rgba(0,0,0,0.6); animation:modalUp .28s cubic-bezier(.2,.9,.3,1); }
@keyframes modalUp { from{opacity:0; transform:translateY(20px) scale(.97);} to{opacity:1; transform:none;} }
.fl-modal-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
.fl-modal-head h3 { margin:0; font-family:var(--font-d); font-weight:700; font-size:20px; }
.fl-modal-head button { background:none; border:none; color:var(--muted); cursor:pointer; }
.fl-modal label { display:block; font-size:12px; font-weight:600; color:var(--muted); margin:14px 0 6px; }
.fl-opt { color:var(--faint); font-weight:400; }
.fl-modal input, .fl-modal textarea, .fl-modal select { width:100%; padding:11px 13px; border-radius:10px; border:1px solid var(--border); background:rgba(255,255,255,0.04); color:var(--text); font-family:var(--font-b); font-size:14px; outline:none; resize:vertical; }
.fl-modal textarea.mono { font-family:var(--font-m); font-size:12.5px; }
.fl-modal input:focus, .fl-modal textarea:focus, .fl-modal select:focus { border-color:rgba(47,107,255,0.55); box-shadow:0 0 0 3px var(--blue-dim); }
.fl-modal-row { display:flex; gap:12px; } .fl-modal-row > div { flex:1; }
.fl-modal-actions { display:flex; justify-content:flex-end; gap:10px; margin-top:20px; }
.fl-modal-note { font-size:11.5px; color:var(--faint); margin:13px 0 0; }

@media (max-width:680px) {
  .fl-cl-groups { columns:1; }
  .fl-q { font-size:22px; }
  .fl-a { font-size:17px; }
  .fl-card { height:380px; }
  .fl-face { padding:24px; }
  .fl-nav { width:38px; height:38px; }
  .fl-select { max-width:48%; flex:1; }
  .fl-btn.known { font-size:13px; padding:0 14px; }
}
`;
