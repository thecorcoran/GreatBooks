# Great Books at Home

A free four-year Great Books course for homeschool high schoolers, following the [Angelicum Academy sequence](https://greatbooksacademy.org/great-books-program/great-books-readings/). Each work is paired with a free text and, where LibriVox has one, a recording of the same translation. The course adds a week-by-week plan, a discussion guide for every reading, four essays a year with a marking guide, and a printable record.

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
  * Medieval epic (*Dante's Divine Comedy* — trans. Longfellow)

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

## How it works

* Plain HTML, CSS and JavaScript. Run `npm run build` before you commit, so visitors' browsers fetch the changed files.
* `js/data.js` holds every reading. A reading has one or more `works`, and each work has its own translator, text link and recording.
* `js/course.js` holds the weekly assignments, table guides, essay questions and marking guide, keyed by the ids in `data.js`.
* `?grade=10` opens a year and `?q=augustine` opens a search. `#the-iliad` jumps to a reading.
* Progress, marks and names are stored in the visitor's own browser, with a backup file they can save. The site collects nothing.
* Learning Folk's `writing/great-books/build_weeks.py` reads `js/data.js`. The last lines of that file keep the older field names it needs.

## Changing a link

```bash
npm test         # checks the data file is complete
npm run check    # goes online and prints what every link really points to
npm run build    # run before every commit: refreshes file versions and the preview
```

Run `npm run check` and read what it prints. A link that loads can still be the wrong book.
