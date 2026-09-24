# Great Books Open Audio Directory

An interactive, curated web directory of the 4-year classical Great Books sequence aligned with the [Angelicum Academy / Great Books Program](https://greatbooksacademy.org/great-books-program/great-books-readings/) curriculum (Grades 9–12 / 8 semesters).

---

## Overview

This project provides high school and college students, educators, and independent learners with direct access to canonical texts paired with synchronized open-source audiobooks. Every entry is audited for **1:1 translation parity**—ensuring the text edition matches the exact translation spoken by the narrator.

---

## 4-Year Curriculum Scope

* **9th Grade: The Ancient Greeks (Semesters I & II)**
  * Epic poetry (*The Iliad*, *The Odyssey* — trans. Samuel Butler)
  * Greek tragedy (*The Oresteia*, *The Theban Plays*, *Medea*, *The Bacchae*)
  * Classical history (*Herodotus*, *Thucydides*)
  * Socratic philosophy (*Plato's Republic*, *Symposium*, *Trial & Death of Socrates*)
  * Ancient science & ethics (*Aristotle's Ethics & Poetics*, *Hippocrates*, *Euclid's Elements*)

* **10th Grade: Ancient Romans & The Early Church (Semesters I & II)**
  * Roman epic & history (*Virgil's Aeneid*, *Livy*, *Julius Caesar*, *Tacitus*)
  * Stoic philosophy (*Cicero*, *Marcus Aurelius*, *Epictetus*)
  * Patristics & Christian thought (*St. Augustine's Confessions & City of God*, *Boethius*, *Bede*)
  * Medieval epic (*Dante's Divine Comedy* — trans. Henry Francis Cary)

* **11th Grade: High Middle Ages to Renaissance & Enlightenment**
  * Medieval literature & scholasticism (*Chaucer's Canterbury Tales*, *Aquinas's Summa Theologiae*)
  * Renaissance humanism (*Machiavelli's The Prince*, *More's Utopia*, *Erasmus*, *Cervantes' Don Quixote*)
  * Shakespearean drama (*Midsummer Night's Dream*, *Julius Caesar*, *Henry V*, *Romeo and Juliet*)
  * Early modern philosophy & poetry (*St. Teresa of Ávila*, *Descartes*, *Hobbes*, *Milton's Paradise Lost*, *Pascal's Pensées*)

* **12th Grade: Enlightenment to the Modern Era**
  * Shakespearean tragedies (*Hamlet*, *Macbeth*, *King Lear*, *The Tempest*)
  * Neoclassical drama (*Molière's Tartuffe*, *Racine's Phaedra*)
  * Political philosophy (*Locke*, *Rousseau's Social Contract*, *Federalist Papers*, *Tocqueville*)
  * German idealism & 19th-century realism (*Kant*, *Goethe's Faust*, *Hegel*, *Tolstoy's War and Peace*, *Dostoevsky's Brothers Karamazov*)
  * 20th-century classics (*Darwin*, *Twain*, *Orwell*, *Einstein*, *Willa Cather*)

---

## Key Features

* **Multi-Source Verified Audio**: Direct links to full audiobooks on YouTube and embedded streaming players on Internet Archive with free `.mp3` and `.m4b` downloads.
* **Exact Text Parity**: Project Gutenberg and CCEL links mapped to the matching translator.
* **Global Cross-Grade Search**: Instant, debounced filtering across all 4 grades with one-click grade switching.
* **Deep Linking & State Sync**: Browser URL query parameters (`?grade=10&q=augustine`) support bookmarking and history navigation.
* **Production-Grade Styling**: High-performance CSS without runtime script bloat.
* **Full Accessibility (WCAG 2.1 AA)**: Semantic ARIA tabs, keyboard traps, and screen-reader link descriptions.
* **Automated Single-File Bundler**: Generate an offline standalone HTML distribution with one command.

---

## Developer Workflows

```bash
# Run automated data integrity and link parity audit
npm test
# or: npm run audit

# Compile single-file standalone offline preview
npm run build
```

---

## Project Structure

```text
GreatBooks/
├── index.html                        # Production HTML layout with accessible ARIA landmarks
├── css/
│   └── styles.css                    # Production stylesheet with typography & responsive grid
├── js/
│   ├── data.js                       # 4-year curriculum database with verified, distinct URLs
│   └── app.js                        # State manager, URL router, search index, and UI controller
├── scripts/
│   ├── audit-data.js                 # Data integrity and duplicate URL validation test suite
│   └── build-standalone.js           # Automated compiler generating standalone preview bundle
├── GreatBooks_Standalone_Preview.html # Single-file bundled preview for offline reading
├── package.json                      # Build & audit scripts
└── README.md
```
