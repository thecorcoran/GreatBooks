/**
 * The course itself: a week-by-week plan and table guide for every reading,
 * four essays a year, and the marking guide. Keys in `guides` match the ids in data.js.
 */
const course = {
  "guides": {
    "theogony-prometheus-bound": {
      "weeks": [
        "Theogony, the opening on the Muses, the birth of the gods, and Prometheus and the first woman. Then Prometheus Bound, whole."
      ],
      "before": "Hesiod tells how the world came to be ordered: gods are born, sons overthrow fathers, and Zeus wins and keeps his throne. Aeschylus picks up one enemy of that order, the titan Prometheus, chained to a rock for giving fire to men. The two poets do not see Zeus the same way, and that is the thing to talk about.",
      "headsUp": "The Theogony's succession story is violent, including the castration of Ouranos.",
      "open": "Is Zeus a good king?",
      "follow": [
        "Hesiod's Muses say they can tell lies that sound like truth, and the truth when they wish (near line 27). Why would a poet begin by admitting that?",
        "Hesiod shows Prometheus as a trickster who brings trouble on men. Aeschylus shows a benefactor. Which details does each poet choose to make his case?",
        "Prometheus says he gave men blind hopes along with fire. Is that a gift?"
      ],
      "close": "When is it right to disobey a lawful ruler, and what should the person who disobeys be ready to accept?"
    },
    "the-iliad": {
      "weeks": [
        "Books 1, 6 and 9. With more time, read straight through Book 12.",
        "Books 16, 18, 22 and 24. With more time, read everything from 13 on."
      ],
      "before": "The war is in its tenth year. The poem covers only a few weeks of it, and Troy has not fallen when it ends. Agamemnon takes a captive woman, Briseis, from Achilles, and Achilles stops fighting. Everything else follows from that anger.",
      "open": "Is Achilles right to leave the battle?",
      "follow": [
        "In Book 9 he is offered gifts beyond counting and refuses them. What does he want that they are not offering?",
        "Hector meets his wife and baby son at the gate in Book 6, then goes back out. Does he choose well?",
        "In Book 24 Priam kisses the hands of the man who killed his son. What changes in Achilles, and what does not?"
      ],
      "close": "What do you owe to people who have wronged you in public?"
    },
    "the-odyssey": {
      "weeks": [
        "Books 1, 5, and 9 to 12.",
        "Books 16, 19, and 21 to 23. With more time, add 13, 14 and 24."
      ],
      "before": "Ten years after Troy fell, Odysseus is still not home. Suitors are eating up his house and pressing his wife, Penelope, to marry one of them. His son has grown up without him. The poem starts with the son, not the hero.",
      "open": "What does Odysseus want so much that he turns down a goddess and immortality to get it?",
      "follow": [
        "In Book 9 he escapes the Cyclops by calling himself Nobody, then shouts his real name from the ship. Why?",
        "Penelope tests him with the bed in Book 23. Why does she need to, after everything else he has shown her?",
        "The suitors all die, and so do the maids who slept with them. Is it justice?"
      ],
      "close": "Odysseus lies constantly and is still called good. Can cunning be a virtue?"
    },
    "the-oresteia-agamemnon-libation-bearers": {
      "weeks": [
        "All three plays in order, about one every other day. If time is short, read Agamemnon and Eumenides whole and the middle play quickly."
      ],
      "before": "Agamemnon sacrificed his daughter Iphigenia so the fleet could sail to Troy. Ten years later he comes home, and his wife kills him. Their son must avenge his father by killing his mother. The last play puts the whole question before a court.",
      "open": "Could anyone in this family have stopped the killing?",
      "follow": [
        "Clytemnestra gives reasons for the murder. How good are they?",
        "Orestes hesitates before his mother in the second play and asks his friend what to do. What decides him?",
        "The jury splits evenly and Athena breaks the tie. Are you satisfied by her reason?"
      ],
      "close": "What does a court give an injured person that revenge cannot? What does it fail to give?"
    },
    "the-trojan-women-alcestis": {
      "weeks": [
        "The Trojan Women in the first half of the week, Alcestis in the second."
      ],
      "before": "The first play begins after Troy has fallen, with the captured women waiting to learn who will own them. In the second, King Admetus may escape death if someone will die in his place, and his wife agrees. One play has almost no hope in it. The other ends strangely well.",
      "open": "Admetus lets his wife die for him. Can he still be a good man?",
      "follow": [
        "The Greeks decide that Hector's small son must die. What reasons do they give, and does anyone believe them?",
        "Helen defends herself before Menelaus. What is the strongest thing she says?",
        "Admetus takes Heracles in as a guest without telling him there has been a death. Is that kindness or something else?"
      ],
      "close": "Euripides was an Athenian showing Athenians what Greeks did at Troy. What is a poet doing when he makes his own side look guilty?"
    },
    "aesops-fables": {
      "weeks": [
        "Thirty or so fables, including The Wolf and the Lamb, The Town Mouse and the Country Mouse, The Hare and the Tortoise, and The Belly and the Members. Read some aloud. This is a light week, so finish your first essay."
      ],
      "before": "These are short, old and hard to argue with. Cover the moral with your hand, and have someone else say what it ought to be before you look.",
      "open": "Which fable is the most true? Which one is wrong?",
      "follow": [
        "In The Wolf and the Lamb the wolf keeps offering reasons before he eats. Why does he bother?",
        "Pick a fable and give it a different moral that fits just as well. What does that tell you about fables?",
        "Most of these animals are punished for one fault. Which fault turns up the most?"
      ],
      "close": "Why would anyone tell the truth by way of a talking animal?"
    },
    "oedipus-rex-oedipus-at-colonus": {
      "weeks": [
        "Oedipus Rex early in the week, in one sitting if you can. Oedipus at Colonus in the second half."
      ],
      "before": "Everyone in the first audience knew the ending: Oedipus has killed his father and married his mother without knowing it. The suspense is in watching him find out. The second play comes years later, when he is blind, old and looking for a place to die.",
      "headsUp": "The plot turns on incest and a suicide, both reported and not shown.",
      "open": "Is Oedipus guilty?",
      "follow": [
        "Tiresias, Jocasta and the shepherd each beg him to stop asking. Why won't he?",
        "Jocasta seems to understand before he does. Find the moment.",
        "At Colonus he says he suffered his deeds more than he did them. Is he right, or is he excusing himself?"
      ],
      "close": "Would you want to know a terrible truth about yourself if everyone else was willing to keep it from you?"
    },
    "antigone-hippolytus": {
      "weeks": [
        "Antigone in the first half of the week, Hippolytus in the second."
      ],
      "before": "Antigone's two brothers have killed each other in a war over Thebes. The new king, Creon, honors one and forbids anyone to bury the other. Hippolytus is a different sort of trouble: a chaste young man, a stepmother in love with him, and an insulted goddess.",
      "headsUp": "Both plays include suicides. Hippolytus turns on a stepmother's desire and a false accusation of rape.",
      "open": "Creon has a city to hold together after a civil war. Does he have a point?",
      "follow": [
        "Antigone says there are unwritten laws older than any king's (around line 450). How does she know what they are?",
        "Ismene refuses to help and later wants to share the punishment. Why does Antigone turn her away?",
        "Hippolytus is pure and he knows it. What is wrong with him, if anything?"
      ],
      "close": "Who had the better claim to be obeyed in Thebes, and how would an ordinary citizen have been able to tell?"
    },
    "the-histories": {
      "weeks": [
        "Book 1, chapters 1 to 94: Croesus, Solon and the oracle.",
        "The rest of Book 1: the rise of Cyrus and the Persians.",
        "Book 7: Xerxes, the crossing into Greece, and Thermopylae.",
        "Book 8: Salamis. Then look back over the whole."
      ],
      "before": "Herodotus set out to learn why Greeks and Persians fought, and he traveled and asked. He often gives two or three versions of a story and says which one he believes. The word he used for his work meant \"inquiry\".",
      "open": "Solon tells the richest king in the world that he cannot be called happy yet. Is Solon right?",
      "follow": [
        "Croesus asks the oracle a question and hears what he wants to hear. Whose fault is the disaster?",
        "Demaratus tells Xerxes that the Spartans are free but have a master, the law (Book 7). What does he mean?",
        "Xerxes weeps as he looks over his army. Why, and what does he do next?"
      ],
      "close": "Herodotus reports stories he does not believe. Should a historian do that?"
    },
    "greek-lives-lycurgus-solon-pericles-alci": {
      "weeks": [
        "Lycurgus and Solon first, then Pericles. Read Alcibiades if you have time, because he is the most fun."
      ],
      "before": "Plutarch wrote five hundred years after most of these men. He says plainly that he is writing lives and not histories, and that a joke or a small act may show a man better than a battle does. Lycurgus shaped Sparta, and Solon and Pericles shaped Athens.",
      "open": "Would you rather be raised in Lycurgus's Sparta or Solon's Athens?",
      "follow": [
        "Spartan boys were taken from home at seven. What did Lycurgus think a family could not do?",
        "Solon refused to become a tyrant when he had the chance. What did he gain and lose?",
        "Pericles spent the allies' money on temples. Was it theft?"
      ],
      "close": "How far should a state go in making its people good?"
    },
    "medea-the-bacchae": {
      "weeks": [
        "Medea first, then The Bacchae."
      ],
      "before": "Medea gave up her home and family for Jason, and now he is leaving her for a king's daughter. The Bacchae is about a young ruler who will not honor a new god, Dionysus, when he comes to town. In both plays someone powerful fails to see who is standing in front of him.",
      "headsUp": "Medea kills her own children, and a mother in The Bacchae kills her son. Both happen offstage and are described.",
      "open": "When Medea has decided, does she know that what she is doing is wrong?",
      "follow": [
        "Jason argues that he is remarrying for everyone's good. Take his speech apart.",
        "Pentheus is warned several times. Why can't he hear it?",
        "What does he want to see on the mountain?"
      ],
      "close": "Can reason alone keep a person, or a city, sane?"
    },
    "the-peloponnesian-war": {
      "weeks": [
        "Book 1, chapters 1 to 23, then the debate at Sparta. Book 2 through the funeral oration and the plague (2.34 to 2.54).",
        "The end of Book 2, on Pericles. Then the Melian Dialogue in Book 5 (5.84 to 5.116)."
      ],
      "before": "Thucydides was an Athenian general who was exiled for losing a city. He wrote about a war he had seen, between Athens at sea and Sparta on land, and he left the gods out of it. He admits that he gave speakers the words the occasion seemed to him to call for.",
      "open": "The Athenians tell the Melians that the strong do what they can and the weak suffer what they must. Is that simply true?",
      "follow": [
        "He sets the plague directly after Pericles praises Athens. What does that do to the speech?",
        "What happened to words, manners and burials when people expected to die (2.52 and 2.53)?",
        "The Melians trust in hope and in the Spartans. Were they fools or brave?"
      ],
      "close": "Can a city that rules others by fear remain free at home?"
    },
    "fragments-heraclitus-parmenides-anaxagor": {
      "weeks": [
        "Burnet's chapter on Heraclitus, reading only the fragments first and his commentary after. Then the poem of Parmenides, and a few pages of Anaxagoras."
      ],
      "before": "These are scraps, saved because later writers quoted them. They are among the first people we know of who asked what everything is without telling a story about gods. Read each fragment three times. Expect to be puzzled.",
      "open": "Heraclitus says you cannot step twice into the same river. Is it the same river or not?",
      "follow": [
        "Parmenides argues that change is impossible. Try to find the exact step where you stop agreeing.",
        "Heraclitus says that listening to the Word, and not to him, it is wise to agree that all things are one. What could he mean by the Word?",
        "Anaxagoras puts Mind over everything. What problem does that solve?"
      ],
      "close": "If your senses and a good argument disagree, which do you trust?"
    },
    "ion-meno-gorgias": {
      "weeks": [
        "Ion, then Meno.",
        "Gorgias. If time is short, read the opening with Gorgias, then the part with Callicles."
      ],
      "before": "Socrates asks people to explain what they are famous for. Ion recites Homer, Meno wants to know how people become good, and Gorgias teaches persuasion for pay. None of them can say what it is that they know.",
      "open": "Can goodness be taught?",
      "follow": [
        "Socrates questions Meno's slave about a square and says he taught him nothing. Is that fair?",
        "Socrates claims it is worse to do wrong than to suffer it. What does Polus think is absurd about that?",
        "Callicles says philosophy is fine for the young and shameful in a grown man. What is he afraid of?"
      ],
      "close": "What is the difference between persuading someone and teaching him?"
    },
    "the-republic": {
      "weeks": [
        "Book 1, and Book 2 through the ring of Gyges and the first city. Then the end of Book 4, on the three parts of the soul.",
        "Book 7, the cave. Then Book 10, on the poets and the myth of Er."
      ],
      "before": "The question is whether a just life is better than an unjust one, even if the just man is hated and the unjust man is admired. To answer it, Socrates builds an imaginary city so that justice can be seen in large letters. Keep asking how the city is like a soul.",
      "open": "If you had a ring that made you invisible, would you stay honest?",
      "follow": [
        "Thrasymachus says justice is the advantage of the stronger. Where does Socrates catch him, and does it hold?",
        "Why does the freed prisoner have to be dragged up out of the cave, and why does he go back?",
        "Socrates would send Homer away from his city. You have just read Homer. Answer him."
      ],
      "close": "Is it possible to know what is good and not do it?"
    },
    "symposium": {
      "weeks": [
        "The whole dialogue. Read it like a play and give out parts if you can."
      ],
      "before": "At a drinking party in Athens each guest gives a speech in praise of love. One is comic, one is flowery, and Socrates repeats what he says a wise woman named Diotima taught him. Then Alcibiades arrives drunk and praises Socrates instead.",
      "headsUp": "The speakers take for granted, and often praise, love between men and youths, as was common among wealthy Athenians. Read ahead and decide how you want to talk about it.",
      "open": "Which speech is closest to the truth about love?",
      "follow": [
        "Aristophanes says we are each half of something and looking for the rest. What does that story get right?",
        "Diotima describes a ladder, from one beautiful body up to beauty itself. Is anyone left behind on the way?",
        "Why does Plato let a drunk man have nearly the last word?"
      ],
      "close": "Do we love people for their good qualities, or for themselves?"
    },
    "trial-death-of-socrates-apology-euthyphr": {
      "weeks": [
        "Euthyphro and the Apology.",
        "Crito, read aloud together. Then the beginning and end of the Phaedo, with the arguments between if you have time."
      ],
      "before": "In 399 BC an Athenian jury condemned Socrates for impiety and for corrupting the young. These four dialogues follow him from the courthouse steps to the hemlock. He was seventy.",
      "open": "Did Socrates want to be condemned?",
      "follow": [
        "Is something holy because the gods love it, or do they love it because it is holy (Euthyphro 10a)? Why does it matter?",
        "He tells the jury that the unexamined life is not worth living. Is that too harsh?",
        "In Crito the Laws speak. What do they say he owes them? Do you agree?"
      ],
      "close": "Socrates disobeyed one kind of order and submitted to another. Where is the line? Compare Antigone."
    },
    "poetics-nicomachean-ethics-on-the-soul": {
      "weeks": [
        "Poetics, chapters 1 to 15. Test it against Oedipus Rex.",
        "Ethics, Book 1 and Book 2. Then On the Soul, Book 2, chapters 1 to 3."
      ],
      "before": "Aristotle was Plato's student and disagreed with him often. These read like lecture notes, because they probably are. He starts from what people already say and sorts it out, so go slowly and keep asking for an example.",
      "open": "Aristotle says everyone wants happiness and hardly anyone agrees what it is. What does he think it is?",
      "follow": [
        "We become just by doing just acts. How can you do them before you are just?",
        "Virtue is a middle between too much and too little. Try it on courage, then on honesty.",
        "The Poetics says plot matters more than character. Does Oedipus prove it?"
      ],
      "close": "Is a person responsible for the character he has?"
    },
    "lives-aristides-alexander-the-great": {
      "weeks": [
        "Aristides, which is short. Then Alexander, which is long and moves quickly."
      ],
      "before": "Aristides was called the Just and was banished for it. Alexander had Aristotle for a teacher and conquered most of the known world before he was thirty-three. You have now read enough to judge both men by several standards.",
      "open": "Was Alexander great?",
      "follow": [
        "A man votes to banish Aristides because he is tired of hearing him called the Just. What is Plutarch showing us?",
        "Alexander tames a horse by noticing its shadow. What does the story promise about him? Does he keep the promise?",
        "What goes wrong in Alexander after Persia?"
      ],
      "close": "Which would Aristotle have been prouder to have taught?"
    },
    "the-oath-ancient-medicine-elements": {
      "weeks": [
        "The Oath and On Ancient Medicine. Then Euclid, Book 1: the definitions, postulates, and propositions 1 to 5, drawn by hand.",
        "Euclid, Book 1, as many propositions as you can work, ending with 47. Have someone explain 47 at the blackboard or the kitchen table."
      ],
      "before": "The doctor and the geometer both want knowledge that can be trusted, and they go about it differently. One watches the sick. The other begins from a few statements and permits nothing that does not follow. Euclid must be drawn, not only read.",
      "open": "Which do you know with more certainty, that the sun will rise or that the angles of a triangle make two right angles?",
      "follow": [
        "What does the Oath forbid, and what sort of doctor does it assume we need protecting from?",
        "Euclid asks us to grant five things. Is there one you would rather not grant?",
        "Why does proposition 1 come first?"
      ],
      "close": "Look back at the whole year. What did the Greeks want most to know?"
    },
    "the-aeneid": {
      "weeks": [
        "Books 1, 2 and 4.",
        "Books 6 and 12. With more time, add 8 and 9."
      ],
      "before": "Aeneas escapes burning Troy with his father on his back and is told he must found a people in Italy. Virgil wrote for the first emperor, Augustus, and knew Homer by heart. Watch for the places where he borrows from Homer and changes something.",
      "headsUp": "Book 4 ends with Dido's suicide.",
      "open": "Does Aeneas do right in leaving Dido?",
      "follow": [
        "Aeneas is praised again and again for duty. What does it cost him, and who else pays?",
        "In Book 6 his father tells him what Rome is for. Compare what Achilles lived for.",
        "The poem ends on a killing. Why there, and is it just?"
      ],
      "close": "Is Virgil praising Rome or grieving over it?"
    },
    "history-of-rome-ab-urbe-condita": {
      "weeks": [
        "The preface, and Book 1 through the reign of Numa.",
        "The rest of Book 1, to the fall of the kings. Then Horatius, Scaevola and Cloelia early in Book 2."
      ],
      "before": "Livy began writing as the Republic was ending. He admits the oldest stories are closer to poetry than fact, and tells them anyway, because he thinks a people needs examples to imitate and avoid.",
      "headsUp": "The kings fall because of the rape and suicide of Lucretia (1.57 to 1.60).",
      "open": "Rome begins with a brother killing a brother. What does Livy want us to think of that?",
      "follow": [
        "He says his own times can bear neither their vices nor the cure. What does he mean?",
        "Numa gives the Romans religion after Romulus gives them war. Which mattered more?",
        "Why does Lucretia's death bring down a king when so many other crimes did not?"
      ],
      "close": "Is it good for a country to teach founding stories that may not have happened?"
    },
    "roman-lives-romulus-numa-pompilius-corio": {
      "weeks": [
        "Numa and Coriolanus. Then Caesar."
      ],
      "before": "Plutarch gives you a founder, a lawgiver, a proud soldier and the man who ended the Republic. You met the first two in Livy, so compare. Coriolanus and Caesar will come back in Shakespeare next year.",
      "open": "Which of these men would you trust with power?",
      "follow": [
        "Numa claimed to take advice from a goddess. Does it matter whether it was true?",
        "Coriolanus will not ask the people for their votes with any grace. Is that honesty or pride?",
        "What did Caesar's friends see that he did not on the day he died?"
      ],
      "close": "Did Rome make these men, or did they make Rome?"
    },
    "the-conquest-of-gaul-commentaries": {
      "weeks": [
        "Book 1, chapters 1 to 29. The landing in Britain in Book 4. The siege of Alesia at the end of Book 7."
      ],
      "before": "Caesar wrote these reports about his own war for readers back in Rome, and called himself \"Caesar\" the whole way through. The style is famously plain. He was building a career while he wrote it.",
      "open": "What does Caesar want you to believe about Caesar?",
      "follow": [
        "What reason does he give for entering the war against the Helvetii? Do you believe it?",
        "Find a place where he praises an enemy. What does the praise do for him?",
        "Vercingetorix gives himself up. How does Caesar tell it, and what does he leave out?"
      ],
      "close": "How can you tell when a plain, factual account is trying to persuade you?"
    },
    "late-republic-lives-cato-the-younger-ant": {
      "weeks": [
        "Cicero, and the end of Cato the Younger. Then Antony or Brutus, whichever you would rather have next to Shakespeare later."
      ],
      "before": "The Republic is dying, and these men lived through it on different sides. Cato would not bend, Cicero bent and regretted it, Brutus struck, and Antony spent everything. All four died by violence.",
      "headsUp": "Cato's suicide is described in detail, and Brutus and Antony also take their own lives. If this is a tender subject in your house, read ahead.",
      "open": "Who served the Republic best?",
      "follow": [
        "Cato would rather lose than compromise. Did that help or hurt what he loved?",
        "Cicero was brilliant and vain. Does the vanity spoil the service?",
        "Plutarch says Brutus acted from principle. Is that enough to excuse him?"
      ],
      "close": "What should a good person do when his country is past saving?"
    },
    "on-duties-de-officiis-on-friendship-lael": {
      "weeks": [
        "On Duties, Book 1, sections 1 to 60, and Book 3, sections 1 to 60. Then On Friendship."
      ],
      "before": "Cicero wrote On Duties as a letter to his son, who was studying in Athens and not working very hard. Caesar was dead and Cicero had about a year to live. He asks what to do when the right thing and the useful thing seem to be at odds.",
      "open": "Can the right thing and the useful thing ever really conflict?",
      "follow": [
        "The grain merchant knows other ships are coming with food. Must he tell the buyers (Book 3)?",
        "What does Cicero say we owe to an enemy?",
        "He says friendship can exist only between good people. Is that true of your friendships?"
      ],
      "close": "Is it more important to be a good friend or a good citizen?"
    },
    "the-annals-of-imperial-rome": {
      "weeks": [
        "Book 1, chapters 1 to 15. Book 14, chapters 1 to 13. Book 15, chapters 38 to 44 and 60 to 65."
      ],
      "before": "Tacitus was a senator who had survived a tyrant. He promises to write without anger or partiality, and then every sentence has an edge. Watch how he uses rumor.",
      "headsUp": "Book 14 covers Nero's murder of his mother, and mentions talk of incest. Book 15 describes executions and Seneca's forced suicide.",
      "open": "He says he writes without anger or partiality. Does he?",
      "follow": [
        "How did Augustus become a monarch without anyone seeming to notice?",
        "Nero punished the Christians for the fire. What does Tacitus think of them, and what does he think of their punishment?",
        "Who in these books keeps his dignity, and how?"
      ],
      "close": "How do free people get used to not being free?"
    },
    "on-the-nature-of-things-de-rerum-natura": {
      "weeks": [
        "Book 1, the opening to line 500. Book 2, the opening and the swerve of the atoms. Book 3, from line 830 to the end."
      ],
      "before": "Lucretius put a whole philosophy into verse: everything is atoms and empty space, the soul dies with the body, and so there is nothing to fear from death or the gods. He means it as good news. Later Christian writers argued with him for centuries.",
      "open": "Lucretius says death is nothing to us. Does his argument take away the fear?",
      "follow": [
        "He tells the story of Iphigenia to show what religion can persuade men to do. Is that a fair charge?",
        "Why does he need the atoms to swerve?",
        "He praises watching a storm at sea from the shore. Is that peace or hardness?"
      ],
      "close": "If the soul were only matter, what else would have to change in how we live?"
    },
    "discourses-meditations": {
      "weeks": [
        "The Enchiridion of Epictetus, which is short, and a few of the Discourses. Then Meditations, Books 2, 4 and 8."
      ],
      "before": "Epictetus had been a slave. Marcus Aurelius ruled the empire. They followed the same philosophy, Stoicism, which teaches that some things are up to us and most are not. Marcus was writing to himself.",
      "open": "What is really up to you?",
      "follow": [
        "Epictetus says to remind yourself, when you kiss your child, that you are kissing a mortal. Is that wise or cold?",
        "Marcus begins the day by expecting to meet rude and ungrateful people. Does it make him kinder?",
        "What would a Stoic say to Achilles?"
      ],
      "close": "Can a person be happy on the rack, as some Stoics claimed? Aristotle thought it was nonsense. Who is right?"
    },
    "almagest-natural-faculties-the-enneads": {
      "weeks": [
        "Plotinus, \"On Beauty\" (Ennead 1.6). Read it twice.",
        "Galen, On the Natural Faculties, Book 1.",
        "Ptolemy, the opening chapters of the Almagest, if your library has it. If not, spend the week outdoors at night, and draw where the moon and the brightest stars stand at the same hour each evening."
      ],
      "before": "Three late masters of what the Greeks began. Ptolemy describes the heavens as they appear from a still earth, with real mathematics. Galen studies what living bodies do. Plotinus, in the line of Plato, climbs from beautiful things to their source, and Augustine learned from him.",
      "open": "Why do some things strike us as beautiful?",
      "follow": [
        "Plotinus denies that beauty is only good proportion. What are his reasons?",
        "Galen thinks nature does nothing without skill. What evidence does he give?",
        "Ptolemy's system placed the planets quite well, and the earth is not at the center. Can a wrong theory be a good one?"
      ],
      "close": "Plotinus says that to see beauty, the soul must become beautiful. What would that mean on an ordinary Tuesday?"
    },
    "the-new-testament-the-apocalypse-of-st-j": {
      "weeks": [
        "The Gospel of Matthew, and John 1 to 3.",
        "John 13 to 21, Romans 8, 1 Corinthians 13, and Apocalypse 21 and 22."
      ],
      "before": "Most of these passages are familiar, and that is the difficulty. Read them this once in long stretches and in order, the way you have read everything else this year. Listen for what would have startled a Roman who had been brought up on Cicero.",
      "open": "What in the Sermon on the Mount would have sounded most strange to a Stoic?",
      "follow": [
        "John opens with the Word. You met that word in Heraclitus. What does John say about it that no Greek had said?",
        "Pilate asks what truth is and does not wait for an answer. Why not?",
        "Read 1 Corinthians 13 beside the Symposium. Are they talking about the same thing?"
      ],
      "close": "How does the Apocalypse end the story that Genesis began?"
    },
    "the-confessions": {
      "weeks": [
        "Books 1, 2 and 8, with as much of 3 to 7 as you can.",
        "Books 9, 10 and 11."
      ],
      "before": "Augustine was a bishop past forty when he wrote this, and he addresses all of it to God. We overhear. It is the story of a clever, restless young man who read many of the same books you have.",
      "headsUp": "He speaks frankly, though not graphically, of lust and of the woman he lived with.",
      "open": "Why does he spend so long on some stolen pears?",
      "follow": [
        "He prayed to be made chaste, but not yet. What was he afraid of losing?",
        "In the garden in Book 8, what holds him back when his mind is already made up?",
        "He wept for Dido as a schoolboy and was ashamed of it later. Was he right to be ashamed?"
      ],
      "close": "He says our heart is restless until it rests in God. Which of this year's authors would have agreed, and which would not?"
    },
    "the-consolation-of-philosophy": {
      "weeks": [
        "The whole book, which is short. If you must choose, read Books 1 and 2, the second half of 3, and the end of 5."
      ],
      "before": "Boethius held the highest office in the kingdom and was then thrown in prison to await execution. There he imagines Philosophy as a woman who comes to his bedside like a doctor. He was a Christian, and he argues here from reason alone.",
      "open": "Does Philosophy console him?",
      "follow": [
        "Fortune gives a speech in her own defense in Book 2. Is there an answer to it?",
        "Why is it a favor when luck turns bad?",
        "If God already knows what I will do tomorrow, am I free? Explain his answer in your own words."
      ],
      "close": "Boethius had faith and called on Philosophy. Why might he have written it that way?"
    },
    "the-city-of-god-de-civitate-dei": {
      "weeks": [
        "Book 1, chapters 1 to 20. Book 14, chapters 1 to 13 and 28.",
        "Book 19, chapters 4 to 17 and 24. Book 22, chapters 29 and 30."
      ],
      "before": "Rome was sacked in 410, and people blamed the Christians for abandoning the old gods. Augustine took more than ten years to answer. His answer is that two cities have been mixed together through all of history, and they are told apart by what they love.",
      "headsUp": "Book 1 discusses the rape of women during the sack, and whether suicide is permitted. Augustine defends the victims' innocence and says it is not.",
      "open": "Two loves made two cities. What are the two loves?",
      "follow": [
        "He says that without justice, kingdoms are only great robberies (Book 4, chapter 4). Is Rome one?",
        "Everyone wants peace, even robbers. What kind of peace does he mean by the calm that comes from order?",
        "Can you tell from outside which city a person belongs to?"
      ],
      "close": "What does a citizen of the City of God owe to his earthly country?"
    },
    "the-quran-selected-surahs": {
      "weeks": [
        "Surahs 1, 12 (Joseph), 19 (Mary), 112, and the verse of light (24:35). Then the opening pages of Surah 2."
      ],
      "before": "Muslims hold the Qur'an to be the speech of God, given in Arabic, and so regard any translation as an explanation of it and not the thing itself. It is not arranged as a story. It speaks of Abraham, Joseph, Mary and Jesus, sometimes in ways that will be familiar to Christian readers and sometimes in ways that differ sharply.",
      "open": "What does this book ask of the person who hears it?",
      "follow": [
        "Read Surah 12 beside Genesis 37 to 45. What is kept, and what has changed?",
        "What does Surah 19 say about Mary and Jesus? Where does it agree with the Gospels and where does it part from them?",
        "What do the verse of light and the opening of John have in common?"
      ],
      "close": "How do you read a book that others hold sacred and you may not, and do it both honestly and courteously?"
    },
    "ecclesiastical-history-of-the-english-pe": {
      "weeks": [
        "Book 1, chapters 23 to 34. Book 2, chapters 1 and 9 to 14. Book 4, chapters 23 and 24."
      ],
      "before": "Bede was a monk in the north of England, in the early 700s, and hardly ever left his monastery. He tells how the English became Christian, and he names his sources with care. There are miracles, politics and arguments about the date of Easter.",
      "open": "Why did King Edwin and his council accept the new faith?",
      "follow": [
        "One of the king's men compares life to a sparrow flying through a lit hall in winter. What is the argument in that picture?",
        "Pope Gregory says to keep the temples and change what is done in them. Was that wise?",
        "Caedmon is a cowherd who leaves the feast because he cannot sing. Why does Bede tell his story?"
      ],
      "close": "What makes a whole people change its mind?"
    },
    "sir-gawain-and-the-green-knight-sir-gala": {
      "weeks": [
        "The whole of Gawain, in four sittings, one for each part. Read \"Sir Galahad\" aloud at the end."
      ],
      "before": "A green stranger rides into Arthur's Christmas feast and offers a game: strike me now, and in a year I strike you back. Gawain accepts. Notice that he is tested in more than one place, and that he does not know which test is the real one.",
      "headsUp": "The lady of the castle tries to seduce Gawain. It is handled with humor and restraint.",
      "open": "Does Gawain fail?",
      "follow": [
        "Why does he keep the green girdle and say nothing about it?",
        "The Green Knight laughs and forgives him, and Gawain does not forgive himself. Who judges better?",
        "Arthur's court adopts the girdle as a badge of honor. Have they understood?"
      ],
      "close": "Is it better to be Tennyson's Galahad, who does not fall, or Gawain, who does?"
    },
    "the-imitation-of-christ": {
      "weeks": [
        "Book 1 in full, a few chapters a day, slowly. Then Book 2, chapters 1 to 12, and Book 3, chapter 5."
      ],
      "before": "This was written in the 1400s for people living a common religious life, and it has been one of the most widely read Christian books ever since. It is not an argument. Read a chapter, stop, and leave the rest for tomorrow.",
      "open": "He says he would rather feel contrition than know how to define it. Is he against learning?",
      "follow": [
        "Which of his warnings would Socrates have agreed with?",
        "He says that whenever he went among men he came back less a man. Is that true to your experience?",
        "Where is he hardest to accept?"
      ],
      "close": "You have spent two years on great books. What would Thomas à Kempis say to you about that?"
    },
    "the-divine-comedy-inferno-purgatorio-par": {
      "weeks": [
        "Inferno, cantos 1 to 5, 10, 26, and 32 to 34.",
        "Purgatorio, cantos 1, 2, 10, 11, and 27 to 31.",
        "Paradiso, cantos 1, 3, 11, and 30 to 33. Read the last canto aloud."
      ],
      "before": "Dante, lost halfway through life, is led by Virgil down through hell and up the mountain of purgatory, and then by Beatrice into heaven. The punishments are not random. Each one shows what the sin really was. You will meet nearly everyone you have read in two years.",
      "open": "Why does Virgil, who is so good a guide, not go to heaven?",
      "follow": [
        "Francesca tells her story so sweetly that Dante faints. Should we trust her?",
        "Ulysses is in hell, and he gives a magnificent speech about virtue and knowledge. What did he do wrong?",
        "Why are the souls in Purgatory glad to suffer?"
      ],
      "close": "At the end his desire and will are turned by the love that moves the sun and the other stars. How is that different from being forced?"
    },
    "the-canterbury-tales": {
      "weeks": [
        "The General Prologue, then the Knight's Tale.",
        "The Wife of Bath's Prologue and Tale, and the Pardoner's Prologue and Tale. The Miller's Tale if you choose it."
      ],
      "before": "Thirty or so pilgrims ride to the shrine of St. Thomas Becket and agree to tell stories on the way. Chaucer describes each of them as though he admired them all. Read the first eighteen lines in Middle English, out loud, even badly.",
      "headsUp": "The Miller's Tale is a crude bedroom farce, and the Wife of Bath speaks frankly about marriage and sex. Her tale opens with a rape. The other tales stand well without the Miller's.",
      "open": "Which pilgrim would you want to ride beside, and which one does Chaucer trust least?",
      "follow": [
        "The narrator calls nearly everyone worthy. Find a line where the praise is really blame.",
        "The Pardoner tells the pilgrims he is a cheat and then tries to sell them relics. Why?",
        "What does the Wife of Bath say women want? Does her tale prove it?"
      ],
      "close": "Can a bad man tell a story that does good?"
    },
    "summa-theologiae-treatise-on-god-treatis": {
      "weeks": [
        "First Part, question 1. Learn how an article is built: objections, the contrary, his answer, his replies.",
        "First Part, question 2: whether God exists.",
        "First Part, question 13, articles 1 to 6: how we can speak about God.",
        "First Part of the Second Part, questions 90 and 91: what law is, and its kinds.",
        "Questions 94 to 97: natural law and human law."
      ],
      "before": "Thomas wrote this for beginners in theology. Every article starts with the best arguments against his own position, and that is the habit to learn from him. Take one or two articles a day, and say the main answer aloud in your own words before going on.",
      "open": "Why does he begin with the objections?",
      "follow": [
        "Choose one of the five ways and explain it with nothing but things in the room.",
        "He defines law in one sentence at the end of 90, article 4. What would be missing if you took out any one part?",
        "When may a human law be disobeyed (question 96, article 4)? Bring back Antigone and Socrates."
      ],
      "close": "Take a question your family really disagrees about and write the objections fairly. Did anything change?"
    },
    "the-prince-il-principe": {
      "weeks": [
        "The whole book, which is short. Slow down at chapters 6, 7, 15 to 18, and 25."
      ],
      "before": "Machiavelli had served Florence, lost his post and been tortured, and he wrote this as a gift to the family that threw him out. He says he will describe how men do live and not how they ought to. People have argued ever since about whether he meant all of it.",
      "open": "Is he teaching princes to be wicked, or telling the rest of us what they already do?",
      "follow": [
        "Is it better to be loved or feared? Give his reasons before your own.",
        "He says a prince should seem religious. Why only seem?",
        "Fortune controls half of what happens to us, he says. What is the other half?"
      ],
      "close": "Could a ruler follow Thomas on law and still keep his throne?"
    },
    "utopia": {
      "weeks": [
        "Book 1, then Book 2."
      ],
      "before": "Thomas More was a lawyer, a joker and later a martyr. A traveler named Raphael describes an island with no private property and no lawyers. The name Utopia is a joke in Greek, \"no place\". It is hard to be sure when More is serious.",
      "open": "Would you live there?",
      "follow": [
        "In Book 1 Raphael says England makes thieves and then hangs them. How does he argue it?",
        "Should an honest man give advice to a king who will not listen? What does each side say?",
        "Find something in Utopia that More himself could not have approved. Why is it there?"
      ],
      "close": "Is it useful to describe a perfect place that cannot exist? Compare the Republic."
    },
    "the-praise-of-folly-moriae-encomium": {
      "weeks": [
        "The whole book, in about three sittings."
      ],
      "before": "Erasmus wrote this in a week or so while staying at Thomas More's house, and even the title is a pun on More's name. Folly is a goddess who gives a speech praising herself. She begins as a clown, turns savage on churchmen and scholars, and ends somewhere very different.",
      "open": "When is Folly right?",
      "follow": [
        "She claims nobody would marry or raise children without her. Is that only a joke?",
        "Whom does she attack most fiercely, and does the joking stop?",
        "At the end she speaks of the foolishness of the Cross. Is it still Folly talking?"
      ],
      "close": "What can a joke say that a sermon cannot?"
    },
    "revolutions-of-heavenly-spheres-novum-or": {
      "weeks": [
        "Copernicus's dedication to Pope Paul III. Then Bacon, Novum Organum, Book 1, aphorisms 1 to 70."
      ],
      "before": "Two men are asking permission to begin again. Copernicus moves the earth and is worried about how it will be received. Bacon thinks the mind itself is a crooked mirror, and he lists the ways that it bends what it sees.",
      "open": "Why was Copernicus afraid?",
      "follow": [
        "What reasons does he give for thinking the old astronomy had gone wrong?",
        "Bacon names four kinds of idols. Find one of each in your own thinking this week.",
        "Bacon wants knowledge that gives power over nature. What would Aristotle say that knowledge is for?"
      ],
      "close": "What was gained and what was lost when people stopped asking what things are for?"
    },
    "essays-essais": {
      "weeks": [
        "\"That to Study Philosophy Is to Learn to Die\", \"Of Cannibals\", and the last third of \"Of Experience\"."
      ],
      "before": "Montaigne left public life, shut himself in a tower with his books, and invented the essay, which is just the French for a try. His subject is himself. He wanders on purpose. Let him, and mark the sentence where you think he arrives.",
      "headsUp": "The first essay is about preparing for death, and \"Of Cannibals\" describes killing and eating captives.",
      "open": "What is he trying to do by writing about himself?",
      "follow": [
        "He says every man calls barbarous whatever is not his own practice. Does he believe that nothing is truly barbarous?",
        "Does he learn to die, or decide in the end to stop thinking about it?",
        "How is his self-examination different from Augustine's?"
      ],
      "close": "Is it possible to know yourself by writing? You have an essay due soon, so take notes."
    },
    "don-quixote-parts-i-ii": {
      "weeks": [
        "Part 1, chapters 1 to 8, 20, 22 and 52.",
        "Part 2, chapters 3, 10, 16, 17 and 74."
      ],
      "before": "A country gentleman reads too many romances, loses his grip and goes out to be a knight, taking along a farmer, Sancho, who has been promised an island. In Part 2 the people he meets have read Part 1. It is very funny, and at some point you may notice it is also sad.",
      "open": "Is Don Quixote a fool?",
      "follow": [
        "He frees the galley slaves in chapter 22. What was right and what was wrong in that?",
        "How do he and Sancho change each other?",
        "At the end he gives up knighthood and dies sane. Is it a happy ending?"
      ],
      "close": "What does a reader owe to the real world? You are a person who reads a great many books."
    },
    "a-midsummer-nights-dream-coriolanus": {
      "weeks": [
        "A Midsummer Night's Dream, whole. Take parts and read it aloud.",
        "Coriolanus, Acts 1 to 3.",
        "Coriolanus, Acts 4 and 5. Then go back to Plutarch and see what Shakespeare changed."
      ],
      "before": "One play is moonlight and mistakes, and the other is all daylight and pride. You already know Coriolanus from Plutarch. In both plays, look at what a crowd is and what it can be talked into.",
      "open": "In the Dream, does it matter which man marries which woman?",
      "follow": [
        "Bottom says no man can say what dream it was. Why is he the one to say it?",
        "Should Coriolanus have shown the people his wounds?",
        "His mother persuades him where no one else could. What does it cost him, and does she know?"
      ],
      "close": "Is it worse to be ruled by a proud man who is honest or a pleasant one who is not?"
    },
    "the-life-of-st-teresa-of-jesus-autobiogr": {
      "weeks": [
        "Chapters 1 to 10 quickly. Then 11 to 22 slowly, on the four ways of watering a garden."
      ],
      "before": "Teresa wrote because her confessors told her to, and she wrote fast, with no time to correct. She is practical and funny, and impatient with herself. She compares prayer to watering a garden: first from a well by the bucket, and at the last by rain.",
      "open": "Who does the work in each of the four waters?",
      "follow": [
        "She gave up prayer for a time, thinking herself unworthy of it. Why does she call that her worst mistake?",
        "How does she tell a true experience from an imagined one?",
        "Whose voice does she remind you of among the writers you have met, and how is she unlike them?"
      ],
      "close": "Bacon wanted knowledge by experiment. Is Teresa giving evidence? Of what?"
    },
    "julius-caesar-othello-henry-v": {
      "weeks": [
        "Julius Caesar, whole.",
        "Othello, Acts 1 to 3.",
        "Othello, Acts 4 and 5.",
        "Henry V, whole."
      ],
      "before": "These are three plays about persuasion. Antony turns a crowd, Iago turns one man, and Harry turns a frightened army. Watch how each is done, line by line. Watching a good film of one of them this month is time well spent.",
      "headsUp": "Othello ends with a husband killing his wife and then himself, and Iago's talk is often crude and racially insulting. Julius Caesar includes suicides.",
      "open": "Which of these three speakers is the most dangerous?",
      "follow": [
        "Brutus speaks to the crowd in prose and gives reasons. Why does he lose it?",
        "Iago offers several motives. Do you believe any of them?",
        "The night before battle a soldier tells the disguised king that he must answer for the men who die if his cause is not good (4.1). Does Henry answer him?"
      ],
      "close": "Is Henry V a good king? Use what you learned from Machiavelli and from Thomas."
    },
    "discourse-on-method-meditations-on-first": {
      "weeks": [
        "Discourse, parts 1 to 4. Then Meditations 1, 2 and 3. If time is short, choose the Meditations."
      ],
      "before": "Descartes had the best schooling in Europe and concluded that he was sure of nothing. He decides to doubt everything he can, just to see whether something is left standing. It is six days of thinking, so read one meditation a day and actually try it.",
      "open": "Is there anything you cannot doubt?",
      "follow": [
        "He watches a piece of wax melt. What does he think the wax proves?",
        "He finds that he exists as a thing that thinks. Has he a body yet?",
        "How does he get from himself to God, and how does that differ from Thomas, who starts from things that move?"
      ],
      "close": "What happens to a person who begins with doubt? Is there another place to begin?"
    },
    "leviathan": {
      "weeks": [
        "Part 1, chapters 13 to 15. Part 2, chapters 17, 18 and 21."
      ],
      "before": "Hobbes lived through the English civil war and wanted, above all, never to see another. He asks what life would be with no government whatever, and his answer is famous. From there he argues that nearly any ruler is better than none.",
      "open": "Is Hobbes right about what people are like when nobody is in charge?",
      "follow": [
        "He tells you to consider that you lock your doors. What does it prove?",
        "Why must the sovereign's power be undivided?",
        "Is there anything the sovereign cannot command you to do?"
      ],
      "close": "Thomas said law is for the common good. What is it for in Hobbes? Who has the better account of your own town?"
    },
    "paradise-lost": {
      "weeks": [
        "Books 1, 2 and 4.",
        "Books 9, 10 and 12, with 3 if you can."
      ],
      "before": "Milton was blind and on the losing side of a revolution when he composed this, dictating it in the mornings. He means to explain God's ways to men. He gives Satan the best speeches at the start, and readers have quarreled about that ever since. Read it aloud, because the sentences are long and the sound will carry you.",
      "open": "Is Satan the hero?",
      "follow": [
        "He says the mind is its own place and can make a heaven of hell. What does Book 4 show about that?",
        "Why does Eve eat, and why does Adam? Are they the same sin?",
        "What do Adam and Eve have as they leave that they did not have before?"
      ],
      "close": "Was the fall in any sense fortunate?"
    },
    "pensees-romeo-and-juliet": {
      "weeks": [
        "Pensées, fragments 72, 139, 206, 233, 277, 347 and 553. Pick a dozen more by opening the book at random.",
        "Romeo and Juliet, whole, aloud."
      ],
      "before": "Pascal was a mathematician who built one of the first calculating machines and died at thirty-nine, leaving hundreds of scraps for a book he never wrote. We read the scraps. After him the year ends with two young people who do not stop to think.",
      "headsUp": "Romeo and Juliet both die by suicide. If that is a tender subject in your house, talk before you read.",
      "open": "Pascal says all our misery comes from not being able to sit quietly in a room. Is he right?",
      "follow": [
        "Man is a reed, he says, but a thinking reed. What is our greatness, according to him?",
        "What reasons does the heart have that reason does not know?",
        "Whose fault is it that Romeo and Juliet die? Make a list and put it in order."
      ],
      "close": "Look back at the year, from Chaucer to here. When did the world begin to feel like ours?"
    },
    "hamlet-macbeth-king-lear": {
      "weeks": [
        "Hamlet.",
        "Macbeth.",
        "King Lear."
      ],
      "before": "Three of the greatest tragedies in English, one a week. Hamlet cannot act, Macbeth cannot stop, and Lear cannot see. That is too simple, so begin by finding out where it breaks down. See at least one performed, on film if not on a stage.",
      "headsUp": "Hamlet speaks about suicide, and Ophelia drowns, perhaps by her own act. Macbeth includes the murder of children. In Lear a man is blinded on stage.",
      "open": "Why does Hamlet wait?",
      "follow": [
        "How much of what Macbeth does is caused by the witches?",
        "Cordelia is asked how much she loves her father and says, \"Nothing.\" Is she wrong?",
        "Where does Lear begin to see? What does he see first?"
      ],
      "close": "Aristotle said that tragedy brings pity and fear. Which of the three did it to you, and at what line?"
    },
    "tartuffe-phaedra": {
      "weeks": [
        "Tartuffe, then Phaedra."
      ],
      "before": "Two French plays, a comedy and a tragedy. A religious fraud takes over a household, and only the father is fooled. In the other, Racine retells the story you read in ninth grade as Hippolytus, and moves the weight onto the stepmother.",
      "headsUp": "Tartuffe tries to seduce his host's wife, in a comic scene. Phaedra concerns a stepmother's passion and includes suicide.",
      "open": "Everyone else can see through Tartuffe. Why can't Orgon?",
      "follow": [
        "Molière was accused of mocking religion. Is he?",
        "Compare Phaedra with Euripides' play. Who is guilty now?",
        "Phaedra knows exactly what is wrong with her. Why doesn't it help?"
      ],
      "close": "How do you tell a good person from someone acting like one?"
    },
    "the-tempest": {
      "weeks": [
        "The whole play, aloud. There is time this week to do it twice."
      ],
      "before": "This is probably the last play Shakespeare wrote on his own. Prospero, a duke who lost his city while he was busy with his books, has his enemies in his hands at last. Everyone on the island wants to be free.",
      "open": "Prospero can take any revenge he likes. Why doesn't he?",
      "follow": [
        "Caliban says he was taught language, and his profit on it is that he knows how to curse. Has he been wronged?",
        "What does Prospero have to give up in order to go home?",
        "He says every third thought will be his grave. Is he sad?"
      ],
      "close": "Is this a play about forgiveness? Does everyone who is forgiven want it?"
    },
    "gullivers-travels": {
      "weeks": [
        "Part 1 and Part 4. Read 2 and 3 if you are enjoying it."
      ],
      "before": "Swift was a clergyman with a savage sense of humor. Lilliput, with its tiny people, is the part everyone knows. The last voyage is stranger, for there Gulliver lives among wise horses and comes home unable to stand his own family.",
      "headsUp": "Swift is coarse about the body, especially in Part 4.",
      "open": "Does Swift agree with Gulliver at the end?",
      "follow": [
        "What are the Lilliputians fighting about? What is Swift fighting about?",
        "The horses have no word for lying. What else do they lack?",
        "When does Gulliver become ridiculous?"
      ],
      "close": "Can you hate mankind and love particular people? Swift said that he did."
    },
    "second-treatise-of-government-human-unde": {
      "weeks": [
        "Second Treatise, chapters 2, 3, 5 and 8.",
        "Second Treatise, chapters 9, 11 and 19. Then the Essay, Book 1, the first two chapters, on whether we are born knowing anything."
      ],
      "before": "Locke answers Hobbes. He too begins with people before government, and finds them already bound by a law of nature and owning what they have worked for. The authors of the Declaration of Independence knew him well.",
      "open": "Why would anyone leave Locke's state of nature?",
      "follow": [
        "How does a thing become yours by labor, and how much may you take?",
        "Have you ever consented to the government you live under? When?",
        "When may a people overthrow its rulers? Who gets to decide?"
      ],
      "close": "Compare Hobbes and Locke on what a person is. Which one would you rather have write your laws?"
    },
    "life-of-samuel-johnson-enquiry-concernin": {
      "weeks": [
        "Boswell: the opening, and his first meeting with Johnson in 1763. Then open it anywhere and read for an hour a day.",
        "Hume, Enquiry, sections 2, 4, 5 and 10."
      ],
      "before": "Boswell followed a great talker around and wrote down what he said, and so we know Samuel Johnson better than almost anyone from his century. Hume, a cheerful skeptic, asks how we know the sun will rise, and finds we cannot prove it.",
      "open": "What makes Johnson worth following around?",
      "follow": [
        "Hume says we expect the future to be like the past only out of custom. Can you find a better reason?",
        "State his argument about miracles fairly. Then find its weakest step.",
        "Johnson, told of a philosophy he could not disprove, kicked a stone. Is that an answer?"
      ],
      "close": "Would Hume's doubts change how you live by Friday? Does it matter if they don't?"
    },
    "the-social-contract-discourse-on-inequal": {
      "weeks": [
        "Discourse on Inequality, the first part and the opening of the second. Then The Social Contract, Books 1 and 2."
      ],
      "before": "Rousseau's man in nature is neither Hobbes's enemy nor Locke's farmer. He is solitary, healthy and kind, and society ruined him. Having said that, he asks how people might live together and still be free, and gives an answer that alarmed people then and since.",
      "open": "Did civilization make us worse?",
      "follow": [
        "The first man who fenced a piece of land and called it his was the true founder of civil society. Set that against Locke.",
        "What is the general will, and how does it differ from what most people want?",
        "He says a person may be forced to be free. Can that mean anything good?"
      ],
      "close": "You have three accounts now of how society began. Did any of them really happen? Does it matter?"
    },
    "the-constitution-federalist-papers-democ": {
      "weeks": [
        "The Constitution, whole. Then Federalist 10, 39, 47 and 51.",
        "Tocqueville, volume 1, the chapters on townships and on the unlimited power of the majority. Volume 2, on individualism and associations, and on the sort of despotism democracies have to fear."
      ],
      "before": "First the design, then a visitor's report. Madison assumes that people will be selfish and builds the machine accordingly. Tocqueville came from France forty-odd years later, and admired much of what he saw and worried about the rest.",
      "open": "If men were angels, no government would be necessary, says Federalist 51. What does the Constitution assume about us?",
      "follow": [
        "Why does Madison think a large republic is safer than a small one?",
        "Tocqueville thinks local government is where freedom is learned. Is it so where you live?",
        "What did he fear a kindly, well-meaning government might do to people?"
      ],
      "close": "Go to a city council or county meeting this month. What would Tocqueville have written down?"
    },
    "emma": {
      "weeks": [
        "As much as you can. The whole novel is a long week, so begin it over the break. If time is short, read Volume 1, then Volume 3 from chapter 7."
      ],
      "before": "Emma Woodhouse is clever, rich and bored, and she arranges other people's lives for their own good. Nearly everything is seen through her eyes, and she is nearly always wrong. The clues are all there. Austen is playing fair with you.",
      "open": "Do you like Emma?",
      "follow": [
        "Find a place where the reader can see what Emma cannot.",
        "What exactly is wrong with what she says to Miss Bates on Box Hill? Why is Mr. Knightley so angry?",
        "Does Emma change, or does she only find out?"
      ],
      "close": "Is it possible to do someone good by managing them?"
    },
    "critique-of-pure-reason-metaphysics-of-m": {
      "weeks": [
        "The Groundwork, sections 1 and 2. Then the preface to the second edition of the Critique. The Groundwork is the week's real work."
      ],
      "before": "Kant said Hume woke him from a dogmatic slumber. He is hard, and no one should pretend otherwise. Work with a pencil, one paragraph at a time. He wants to know what makes an action right, apart from what comes of it and how we feel.",
      "open": "What is the only thing that is good without qualification? Is he right?",
      "follow": [
        "A shopkeeper is honest because it is good for business. What does Kant say about him?",
        "Test a lie by asking whether everyone could act on that rule. What happens?",
        "Treat people never merely as means. Where do we do that every day?"
      ],
      "close": "Aristotle asked what makes a good life, and Kant what makes a right act. Which question should come first?"
    },
    "faust-part-one": {
      "weeks": [
        "The whole of Part One."
      ],
      "before": "Faust has mastered every subject and is sick of it. The devil offers to serve him, and Faust bets that nothing will ever content him enough to make him say: stay, moment, you are beautiful. The person who pays for this is a girl named Margaret, called Gretchen.",
      "headsUp": "Faust seduces and abandons Gretchen, who kills their infant and is condemned to die. Early on, Faust comes close to suicide.",
      "open": "What does Faust want?",
      "follow": [
        "The Lord allows the devil to try Faust. Compare the opening of Job.",
        "Is Mephistopheles telling the truth when he says he always wills evil and always does good?",
        "Why does Gretchen refuse to leave the prison?"
      ],
      "close": "Compare Faust with Augustine. Both are restless. What is the difference?"
    },
    "the-philosophy-of-history-philosophy-of": {
      "weeks": [
        "The introduction to The Philosophy of History. Read the first half carefully and the rest for the main line."
      ],
      "before": "Hegel thinks history has a direction: it is the story of freedom coming to know itself. Great men think they are chasing their own ambitions, and something larger uses them. Marx will take this and turn it over. It is slow going, so summarize each page in a sentence.",
      "open": "Is history going somewhere?",
      "follow": [
        "What does he mean when he says that reason uses the passions of great men for its own ends?",
        "He calls history a slaughter-bench. Does his theory make up for it?",
        "Compare Augustine's two cities. Who or what moves history in each?"
      ],
      "close": "What happens to a person who believes that history is on his side?"
    },
    "war-and-peace": {
      "weeks": [
        "Book One, and the end of Book Three, where Prince Andrew lies wounded at Austerlitz.",
        "Book Ten, on Borodino. Then the First Epilogue. Summaries will carry you between, and some people never stop once they have begun."
      ],
      "before": "Three families, Napoleon, and about fifteen years. Tolstoy does not think great men make history, and he has an argument with Hegel on every battlefield. Keep a list of names, with one fact beside each.",
      "open": "What does Prince Andrew see when he looks at the sky?",
      "follow": [
        "Who decides what happens at Borodino?",
        "Pierre keeps looking for the thing that will make sense of his life. What does he try?",
        "The book ends in a nursery with diapers and family quarrels. Why?"
      ],
      "close": "If generals do not make history, who does?"
    },
    "the-brothers-karamazov": {
      "weeks": [
        "Books 1 to 5. If time is short, read Books 1, 2 and 5.",
        "Books 6, 11 and 12, and the Epilogue. Finish the rest over the summer."
      ],
      "before": "A vile old man has three sons, and maybe a fourth, and someone kills him. Dmitri is all passion, Ivan is all mind, and Alyosha is a novice in a monastery. The murder is the plot. The real question is Ivan's, whether God's world can be accepted if children suffer in it.",
      "headsUp": "Ivan's chapter \"Rebellion\" describes cruelty to children in detail. Read it before your student does. There is also a suicide.",
      "open": "Ivan says he does not reject God, he only returns the ticket. What does he mean?",
      "follow": [
        "Ivan's story of the Grand Inquisitor ends with a kiss. Who has won?",
        "Zosima says each of us is guilty before all and for all. Is that mad?",
        "Who killed Fyodor Karamazov?"
      ],
      "close": "Does Dostoevsky answer Ivan? If he does, where, and is it an argument?"
    },
    "the-wealth-of-nations-the-communist-mani": {
      "weeks": [
        "Wealth of Nations, Book 1, chapters 1, 2, 7 and 8, and Book 4, chapter 2. Then the Communist Manifesto, sections 1 and 2."
      ],
      "before": "Smith was a professor of moral philosophy who wanted to know why some nations grow rich. Marx and Engels wrote a pamphlet, fast, in the year of revolutions. Read both as if you had never heard of either.",
      "open": "Smith says we expect our dinner from the butcher's self-interest and not from his kindness. Is that a sad thing to say?",
      "follow": [
        "What does making pins all day do to a man? Smith worried about this too (Book 5, chapter 1).",
        "Marx praises what the owners of capital have built. For what, and why does he say so?",
        "What do both men leave out about why people work?"
      ],
      "close": "Who should own the tools?"
    },
    "adventures-of-huckleberry-finn": {
      "weeks": [
        "Chapters 1 to 18.",
        "Chapters 19 to the end."
      ],
      "before": "Huck is a boy running from a violent father, and Jim is a man running from slavery, and they share a raft. Huck tells it himself. He believes what he was taught about right and wrong, and that is the difficulty.",
      "headsUp": "The book uses a racial slur constantly, and shows slavery as the people in it saw it. Decide beforehand how you will handle the word when you read aloud. Huck's father beats him, and there are several killings.",
      "open": "When Huck decides that he will go to hell, is he doing right or wrong?",
      "follow": [
        "He thinks his conscience is telling him to turn Jim in. Where did he get that conscience?",
        "When does Jim become a whole person to Huck? Find the page.",
        "Many readers think the last chapters, with Tom Sawyer, spoil the book. Do they?"
      ],
      "close": "How would you find out if your own conscience had been badly taught?"
    },
    "gettysburg-address-second-inaugural-civi": {
      "weeks": [
        "Learn the Gettysburg Address by heart. Read the Second Inaugural aloud three times. Then Civil Disobedience."
      ],
      "before": "Lincoln's two greatest speeches take about ten minutes together. Thoreau spent a night in jail for not paying a tax that would support slavery and a war. All three texts ask what citizens owe to a country that has done wrong.",
      "open": "Lincoln had nearly won when he gave the Second Inaugural. Why doesn't he sound like it?",
      "follow": [
        "What does he say God's part in the war may have been?",
        "What work does the word \"dedicate\" do at Gettysburg?",
        "Thoreau says that under a government that imprisons unjustly, the place for a just man is prison. Would Socrates agree?"
      ],
      "close": "You have now met Antigone, Socrates, Thomas, Hobbes, Locke and Thoreau on obedience. Write your own rule in one sentence."
    },
    "the-origin-of-species-relativity": {
      "weeks": [
        "Darwin, chapters 3 and 4 and the last chapter.",
        "Einstein, Relativity, Part 1, sections 1 to 12. Do the thought experiment of the train with a pencil."
      ],
      "before": "Two books that changed how people picture the world, by men who both wrote to be understood. Darwin piles up cases like a lawyer. Einstein asks what we mean by \"at the same time\" and does not let go.",
      "open": "What is Darwin's argument? Say it in four sentences.",
      "follow": [
        "What does Darwin think is the strongest objection to his own view? How does he meet it?",
        "In the train example, who is right about the lightning, the man on the train or the man beside the track?",
        "How is either book like Euclid, and how is it not?"
      ],
      "close": "What questions do these books not try to answer? Who on your shelf does?"
    },
    "my-antonia": {
      "weeks": [
        "Books 1 and 2.",
        "Books 3 to 5."
      ],
      "before": "Jim Burden, orphaned at ten, goes to live in Nebraska and meets a Bohemian girl named Ántonia. Not a great deal happens, except a whole life. After four years of arguments it is right to end with somebody remembering.",
      "headsUp": "Ántonia's father takes his own life in Book 1, and an attempted assault is told in Book 2.",
      "open": "Jim calls it \"my\" Ántonia. Is she his?",
      "follow": [
        "Look at the plow standing against the sun. What does Cather want you to see?",
        "Whose life turned out better, Jim's or Ántonia's?",
        "What do the immigrants bring with them that the town cannot see?"
      ],
      "close": "You began four years ago with the birth of the gods. Which book will you read again first?"
    }
  },
  "essays": {
    "9": {
      "length": "two to three pages",
      "list": [
        {
          "due": 8,
          "on": "Homer and the Oresteia",
          "prompts": [
            "Is Achilles right to leave the battle? Use Book 9 and one other book of the Iliad.",
            "Orestes and Odysseus both kill to set a house in order. Which of them is more just?"
          ]
        },
        {
          "due": 17,
          "on": "Tragedy and history",
          "prompts": [
            "Antigone or Creon: whose claim should an ordinary citizen of Thebes have honored?",
            "Solon tells Croesus to count no man happy until he is dead. Test this on Croesus and on Oedipus."
          ]
        },
        {
          "due": 25,
          "on": "Thucydides and Plato",
          "prompts": [
            "What is the best answer to the Athenians at Melos? You may let Socrates give it, using the Gorgias or the Republic.",
            "Should Socrates have banished Homer? Use what you know of the Iliad or the Odyssey."
          ]
        },
        {
          "due": 33,
          "on": "The whole year",
          "prompts": [
            "Choose one Greek you met this year who was truly happy, by Aristotle's account. Defend the choice against the best objection.",
            "What is courage? Work it out from one hero, one citizen and one philosopher."
          ]
        }
      ]
    },
    "10": {
      "length": "three to four pages",
      "list": [
        {
          "due": 8,
          "on": "Virgil, Livy and Plutarch",
          "prompts": [
            "Was Aeneas right to leave Dido? Answer the strongest case on the other side.",
            "Compare Numa and Romulus as founders. Which one did Rome need more?"
          ]
        },
        {
          "due": 16,
          "on": "Rome and its philosophers",
          "prompts": [
            "What should a good man do when his country is past saving? Use Cicero or Cato, and one Stoic.",
            "Lucretius and Epictetus both promise peace of mind. Which one can keep the promise?"
          ]
        },
        {
          "due": 23,
          "on": "Augustine and Boethius",
          "prompts": [
            "Why the pears? Explain what Augustine learned from a small theft.",
            "If God knows what I will do, am I free? Give Boethius's answer, and say whether it holds."
          ]
        },
        {
          "due": 32,
          "on": "The whole year",
          "prompts": [
            "Why can Virgil not enter Paradise? Use Dante, and one Roman you read this year.",
            "Trace one word through the year, such as duty, peace, love or fortune, in three authors who disagree about it."
          ]
        }
      ]
    },
    "11": {
      "length": "four to five pages",
      "list": [
        {
          "due": 8,
          "on": "Thomas and Machiavelli",
          "prompts": [
            "Write a disputed question in the manner of Thomas: whether a ruler may ever lie. Give at least two objections, your answer and your replies.",
            "Is The Prince a wicked book?"
          ]
        },
        {
          "due": 15,
          "on": "Humanists and essayists",
          "prompts": [
            "What can comedy say that argument cannot? Use Erasmus and Chaucer.",
            "Would More, Machiavelli and Montaigne agree on whether an honest man should serve a king? Set them talking, then judge."
          ]
        },
        {
          "due": 23,
          "on": "Cervantes, Teresa and Shakespeare",
          "prompts": [
            "Is Don Quixote mad, or is everyone else? Use both parts.",
            "How does Iago persuade? Study one scene line by line."
          ]
        },
        {
          "due": 32,
          "on": "The whole year",
          "prompts": [
            "What makes Milton's Satan persuasive, and where does the poem answer him?",
            "Thomas begins from the world, Descartes from himself, and Pascal from our misery. Where should a person begin?"
          ]
        }
      ]
    },
    "12": {
      "length": "five to seven pages",
      "list": [
        {
          "due": 8,
          "on": "Shakespeare and Locke",
          "prompts": [
            "What does Lear learn, and does it come too late?",
            "Hobbes or Locke: who gives the truer account of a human being?"
          ]
        },
        {
          "due": 16,
          "on": "Making a country",
          "prompts": [
            "Does Madison's design need good citizens, or can it work without them?",
            "Tocqueville feared a gentle sort of despotism. Was he right? Use his words, and something you saw at a public meeting."
          ]
        },
        {
          "due": 24,
          "on": "The great novels",
          "prompts": [
            "Does Dostoevsky answer Ivan?",
            "Emma and Faust both use other people. What is the difference between them, and what does each one learn?"
          ]
        },
        {
          "due": 33,
          "on": "The senior essay, ten pages",
          "prompts": [
            "Choose one question that has followed you through four years. Answer it with at least one author from each year.",
            "Write to a ninth grader about to begin. Tell the truth about what these books are for, and use at least four of them."
          ]
        }
      ]
    }
  },
  "marking": [
    {
      "name": "Question and claim",
      "levels": [
        "No clear answer to the question yet",
        "An answer, but one nobody would dispute",
        "A clear answer that someone could argue against",
        "A clear answer that took the whole essay to earn"
      ]
    },
    {
      "name": "Evidence from the text",
      "levels": [
        "Few passages, or none cited",
        "Passages cited but left to speak for themselves",
        "Well-chosen passages, cited and explained",
        "Passages chosen so well that the reader sees them differently"
      ]
    },
    {
      "name": "Reasoning",
      "levels": [
        "Summary instead of argument",
        "Reasons given, with gaps between them",
        "Each step follows, and an objection is noticed",
        "The best objection is met fairly and answered"
      ]
    },
    {
      "name": "Order",
      "levels": [
        "Paragraphs could be shuffled",
        "A beginning and an end, with a loose middle",
        "Each paragraph does one job and leads to the next",
        "The order itself makes the argument stronger"
      ]
    },
    {
      "name": "Sentences",
      "levels": [
        "Hard to follow without the writer there to explain",
        "Clear in most places, with repeated errors",
        "Clear and correct, in the writer's own voice",
        "Clear, correct, and good to hear read aloud"
      ]
    }
  ],
  "sample": {
    "weak": "In Book 24 Priam goes to see Achilles to get Hector's body back. This is a very emotional scene. Achilles feels bad for him and they both cry. This shows that Achilles has changed a lot and has learned about compassion, which is an important theme in the Iliad.",
    "weakNote": "It tells the story and names a theme, but \"changed a lot\" is never tested. Write in the margin: changed from what, and how do you know?",
    "strong": "Achilles weeps with Priam, but he is not weeping for Priam. He weeps for his own father, whom he will never see again, and for Patroclus (Book 24). Only by way of his own grief does he come to see the old man's. Nor is he safe company afterward: when Priam presses him to hurry, he warns the king not to provoke him. So the change in him is real but narrow. He has not become gentle. He has found out that his enemy is also somebody's father.",
    "strongNote": "It makes a claim that could be wrong, rests it on particular moments, and brings in the moment that seems to count against it."
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { course };
}
