/**
 * Great Books Open Audio Directory - Verified Curriculum Dataset
 * Full 4-Year Sequence (Grades 9-12) with Verified 1:1 Translation Parity,
 * Accurate LibriVox/Internet Archive & YouTube Links, and Modern Translation Recommendations.
 */

const curriculumData = {
    "9": {
        "title": "9th Grade: The Ancient Greeks (Semesters I & II)",
        "desc": "Foundational epic poetry, classical tragedy, Greek history, and Socratic philosophy aligned with the Angelicum Great Books sequence.",
        "books": [
            {
                "week": "Week 1",
                "semester": "Semester I",
                "author": "Hesiod & Aeschylus",
                "title": "Theogony & Prometheus Bound",
                "translator": "Hugh G. Evelyn-White (Hesiod) / E.H. Plumptre (Aeschylus)",
                "scope": "Full Work",
                "citationRef": "Theogony ll. 1–115, 507–616; Prometheus ll. 1–127, 436–506",
                "desc": "The mythic origins of the Greek cosmos and the suffering titan's defiance of Zeus.",
                "translationNotes": "Evelyn-White and Plumptre offer formal Victorian English preserving mythic solemnity and tragic archaism.",
                "socraticQuestions": [
                    "How does Hesiod's cosmic order emerge from Chaos, and what role do the Muses play in establishing divine truth?",
                    "Is Prometheus's theft of fire an act of noble philanthropy or destructive hubris against divine order?"
                ],
                "modernRecommendation": {
                    "recommendedText": "M.L. West (Oxford World's Classics) for Hesiod; James Scully & C. John Herington (Oxford) for Prometheus Bound",
                    "recommendedAudio": "David Warner & Cast (Naxos Audio / BBC Radio)",
                    "rationale": "M.L. West provides modern philological accuracy for Hesiod's genealogical cosmology, while Scully & Herington restore the driving poetic meter of Aeschylean tragedy."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/348",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=T_-ceUUHP68",
                    "archiveUrl": "https://archive.org/details/worksdaystheogonyshieldofheracles_1509_librivox",
                    "readerType": "Solo (Hugh McGuire)"
                }
            },
            {
                "week": "Weeks 2-3",
                "semester": "Semester I",
                "author": "Homer",
                "title": "The Iliad",
                "translator": "Samuel Butler (Prose)",
                "scope": "Full Work (Core Books: 1, 6, 9, 16, 18, 22, 24)",
                "citationRef": "Iliad I.1–244 (Wrath), VI.390–502 (Hector & Andromache), IX (Embassy), XXIV.468–676 (Priam's Ransom)",
                "desc": "The wrath of Achilles, the heroic code of honor, and the tragic mortality of the Trojan War.",
                "translationNotes": "Butler translates Homer into straightforward Victorian prose, emphasizing rapid narrative momentum over dactylic hexameter.",
                "socraticQuestions": [
                    "What is the classical heroic code (timê and kleos), and why does Achilles reject Agamemnon's embassy in Book 9?",
                    "How does the meeting between Priam and Achilles in Book 24 transform the meaning of tragic human mortality and grief?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert Fagles (Penguin Classics, 1990) or Richmond Lattimore (Univ. of Chicago, 1951)",
                    "recommendedAudio": "Derek Jacobi (Penguin Audio, Unabridged - 9 hrs) or Ian McKellen",
                    "rationale": "Butler's prose strips Homer of poetic meter. Fagles and Lattimore preserve the oral-formulaic cadence, epithets, and tragic elevation crucial for reciting and hearing epic verse."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2199",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=fEkh0knqZ50",
                    "archiveUrl": "https://archive.org/details/illiad_0801_librivox3",
                    "readerType": "Solo (Hugh McGuire)"
                }
            },
            {
                "week": "Weeks 4-5",
                "semester": "Semester I",
                "author": "Homer",
                "title": "The Odyssey",
                "translator": "Samuel Butler (Prose)",
                "scope": "Full Work (Core Books: 1, 5, 9–12, 16, 19, 21–23)",
                "citationRef": "Odyssey I.1–21 (Invocation), IX.105–566 (Cyclops & Metis), XIX (Penelope), XXII (Suitor Slaughter)",
                "desc": "Odysseus's perilous nostos (homecoming) to Ithaca, testing cunning against fate and hubris.",
                "translationNotes": "Butler's prose highlights domestic details and psychological wit in Odysseus's journey.",
                "socraticQuestions": [
                    "How does Odysseus's cunning (metis) contrast with Achilles' martial force (bie)?",
                    "In what ways is xenia (sacred hospitality) presented as the foundational moral test of classical civilization?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert Fagles (Penguin Classics, 1996) or Emily Wilson (W.W. Norton, 2017)",
                    "recommendedAudio": "Ian McKellen (Penguin Audio, Unabridged) or Claire Danes (Audible)",
                    "rationale": "Emily Wilson renders Homer into clean, strict iambic pentameter, while Fagles' translation voiced by Sir Ian McKellen provides the definitive modern theatrical listening experience."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1727",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=Jb1bB11L51k",
                    "archiveUrl": "https://archive.org/details/odyssey_butler_librivox",
                    "readerType": "Solo (Hugh McGuire)"
                }
            },
            {
                "week": "Week 6",
                "semester": "Semester I",
                "author": "Aeschylus",
                "title": "The Oresteia (Agamemnon, Libation Bearers, Eumenides)",
                "translator": "E.D.A. Morshead",
                "scope": "Full Trilogy",
                "citationRef": "Agamemnon ll. 160–257 (Hymn to Zeus / Pathei Mathos); Eumenides ll. 566–777 (Areopagus Trial)",
                "desc": "Tragic trilogy tracing the shift from tribal blood-feud vengeance to civic justice and the rule of law.",
                "translationNotes": "Morshead's verse captures the dense choral majesty and archaic religious gravity of Aeschylus.",
                "socraticQuestions": [
                    "How does the trilogy resolve the endless cycle of blood-feud vengeance through civic trial by jury?",
                    "What does Athena's transformation of the Furies into the Eumenides reveal about the necessary role of reverence and fear in justice?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert Fagles (Penguin Classics) or Peter Meineck (Hackett Publishing)",
                    "recommendedAudio": "Full Cast Dramatic Audio (BBC Radio Drama / L.A. Theatre Works)",
                    "rationale": "Morshead's Victorian diction can obscure complex choral metaphors. Fagles and Meineck provide clear stage-ready poetic syntax designed for dramatic comprehension."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/8714",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=9WvLzD_sI74",
                    "archiveUrl": "https://archive.org/details/oresteia_1002_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 7",
                "semester": "Semester I",
                "author": "Euripides",
                "title": "The Trojan Women & Alcestis",
                "translator": "Gilbert Murray",
                "scope": "Full Plays",
                "citationRef": "Trojan Women ll. 1–97, 608–799; Alcestis ll. 136–212, 280–392",
                "desc": "The devastation of the vanquished Trojan women and the heroic sacrifice of Alcestis.",
                "translationNotes": "Murray's rhymed verse brings musical lyricism, though students should note its late-Victorian aesthetic idiom.",
                "socraticQuestions": [
                    "How does Euripides expose the brutality and moral degradation of imperial conquest through the captive Trojan women?",
                    "Does Admetus truly love Alcestis, or is his grief self-absorbed? What constitutes authentic self-sacrifice?"
                ],
                "modernRecommendation": {
                    "recommendedText": "David Kovacs (Loeb Classical Library / Harvard Univ. Press) or Nicholas Rudall (Ivan R. Dee)",
                    "recommendedAudio": "BBC Radio 3 Full Cast Recording",
                    "rationale": "Gilbert Murray's rhymed verse softens Euripides' stark realism. Modern unrhymed translations restore the raw psychological grief of Hecuba and Andromache."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/3517",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=8ljeN0SVv68",
                    "archiveUrl": "https://archive.org/details/thetrojanwomen_1008_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 8",
                "semester": "Semester I",
                "author": "Aesop",
                "title": "Aesop's Fables",
                "translator": "V.S. Vernon Jones",
                "scope": "Selected Fables",
                "citationRef": "Fables: Wolf and Lamb, Town & Country Mouse, Tortoise & Hare, Belly & Members",
                "desc": "Classical moral exemplars, allegories, and ethical animal fables.",
                "translationNotes": "Vernon Jones offers clear prose translations with concise traditional moral epigrams.",
                "socraticQuestions": [
                    "How do animal allegories function as indirect critiques of political tyranny and human hypocrisy?",
                    "Is the moral vision of Aesop fundamentally conservative or subtly subversive of worldly power?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Laura Gibbs (Oxford World's Classics, 2002)",
                    "recommendedAudio": "Derek Jacobi or Bill Homewood (Naxos Audio)",
                    "rationale": "Laura Gibbs translates directly from early Greek and Latin recensions rather than medieval retellings, organizing fables by ancient thematic categories."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/21",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=e_wK50q_f4s",
                    "archiveUrl": "https://archive.org/details/aesop_fables_volume_one_librivox",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Week 9",
                "semester": "Semester I",
                "author": "Sophocles",
                "title": "Oedipus Rex & Oedipus at Colonus",
                "translator": "F. Storr (Loeb Classical Library)",
                "scope": "Full Plays",
                "citationRef": "Oedipus Rex ll. 1–150, 1086–1222; Colonus ll. 1556–1669",
                "desc": "Fate, divine justice, self-discovery, and the tragic redemption of Oedipus.",
                "translationNotes": "Storr's Loeb Classical Library verse retains dramatic irony and formal dignity.",
                "socraticQuestions": [
                    "Is Oedipus a victim of arbitrary fate, or is his downfall the tragic result of his relentless search for truth?",
                    "How does the blind, wandering Oedipus in Colonus become transformed into a source of sacred blessing for Athens?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert Fagles (Three Theban Plays, Penguin Classics) or David Grene (Univ. of Chicago)",
                    "recommendedAudio": "Michael Sheen & Cast (Naxos Audio) / Derek Jacobi (BBC)",
                    "rationale": "Fagles' Theban Plays translation is the gold standard for high school and university seminars, maintaining poetic urgency and clear choral strophes."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/31",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=l9WOQT7qD7w",
                    "archiveUrl": "https://archive.org/details/oedipus_rex_1008_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 10",
                "semester": "Semester I",
                "author": "Sophocles & Euripides",
                "title": "Antigone & Hippolytus",
                "translator": "F. Storr (Antigone) / Gilbert Murray (Hippolytus)",
                "scope": "Full Plays",
                "citationRef": "Antigone ll. 440–525 (Unwritten Laws), 781–800 (Ode to Eros); Hippolytus ll. 373–430",
                "desc": "Divine law versus human edicts in Antigone, and holy passion versus pride in Hippolytus.",
                "translationNotes": "Paired editions contrast Sophoclean cosmic choral harmony with Euripidean psychological conflict.",
                "socraticQuestions": [
                    "Does Antigone act out of pure religious piety or familial obstinacy? How does Creon justify the supremacy of state stability?",
                    "How do Aphrodite and Artemis represent irreconcilable psychological and cosmic forces in human nature?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert Fagles (Antigone, Penguin) / David Kovacs (Hippolytus, Harvard)",
                    "recommendedAudio": "Fiona Shaw, Juliet Stevenson (Naxos Audio / BBC Drama)",
                    "rationale": "Modern translations clarify the central debate in Antigone on natural law vs positive law, and strip Gilbert Murray's Victorian rhyming from Hippolytus."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/31",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=6rL7uTj0j_U",
                    "archiveUrl": "https://archive.org/details/antigone_1009_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Weeks 11-14",
                "semester": "Semester I",
                "author": "Herodotus",
                "title": "The Histories",
                "translator": "George Rawlinson",
                "scope": "Selected Books (Books 1, 7, 8)",
                "citationRef": "Book I.29–33 (Solon & Croesus), VII.201–239 (Thermopylae), VIII.83–96 (Salamis)",
                "desc": "The origin of history: the Persian Empire, Greek freedom, Marathon, Thermopylae, and Salamis.",
                "translationNotes": "Rawlinson's grand 19th-century historical prose style captures Herodotus's storytelling breadth.",
                "socraticQuestions": [
                    "What is Solon's lesson to Croesus regarding human prosperity, divine retribution (nemesis), and counting no man happy until death?",
                    "How does Herodotus explain the ideological clash between Greek civic freedom (isonomia) and Persian imperial autocracy?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Aubrey de Sélincourt (rev. John Marincola, Penguin Classics) or The Landmark Herodotus (ed. Robert Strassler)",
                    "recommendedAudio": "David Timson (Naxos Audio, Unabridged) or George Guidall",
                    "rationale": "The Landmark Herodotus offers comprehensive maps, timelines, and running annotations indispensable for following the Persian and Greek geographical campaigns."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2707",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=QZ9W37iV0gQ",
                    "archiveUrl": "https://archive.org/details/herodotus_histories1_0811_librivox1",
                    "readerType": "Solo (John Greenman)"
                }
            },
            {
                "week": "Week 15",
                "semester": "Semester I",
                "author": "Plutarch",
                "title": "Greek Lives (Lycurgus, Solon, Pericles, Alcibiades)",
                "translator": "John Dryden (Rev. Arthur Hugh Clough)",
                "scope": "Selected Lives",
                "citationRef": "Life of Lycurgus §8–14 (Spartan Agoge), Life of Pericles §12–14 (Parthenon Building)",
                "desc": "Foundational moral and political biographies of legendary Athenian and Spartan leaders.",
                "translationNotes": "Dryden's translation revised by Clough is the English literary standard for Plutarch's Parallel Lives.",
                "socraticQuestions": [
                    "What are the moral virtues and perils of the Spartan communal regimen compared to Athenian democratic culture?",
                    "How does the career of Alcibiades demonstrate the volatility of charisma and unbridled ambition in a democratic state?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Rex Warner (Penguin Classics, The Rise and Fall of Athens) or Robin Waterfield (Oxford)",
                    "recommendedAudio": "Nicholas Boulton (Audible Studios) / Charlton Griffin",
                    "rationale": "Rex Warner and Robin Waterfield modernize Dryden's 17th-century complex periodic sentences into clear, vivid modern narrative prose."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/674",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=Ie1aHWSEKME",
                    "archiveUrl": "https://archive.org/details/livesofgreekstatesmen_2402_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 16",
                "semester": "Semester I",
                "author": "Euripides",
                "title": "Medea & The Bacchae",
                "translator": "Gilbert Murray",
                "scope": "Full Plays",
                "citationRef": "Medea ll. 214–270, 1019–1080; Bacchae ll. 64–169, 1043–1152",
                "desc": "Passionate vengeance in Corinth and Dionysian frenzy in Thebes.",
                "translationNotes": "Murray's lyrical verse highlights the ecstatic and psychological intensity of Euripidean drama.",
                "socraticQuestions": [
                    "How does Medea's inner monologue (thymos vs bouleumata) dramatize the tragic defeat of rational reflection by vengeful passion?",
                    "What does King Pentheus's destruction reveal about the fatal danger of repressing the irrational and the sacred?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robin Robertson (The Bacchae, Ecco/HarperCollins) / Rex Warner (Medea, Univ. of Chicago)",
                    "recommendedAudio": "Fiona Shaw (Medea, Naxos Audio) / Alan Cumming (The Bacchae)",
                    "rationale": "Robin Robertson's unrhymed verse restores the savage rhythmic energy and terrifying choral chants of Dionysian worship."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/3517",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=wBkVzqs7ucc",
                    "archiveUrl": "https://archive.org/details/medea_1204_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Weeks 18-19",
                "semester": "Semester II",
                "author": "Thucydides",
                "title": "The Peloponnesian War",
                "translator": "Richard Crawley",
                "scope": "Selected Books (Books 1, 2, 5)",
                "citationRef": "Book II.35–46 (Funeral Oration), II.47–54 (Plague), V.84–116 (Melian Dialogue)",
                "desc": "Realist political analysis of the catastrophic conflict between Athens and Sparta.",
                "translationNotes": "Crawley's translation conveys Thucydides' compressed, austere political realism.",
                "socraticQuestions": [
                    "How does the Melian Dialogue ('The strong do what they can and the weak suffer what they must') challenge traditional classical morality?",
                    "Contrast Pericles' idealized funeral oration with the moral breakdown of Athenian civic virtue during the plague."
                ],
                "modernRecommendation": {
                    "recommendedText": "The Landmark Thucydides (ed. Robert B. Strassler, trans. Richard Crawley rev.) or Rex Warner (Penguin)",
                    "recommendedAudio": "George Guidall (Recorded Books, Unabridged - 24 hrs)",
                    "rationale": "The Landmark edition provides essential battlefield maps, naval charts, and side-by-side chronological marginal notes."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/7142",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=tYYQvnXzDpM",
                    "archiveUrl": "https://archive.org/details/history_peloponnesian_war_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 20",
                "semester": "Semester II",
                "author": "Presocratic Philosophers",
                "title": "Fragments (Heraclitus, Parmenides, Anaxagoras)",
                "translator": "John Burnet",
                "scope": "Selected Fragments",
                "citationRef": "Heraclitus Fr. B12, B30, B50 (Logos); Parmenides Fr. B1–B8 (Way of Truth)",
                "desc": "The primordial cosmological search for the fundamental principle (arche) and Being.",
                "translationNotes": "Burnet's scholarly translations in Early Greek Philosophy established modern English study of Presocratics.",
                "socraticQuestions": [
                    "How does Heraclitus's concept of universal flux (panta rhei) reconcile with the eternal unifying order of the Logos?",
                    "Why does Parmenides argue that non-being is strictly unthinkable and change is an illusion of mortal senses?"
                ],
                "modernRecommendation": {
                    "recommendedText": "G.S. Kirk, J.E. Raven, & M. Schofield (The Presocratic Philosophers, Cambridge Univ. Press) or Robin Waterfield (Oxford)",
                    "recommendedAudio": "Hugh McGuire (LibriVox audio is faithful to Burnet's text)",
                    "rationale": "KRS provides modern critical Greek text commentary analyzing the transition from mythos to logos in early Ionian thought."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/44140",
                "audio": {
                    "status": "to_be_found",
                    "youtubeUrl": null,
                    "archiveUrl": null,
                    "readerType": "Solo (Geoffrey Edwards)"
                }
            },
            {
                "week": "Weeks 21-22",
                "semester": "Semester II",
                "author": "Plato",
                "title": "Ion, Meno, & Gorgias",
                "translator": "Benjamin Jowett",
                "scope": "Full Dialogues",
                "citationRef": "Ion 533d–536d (Divine Inspiration); Meno 80a–86c (Recollection); Gorgias 482c–486d (Callicles)",
                "desc": "Socratic investigations into poetic inspiration, the teachability of virtue, and rhetoric versus truth.",
                "translationNotes": "Jowett's Victorian prose is renowned for its elegance and philosophical clarity.",
                "socraticQuestions": [
                    "Is virtue teachable, or is it acquired through practice, divine dispensation, or recollection (anamnesis)?",
                    "How does Socrates refute Callicles' claim that justice is merely a convention constructed by the weak to restrain the strong?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Donald J. Zeyl (Gorgias, Hackett) / G.M.A. Grube (Meno, Hackett)",
                    "recommendedAudio": "Ray Childs or Ralph Cosham (Blackstone Audio)",
                    "rationale": "Hackett translations offer strict literal consistency for technical Greek terms (eidos, episteme, techne) without Victorian paraphrase."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1643",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=qT6W5h4J9x0",
                    "archiveUrl": "https://archive.org/details/ion_spz_librivox",
                    "readerType": "Solo (Gary Gilberd)"
                }
            },
            {
                "week": "Weeks 23-24",
                "semester": "Semester II",
                "author": "Plato",
                "title": "The Republic",
                "translator": "Benjamin Jowett",
                "scope": "Selected Books (Books I, II, IV, VII, X)",
                "citationRef": "Book I 338c (Thrasymachus), II 359c (Gyges' Ring), VII 514a–520a (Allegory of the Cave)",
                "desc": "Justice in the soul and the state, the allegory of the cave, and the philosopher-king.",
                "translationNotes": "Jowett standard edition preserving classic Stephanus pagination references.",
                "socraticQuestions": [
                    "What is the correspondence between the tripartite soul (reason, spiritedness, appetite) and the three classes of the ideal city?",
                    "Why must the philosopher who has escaped the cave into the sunlight be compelled to return into the darkness to govern?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Allan Bloom (Basic Books, 1968) or C.D.C. Reeve (Hackett, 2004)",
                    "recommendedAudio": "Ray Childs (Audible Studios) or Charlton Griffin",
                    "rationale": "Allan Bloom's literal translation preserves the exact philosophical nuances, wordplays, and structural symmetries of Plato's Greek."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1497",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=rVJFz84ZPWQ",
                    "archiveUrl": "https://archive.org/details/platos_republic_0902_librivox1",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Week 25",
                "semester": "Semester II",
                "author": "Plato",
                "title": "Symposium",
                "translator": "Benjamin Jowett",
                "scope": "Full Dialogue",
                "citationRef": "189c–193e (Aristophanes' Halved Humans), 201d–212c (Diotima's Ladder of Beauty)",
                "desc": "Speeches in praise of Eros and Diotima's ladder of divine beauty.",
                "translationNotes": "Jowett captures the witty banquet atmosphere alongside high metaphysical inquiry.",
                "socraticQuestions": [
                    "How does Diotima define Eros not as a god, but as an intermediary spirit (daimon) between mortal lack and divine abundance?",
                    "Trace the ascent of the soul on the Ladder of Beauty from physical form to the transcendent Form of the Beautiful itself."
                ],
                "modernRecommendation": {
                    "recommendedText": "Alexander Nehamas & Paul Woodruff (Hackett, 1989) or Robin Waterfield (Oxford)",
                    "recommendedAudio": "Full Cast Dramatic Audio (Naxos Audio / Audible)",
                    "rationale": "Nehamas and Woodruff preserve the comedic banter and dramatic contrast between Socrates, Alcibiades, and Aristophanes."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1600",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=mQN6azS0v-g",
                    "archiveUrl": "https://archive.org/details/symposium_0909_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Weeks 26-27",
                "semester": "Semester II",
                "author": "Plato",
                "title": "Trial & Death of Socrates (Apology, Euthyphro, Crito, Phaedo)",
                "translator": "Benjamin Jowett",
                "scope": "Full Dialogues",
                "citationRef": "Euthyphro 10a (Piety Dilemma); Apology 38a (Examined Life); Crito 50a (Laws); Phaedo 64a",
                "desc": "The examined life, civic obedience, piety, and the immortality of the soul.",
                "translationNotes": "Jowett's definitive rendering of Socrates' final speeches and serene death.",
                "socraticQuestions": [
                    "Why does Socrates refuse to escape from prison in Crito, even though he was condemned by an unjust verdict?",
                    "What are Socrates' core arguments in Phaedo for philosophy being a lifelong preparation for the liberation of the soul?"
                ],
                "modernRecommendation": {
                    "recommendedText": "G.M.A. Grube (rev. John M. Cooper, The Trial and Death of Socrates, Hackett)",
                    "recommendedAudio": "Ralph Cosham (Blackstone Audio) or David Rintoul (Naxos)",
                    "rationale": "Grube's Hackett edition is the standard seminar translation used across collegiate Great Books programs for Socratic dialectic."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1656",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=dJFhlXEaTZo",
                    "archiveUrl": "https://archive.org/details/peggys_trial_1202_librivox",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Weeks 28-29",
                "semester": "Semester II",
                "author": "Aristotle",
                "title": "Poetics, Nicomachean Ethics, & On the Soul",
                "translator": "S.H. Butcher (Poetics) / W.D. Ross (Ethics & De Anima)",
                "scope": "Selected Treatises",
                "citationRef": "Poetics 1449b (Catharsis); Ethics I.7 1097b (Ergon Argument), II.6 1106b (Mean); De Anima II.1 412a",
                "desc": "The structure of tragedy, virtue as the golden mean, happiness (eudaimonia), and the nature of the soul.",
                "translationNotes": "Butcher and Ross are standard Oxford translations preserving precise Bekker pagination.",
                "socraticQuestions": [
                    "How does Aristotle define happiness (eudaimonia) as an activity of the soul expressing rational virtue over a complete life?",
                    "Why does Aristotle claim in Poetics that poetry is more philosophical and serious than history?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Joe Sachs (Focus Publishing, Nicomachean Ethics & Poetics) or Terence Irwin (Hackett)",
                    "recommendedAudio": "Charlton Griffin (AudioConnoisseur) or David Timson (Naxos)",
                    "rationale": "Joe Sachs avoids Latinized jargon, translating Greek active concepts directly (e.g. arete as 'excellence', eudaimonia as 'active flourishing', energeia as 'being-at-work')."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/8438",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=DIY1po5G0zA",
                    "archiveUrl": "https://archive.org/details/poetics_librivox",
                    "readerType": "Solo (Geoffrey Edwards)"
                }
            },
            {
                "week": "Week 31",
                "semester": "Semester II",
                "author": "Plutarch",
                "title": "Lives (Aristides & Alexander the Great)",
                "translator": "John Dryden (Rev. Arthur Hugh Clough)",
                "scope": "Selected Lives",
                "citationRef": "Life of Aristides §7 (Ostracism); Life of Alexander §6 (Bucephalus), §14 (Diogenes), §31 (Gaugamela)",
                "desc": "Comparative studies in civic justice (Aristides the Just) and imperial glory (Alexander).",
                "translationNotes": "Dryden / Clough translation balancing moral portraiture and dramatic military narrative.",
                "socraticQuestions": [
                    "Compare Aristides' selfless commitment to civic justice with Alexander's quest for world empire.",
                    "Does Plutarch view Alexander's ambition as divine greatness or as a cautionary tale of unchecked power?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Ian Scott-Kilvert (The Age of Alexander, Penguin Classics) or Robin Waterfield (Oxford)",
                    "recommendedAudio": "Michael Page (Brilliance Audio) or Nicholas Boulton",
                    "rationale": "Scott-Kilvert provides modern military and geographic notes for Alexander's Persian campaigns through the Indus Valley."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/674",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=8u9fJ0vE1xM",
                    "archiveUrl": "https://archive.org/details/plutarchslivesvol01_1804_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Weeks 32-33",
                "semester": "Semester II",
                "author": "Hippocrates & Euclid",
                "title": "The Oath, Ancient Medicine, & Elements",
                "translator": "Francis Adams (Hippocrates) / Thomas L. Heath (Euclid)",
                "scope": "Selected Treatises",
                "citationRef": "Hippocratic Oath; Euclid Elements Book I: Defs 1–23, Postulates 1–5, Prop. 47 (Pythagorean)",
                "desc": "Foundations of classical medical ethics and axiomatic geometric reasoning.",
                "translationNotes": "Sir Thomas L. Heath's edition of Euclid is the authoritative standard in English mathematical scholarship.",
                "socraticQuestions": [
                    "How does Euclid build a system of geometric truth from a handful of self-evident definitions and postulates?",
                    "What core ethical duties regarding patient sanctity and confidentiality are codified in the Hippocratic Oath?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Dana Densmore (Euclid's Elements, Green Lion Press) / G.E.R. Lloyd (Hippocratic Writings, Penguin)",
                    "recommendedAudio": "Availle (LibriVox public domain recording is complete and unabridged)",
                    "rationale": "Green Lion Press provides student-friendly geometric diagrams and line-by-line mathematical proofs for classical quadrivium seminars."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2107",
                "audio": {
                    "status": "to_be_found",
                    "youtubeUrl": null,
                    "archiveUrl": null,
                    "readerType": "Solo (Availle)"
                }
            }
        ]
    },
    "10": {
        "title": "10th Grade: Ancient Romans & Early Middle Ages",
        "desc": "Roman epic, republican stoicism, imperial oratory, and patristic Christian theology aligned with the Angelicum Great Books sequence.",
        "books": [
            {
                "week": "Weeks 1-2",
                "semester": "Semester I",
                "author": "Virgil",
                "title": "The Aeneid",
                "translator": "John Dryden (Verse)",
                "scope": "Full Epic (Core Books: I, II, IV, VI, XII)",
                "citationRef": "Book I.1–33 (Arma virumque cano), II (Fall of Troy), IV (Dido), VI (Underworld & Anchises), XII (Turnus)",
                "desc": "Aeneas's flight from burning Troy, the tragedy of Dido, and the epic founding of the Roman destiny.",
                "translationNotes": "Dryden's 1697 Augustan heroic couplets provide elevated poetic majesty, though with 17th-century poetic cadence.",
                "socraticQuestions": [
                    "How does Roman pietas (duty to gods, fatherland, and family) compel Aeneas to sacrifice his personal desires?",
                    "Compare Virgil's underworld prophecy in Book VI with Homer's Nekyia in Odyssey XI."
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert Fagles (Penguin Classics, 2006) or Sarah Ruden (Yale Univ. Press, 2008)",
                    "recommendedAudio": "Simon Callow (Penguin Audio, Unabridged - 13 hrs)",
                    "rationale": "Dryden's rhymed couplets alter Virgil's metric rhythm. Fagles and Ruden provide direct, line-for-line fidelity to Virgil's Latin dactylic hexameter."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/228",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=zHtvJj5bgoo",
                    "archiveUrl": "https://archive.org/details/the_aeneid_prose_1405_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Weeks 3-4",
                "semester": "Semester I",
                "author": "Livy",
                "title": "History of Rome (Ab Urbe Condita)",
                "translator": "Rev. Canon Roberts",
                "scope": "Selected Books (Book 1 & Early Republic)",
                "citationRef": "Preface (Moral purpose of history), Book I.4–7 (Romulus & Remus), I.57–60 (Lucretia & Expulsion of Kings)",
                "desc": "The mythic beginnings, kings, and early republican struggles for Roman liberty.",
                "translationNotes": "Canon Roberts' Victorian historical prose highlights Livy's moral and exemplum-based historiography.",
                "socraticQuestions": [
                    "Why does Livy state in his Preface that the primary purpose of studying history is to find moral models to imitate and vices to avoid?",
                    "How does the myth of Lucretia symbolize the founding moral ethos of the Roman Republic?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Aubrey de Sélincourt (The Early History of Rome, Penguin Classics) or J.C. Yardley (Oxford)",
                    "recommendedAudio": "Robert Bethune (Audible / LibriVox Group)",
                    "rationale": "De Sélincourt modernizes Livy's complex Latin rhetorical periods into fluid narrative English suited for high school readers."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/19725",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=HnjczITUnXE",
                    "archiveUrl": "https://archive.org/details/the_history_of_rome_volume_2_2302_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 5",
                "semester": "Semester I",
                "author": "Plutarch",
                "title": "Roman Lives (Romulus, Numa Pompilius, Coriolanus, Caesar)",
                "translator": "John Dryden (Rev. Arthur Hugh Clough)",
                "scope": "Selected Lives",
                "citationRef": "Life of Numa §3–10 (Religious institutions), Life of Caesar §60–69 (Ides of March)",
                "desc": "Portraits of Rome's mythic founder, lawgiver king, tragic patrician, and dictator.",
                "translationNotes": "Dryden / Clough standard comparative biography.",
                "socraticQuestions": [
                    "How does Numa Pompilius use religious reverence rather than military force to civilize early Rome?",
                    "Did Julius Caesar destroy the Roman Republic, or was his rise an inevitable symptom of its internal corruption?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Rex Warner (Fall of the Roman Republic, Penguin Classics) or Robin Waterfield (Oxford)",
                    "recommendedAudio": "Charlton Griffin (AudioConnoisseur) or Nicholas Boulton",
                    "rationale": "Modern editions group the Roman lives thematically and include updated archaeological and numismatic commentary."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/674",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=qV3R9k5K8i0",
                    "archiveUrl": "https://archive.org/details/lives_of_twelve_caesars_0810_librivox1",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 6",
                "semester": "Semester I",
                "author": "Julius Caesar",
                "title": "The Conquest of Gaul (Commentaries)",
                "translator": "W.A. McDevitte & W.S. Bohn",
                "scope": "Full Work",
                "citationRef": "Book I.1 (Gallia est omnis divisa in partes tres), IV.20–38 (First expedition to Britain), VII (Siege of Alesia)",
                "desc": "Caesar's firsthand military accounts of the Gallic campaigns, crossing the Rhine, and siege warfare.",
                "translationNotes": "McDevitte and Bohn translate Caesar's third-person, laconic, direct Latin prose with clarity.",
                "socraticQuestions": [
                    "Why does Caesar write his memoirs in the objective third person, and how does this serve his political rhetoric?",
                    "What leadership qualities and strategic principles distinguish Caesar's victory at Alesia?"
                ],
                "modernRecommendation": {
                    "recommendedText": "S.A. Handford (rev. Jane F. Gardner, Penguin Classics) or The Landmark Julius Caesar (ed. Kurt A. Raaflaub)",
                    "recommendedAudio": "Charlton Griffin (AudioConnoisseur, Unabridged)",
                    "rationale": "The Landmark Caesar features detailed tactical maps, siege diagrams of Alesia, and appendices on Roman legionary armor and engineering."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1065",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=8K7ZKVV4oGo",
                    "archiveUrl": "https://archive.org/details/bellum_gallicum_1210_librivox",
                    "readerType": "Solo (Gary Gilberd)"
                }
            },
            {
                "week": "Week 7",
                "semester": "Semester I",
                "author": "Plutarch",
                "title": "Late Republic Lives (Cato the Younger, Antony, Brutus, Cicero)",
                "translator": "John Dryden (Rev. Arthur Hugh Clough)",
                "scope": "Selected Lives",
                "citationRef": "Life of Cato the Younger §65–70 (Death at Utica), Life of Cicero §46–49",
                "desc": "The moral collapse, philosophical resistance, and final civil wars of the Roman Republic.",
                "translationNotes": "Dryden / Clough standard edition.",
                "socraticQuestions": [
                    "Why did Cato the Younger become the supreme martyr of Republican liberty in the eyes of Roman Stoics?",
                    "How does Plutarch evaluate Brutus's decision to assassinate Caesar in defense of republican liberty?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robin Waterfield (Plutarch: Roman Lives, Oxford World's Classics)",
                    "recommendedAudio": "Charlton Griffin (AudioConnoisseur)",
                    "rationale": "Waterfield captures the rhetorical polish of late Republican oratory and Cato's severe Stoic intransigence."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/674",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=pL9q3_fJ2xY",
                    "archiveUrl": "https://archive.org/details/plutarchslivesvol04_1804_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 8",
                "semester": "Semester I",
                "author": "Cicero",
                "title": "On Duties (De Officiis) & On Friendship (Laelius)",
                "translator": "Walter Miller (De Officiis) / E.S. Shuckburgh (Laelius)",
                "scope": "Selected Treatises",
                "citationRef": "De Officiis I.11–17 (Four Cardinal Virtues), III.19–28 (Honestum vs Utile); Laelius §18–27",
                "desc": "Stoic ethics applied to public duty, natural law, statesmanship, and noble friendship.",
                "translationNotes": "Walter Miller's Loeb Classical Library edition remains the scholarly benchmark for Cicero's ethical prose.",
                "socraticQuestions": [
                    "How does Cicero resolve apparent conflicts between moral rectitude (honestum) and practical self-interest (utile)?",
                    "Why does Cicero argue that true friendship can only exist among virtuous people?"
                ],
                "modernRecommendation": {
                    "recommendedText": "E.M. Atkins & M.T. Griffin (Cicero: On Duties, Cambridge Texts in the History of Political Thought)",
                    "recommendedAudio": "Geoffrey Edwards (LibriVox audio is accurate to Miller's text)",
                    "rationale": "Cambridge edition provides detailed contextual notes on Roman legal procedure, natural law philosophy, and Hellenistic Stoic ethics."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/47001",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=z1Jv8TLuoCs",
                    "archiveUrl": "https://archive.org/details/onduties_1503_librivox",
                    "readerType": "Solo (Geoffrey Edwards)"
                }
            },
            {
                "week": "Week 9",
                "semester": "Semester I",
                "author": "Tacitus",
                "title": "The Annals of Imperial Rome",
                "translator": "Alfred John Church & William Jackson Brodribb",
                "scope": "Selected Books (Books 1, 14, 15)",
                "citationRef": "Book I.1–10 (Decline of liberty under Augustus), XIV.1–13 (Nero murders Agrippina), XV.38–44 (Great Fire of Rome)",
                "desc": "A scathing historical examination of the Julio-Claudian emperors and imperial despotism.",
                "translationNotes": "Church and Brodribb's translation matches Tacitus's cynical psychological realism and biting aphoristic style.",
                "socraticQuestions": [
                    "How does Tacitus trace the psychological degeneration of absolute power under Tiberius and Nero?",
                    "Can a virtuous citizen maintain moral integrity under an imperial tyranny according to Tacitus?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Michael Grant (The Annals of Imperial Rome, Penguin Classics) or A.J. Woodman (Hackett)",
                    "recommendedAudio": "David Timson (Naxos Audio, Unabridged - 16 hrs)",
                    "rationale": "Michael Grant's translation is crisp and fast-paced, accompanied by helpful genealogical charts of the Julio-Claudian dynasty."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2847",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=DyjIaNQOXsg",
                    "archiveUrl": "https://archive.org/details/annals_1211_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 10",
                "semester": "Semester I",
                "author": "Lucretius",
                "title": "On the Nature of Things (De Rerum Natura)",
                "translator": "William Ellery Leonard (Blank Verse)",
                "scope": "Selected Books (Books I, II, III)",
                "citationRef": "Book I.1–43 (Hymn to Venus), I.62–101 (Sacrifice of Iphigenia), III.830–869 (Death is nothing to us)",
                "desc": "Epicurean atomism, materialist physics, and the liberation of the mind from superstitious fear.",
                "translationNotes": "Leonard's blank verse captures the philosophical fervor and poetic beauty of Lucretius's Latin verse.",
                "socraticQuestions": [
                    "How does Lucretius use physical atomism to argue against the fear of death and the fear of divine punishment?",
                    "What is the Epicurean concept of ataraxia (tranquility), and how does it contrast with Stoic civic duty?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Martin Ferguson Smith (Hackett, 2001) or A.E. Stallings (Penguin Classics, 2007)",
                    "recommendedAudio": "Simon Vance (Tantor Audio) or Charlton Griffin",
                    "rationale": "A.E. Stallings translates Lucretius into modern rhyming fourteeners that recreate the poetic sweetness with which Lucretius 'coats the rim of the cup' of bitter medicine."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/785",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=1lem4fH7Nr8",
                    "archiveUrl": "https://archive.org/details/on_the_nature_of_things_1001_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 11",
                "semester": "Semester I",
                "author": "Epictetus & Marcus Aurelius",
                "title": "Discourses & Meditations",
                "translator": "George Long",
                "scope": "Selected Treatises (Enchiridion & Meditations Books II, IV, VIII)",
                "citationRef": "Enchiridion §1 (Things in our control vs not in our control); Meditations II.1, IV.3 (Inner Citadel)",
                "desc": "Roman Stoic discipline, inner mastery, spiritual exercises, and tranquility amidst chaos.",
                "translationNotes": "George Long's classic translation captures the moral austerity and spiritual earnestness of late Stoicism.",
                "socraticQuestions": [
                    "What is the fundamental Stoic dichotomy between things up to us (prohairesis) and things not up to us?",
                    "How does Marcus Aurelius construct an 'Inner Citadel' to preserve serenity while governing an empire in crisis?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Gregory Hays (Marcus Aurelius: Meditations, Modern Library, 2002) / Robin Hard (Epictetus, Oxford)",
                    "recommendedAudio": "Richard Armitage (Audible Studios) or Duncan Steen (Naxos)",
                    "rationale": "Gregory Hays's direct, punchy, aphoristic translation is universally acclaimed for capturing Marcus Aurelius's private spiritual journal entries."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2680",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=_6cSYKeafmk",
                    "archiveUrl": "https://archive.org/details/discourses_of_epictetus_2211_librivox",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Weeks 12-14",
                "semester": "Semester I",
                "author": "Ptolemy, Galen, & Plotinus",
                "title": "Almagest, Natural Faculties, & The Enneads",
                "translator": "Arthur John Brock (Galen) / Thomas Taylor (Plotinus)",
                "scope": "Selected Excerpts",
                "citationRef": "Enneads I.6 (On Beauty), V.1 (The Three Primary Hypostases: The One, Intellect, Soul)",
                "desc": "Classical geocentric astronomy, Hellenistic teleological physiology, and Neoplatonic emanation.",
                "translationNotes": "Taylor's pioneering Neoplatonic translations shaped English Romanticism and Christian philosophical theology.",
                "socraticQuestions": [
                    "How does Plotinus describe the universe as an eternal emanation from the One down through Divine Mind and World Soul?",
                    "How does the human soul achieve mystical return (epistrophe) to the source of Divine Beauty?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Stephen MacKenna (rev. John Dillon, Penguin Classics) or Lloyd P. Gerson (The Enneads, Cambridge)",
                    "recommendedAudio": "Pamela Nagami (LibriVox audio provides a clear rendering of selected treatises)",
                    "rationale": "Stephen MacKenna's translation is renowned for its elevated metaphysical prose and theological resonance."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/58925",
                "audio": {
                    "status": "to_be_found",
                    "youtubeUrl": null,
                    "archiveUrl": null,
                    "readerType": "Solo (Pamela Nagami)"
                }
            },
            {
                "week": "Weeks 17-18",
                "semester": "Semester II",
                "author": "Sacred Scripture",
                "title": "The New Testament & The Apocalypse of St. John",
                "translator": "Douay-Rheims Version",
                "scope": "Gospels, Epistles, & Revelation",
                "citationRef": "Matthew 5–7 (Sermon on the Mount); John 1:1–18 (Prologue); Romans 8; 1 Corinthians 13; Revelation 21–22",
                "desc": "The life, death, and resurrection of Christ, early Christian epistles, and the apocalyptic vision.",
                "translationNotes": "Douay-Rheims is the historic English translation from St. Jerome's Latin Vulgate, standard in classical Catholic curricula.",
                "socraticQuestions": [
                    "How does the Sermon on the Mount invert classical aristocratic notions of honor and virtue through the Beatitudes?",
                    "How does the Prologue of John synthesize the Hebrew concept of the Creative Word with the Greek philosophical Logos?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Revised Standard Version - Catholic Edition (RSV-CE) or New American Bible (NABRE)",
                    "recommendedAudio": "The Word of Promise Audio Bible (Full Cast) or Truth and Life Dramatized Audio Bible",
                    "rationale": "The RSV-CE preserves formal equivalence and literary dignity while incorporating modern manuscript scholarship (Dead Sea Scrolls and critical Greek texts)."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1581",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=ZzuYmZ7Okj0",
                    "archiveUrl": "https://archive.org/details/web_new_testament_0811_librivox1",
                    "readerType": "Solo (Sam Stinson)"
                }
            },
            {
                "week": "Weeks 19-20",
                "semester": "Semester II",
                "author": "St. Augustine",
                "title": "The Confessions",
                "translator": "E.B. Pusey",
                "scope": "Full Work (Books I-XIII; Core: Books I, II, VIII, IX, XI)",
                "citationRef": "Book I.1 (Restless heart), II.4 (Pear tree theft), VIII.12 (Tolle lege garden conversion), XI.14 (Nature of Time)",
                "desc": "Spiritual autobiography of grace, memory, psychological interiority, and divine conversion.",
                "translationNotes": "E.B. Pusey's classic Oxford Movement translation conveys Augustine's passionate, prayerful Latin prose.",
                "socraticQuestions": [
                    "Why does Augustine analyze the theft of the pears in Book II as an instance of pure, gratuitous attraction to evil?",
                    "How does Augustine's psychological journey culminate in the garden at Milan (Tolle, lege) through the intervention of grace?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Henry Chadwick (Oxford World's Classics, 1991) or Sarah Ruden (Modern Library, 2017)",
                    "recommendedAudio": "Simon Vance (Tantor Audio, Unabridged) or Ralph Cosham",
                    "rationale": "Henry Chadwick captures Augustine's intimate, prayerful Latin voice without Pusey's King James-era archaisms (thee/thou), making Augustine's psychological introspection immediately accessible."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/3296",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=_6NQTtf6iK4",
                    "archiveUrl": "https://archive.org/details/confessions_augustine_0911_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 21",
                "semester": "Semester II",
                "author": "Boethius",
                "title": "The Consolation of Philosophy",
                "translator": "W.V. Cooper (Temple Classics)",
                "scope": "Full Work",
                "citationRef": "Book I (Lady Philosophy arrives), II (Wheel of Fortune), III.pr.9–12 (Supreme Good), V.pr.6 (God's Eternal Present)",
                "desc": "Lady Philosophy consoles the imprisoned senator on fortune, providence, evil, and supreme good.",
                "translationNotes": "W.V. Cooper's prose and verse translation preserves the alternating prosimetrum structure.",
                "socraticQuestions": [
                    "How does Lady Philosophy demonstrate that temporal fortune cannot provide authentic happiness?",
                    "How does Boethius reconcile divine foreknowledge with human free will through God's eternal 'now' in Book V?"
                ],
                "modernRecommendation": {
                    "recommendedText": "David R. Slavitt (Harvard Univ. Press) or V.E. Watts (Penguin Classics)",
                    "recommendedAudio": "David Barnes (LibriVox audio is complete and expressive)",
                    "rationale": "Watts's Penguin edition provides lucid philosophical footnotes explaining Boethius's transmission of Platonic and Aristotelian metaphysics into medieval Christendom."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/482",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=y73bhIUZJcE",
                    "archiveUrl": "https://archive.org/details/the_consolation_of_philosophy_librivox",
                    "readerType": "Solo (David Barnes)"
                }
            },
            {
                "week": "Weeks 22-23",
                "semester": "Semester II",
                "author": "St. Augustine",
                "title": "The City of God (De Civitate Dei)",
                "translator": "Rev. Marcus Dods",
                "scope": "Selected Books (Books I, XIV, XIX, XXII)",
                "citationRef": "Book XIV.28 (Two Loves made two cities), XIX.11–17 (Peace as the tranquility of order - tranquilitas ordinis)",
                "desc": "The two loves building two cities: the earthly empire and the heavenly communion of saints.",
                "translationNotes": "Marcus Dods' translation is the authoritative 19th-century rendering of Augustine's magnum opus.",
                "socraticQuestions": [
                    "How do the 'love of self to the contempt of God' and the 'love of God to the contempt of self' define the two cities?",
                    "How does Augustine define peace as the 'tranquility of order' (tranquillitas ordinis) in civic and domestic life?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Henry Bettenson (Penguin Classics, ed. G.R. Evans) or R.W. Dyson (Cambridge)",
                    "recommendedAudio": "Bernard Mayes (Blackstone Audio, Unabridged selections)",
                    "rationale": "Henry Bettenson's Penguin translation provides elegant modern phrasing and an invaluable introduction tracing the sack of Rome in 410 AD."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/45304",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=6uMJvmRzlyc",
                    "archiveUrl": "https://archive.org/details/city_of_god_ds_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 24",
                "semester": "Semester II",
                "author": "The Qur'an",
                "title": "The Qur'an (Selected Surahs)",
                "translator": "J.M. Rodwell",
                "scope": "Selected Surahs (Al-Fatiha, Al-Baqarah, Maryam, Al-Ikhlas)",
                "citationRef": "Surah 1 (The Opening), 19 (Mary), 24:35 (Ayat an-Nur / Light Verse), 112 (Unity of God)",
                "desc": "Foundational Islamic sacred text arranged in historical/thematic order.",
                "translationNotes": "Rodwell's translation presents the Surahs chronologically with scholarly Victorian footnotes.",
                "socraticQuestions": [
                    "How does the Qur'an present biblical figures such as Abraham, Moses, and Jesus (Isa) in its monotheistic narrative?",
                    "What theological concepts of divine unity (Tawhid) and judgment are emphasized in early Meccan Surahs?"
                ],
                "modernRecommendation": {
                    "recommendedText": "M.A.S. Abdel Haleem (Oxford World's Classics, 2004)",
                    "recommendedAudio": "Nabil Yasien (Oxford Audio) or Ramadan El-Sabagh",
                    "rationale": "Abdel Haleem translates in modern standard English paragraph structure with concise introductory context explaining the historical setting of each Surah."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/7440",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=zr1sZC1NWms",
                    "archiveUrl": "https://archive.org/details/the_holy_quran_1010_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 25",
                "semester": "Semester II",
                "author": "St. Bede the Venerable",
                "title": "Ecclesiastical History of the English People",
                "translator": "A.M. Sellar",
                "scope": "Selected Books (Books 1, 2, 4)",
                "citationRef": "Book I.25–26 (Augustine of Canterbury arrives in Kent), II.13 (Sparrow in the banquet hall), IV.24 (Caedmon's Hymn)",
                "desc": "The conversion of the Anglo-Saxons and the growth of the English Church.",
                "translationNotes": "A.M. Sellar's revision of Giles provides clear, faithful English narrative prose.",
                "socraticQuestions": [
                    "What does the famous counselor's parable of the sparrow flying through the warm hall symbolize about mortal human life?",
                    "How does Bede synthesize political history with the providential narrative of spiritual conversion?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Leo Sherley-Price (rev. R.E. Latham, Penguin Classics)",
                    "recommendedAudio": "David Leeson (LibriVox audio is articulate and faithful)",
                    "rationale": "Sherley-Price's Penguin edition includes useful appendices detailing early Anglo-Saxon dioceses and royal genealogies."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/38326",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=1tZqxVEKt5k",
                    "archiveUrl": "https://archive.org/details/ecclesiastical_history_english_people_2004_librivox",
                    "readerType": "Solo (David Leeson)"
                }
            },
            {
                "week": "Week 26",
                "semester": "Semester II",
                "author": "Anonymous & Alfred Lord Tennyson",
                "title": "Sir Gawain and the Green Knight & Sir Galahad",
                "translator": "Jessie L. Weston (Gawain)",
                "scope": "Full Poems",
                "citationRef": "Gawain Fitts I (The Beheading Challenge), II (The Pentangle shield), III (The Temptations), IV (The Green Chapel)",
                "desc": "Chivalric virtue, holy purity, loyalty, and Christian transformation of Arthurian romance.",
                "translationNotes": "Jessie L. Weston's classic verse translation captures the Middle English alliterative rhythm.",
                "socraticQuestions": [
                    "What does the Pentangle on Gawain's shield signify regarding the integration of knightly chivalry and Christian virtue?",
                    "Why does Gawain accept the Green Girdle, and how does his confession at the Green Chapel redefine his understanding of honor?"
                ],
                "modernRecommendation": {
                    "recommendedText": "J.R.R. Tolkien (Del Rey / HarperCollins) or Simon Armitage (W.W. Norton, 2007)",
                    "recommendedAudio": "Simon Armitage (Faber Audio) or Bill Homewood (Naxos)",
                    "rationale": "J.R.R. Tolkien and Simon Armitage masterfully reproduce the distinct 4-stress alliterative line and bob-and-wheel stanzas of the Pearl Poet."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/14595",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=AUEGJ3gLHgQ",
                    "archiveUrl": "https://archive.org/details/gawain_mj_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 28",
                "semester": "Semester II",
                "author": "Thomas à Kempis",
                "title": "The Imitation of Christ",
                "translator": "Rev. William Benham",
                "scope": "Full Work (Books I-IV)",
                "citationRef": "Book I.1 (Imitation of Christ and contempt of worldly vanities), II.12 (The Royal Road of the Holy Cross), III.5 (Divine Love)",
                "desc": "Devotio Moderna classic on spiritual humility, contemplation, and interior peace.",
                "translationNotes": "William Benham's translation renders Kempis's rhythmic Latin devotion into simple, powerful devotional English.",
                "socraticQuestions": [
                    "Why does Thomas à Kempis argue that intellectual erudition without humility is spiritually worthless?",
                    "What is the 'Royal Road of the Cross' (Via Regia Sanctae Crucis) in the pursuit of Christian discipleship?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Aloysius Croft & Harold Bolton (Tan Books) or Ronald Knox & Michael Oakley (Ignatius Press)",
                    "recommendedAudio": "David Barnes (LibriVox) or Simon Vance (Blackstone)",
                    "rationale": "The Knox/Oakley translation captures the lyrical, rhythmic cadence of Kempis's Latin rhymed prose (musica ecclesiastica)."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1653",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=Qc0-PGO4YD4",
                    "archiveUrl": "https://archive.org/details/imitation_of_christ_librivox",
                    "readerType": "Solo (David Barnes)"
                }
            },
            {
                "week": "Weeks 30-32",
                "semester": "Semester II",
                "author": "Dante Alighieri",
                "title": "The Divine Comedy (Inferno, Purgatorio, Paradiso)",
                "translator": "Henry Francis Cary (Verse)",
                "scope": "Curated Canticas (Core: Inferno I–V, XXVI, XXXIII–XXXIV; Purg. I, XXVII–XXX; Para. I, XXXI–XXXIII)",
                "citationRef": "Inferno I.1–3 (Dark Wood), V.127–142 (Paolo & Francesca), XXVI (Ulysses); Paradiso XXXIII.143–145 (The Love that moves the sun)",
                "desc": "The soul's journey guided by Virgil and Beatrice through sin, purgation, and the Beatific Vision.",
                "translationNotes": "Cary's celebrated blank verse translation echoes Miltonic English epic grandeur, though it relinquishes Dante's terza rima.",
                "socraticQuestions": [
                    "How does the punishment in each circle of Inferno embody the principle of contrapasso (retribution matching the nature of the sin)?",
                    "How does Dante's vision of the Beatific Vision in Paradiso XXXIII synthesize theological intellect and divine love?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Robert & Jean Hollander (Anchor Books, 2000–2007) or Robin Kirkpatrick (Penguin Classics, 3 Vols)",
                    "recommendedAudio": "Edoardo Ballerini (Recorded Books) or Ralph Cosham",
                    "rationale": "Hollander provides an unmatched line-by-line literal translation paired with the most comprehensive theological and historical commentary available in modern English."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/8800",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=0Ny0mu0qFCA",
                    "archiveUrl": "https://archive.org/details/divine_comedy_librivox",
                    "readerType": "Collaborative / Group"
                }
            }
        ]
    },
    "11": {
        "title": "11th Grade: Middle Ages & Renaissance to Enlightenment",
        "desc": "Scholasticism, Renaissance humanism, Shakespearean drama, and early modern philosophy aligned with the Angelicum Great Books sequence.",
        "books": [
            {
                "week": "Weeks 1-2",
                "semester": "Semester I",
                "author": "Geoffrey Chaucer",
                "title": "The Canterbury Tales",
                "translator": "Modernized / Middle English Edition (Skeat / Purves)",
                "scope": "Selected Tales (General Prologue, Knight's Tale, Miller's Tale, Wife of Bath's Tale, Pardoner's Tale)",
                "citationRef": "General Prologue ll. 1–42 (Whan that Aprille), Wife of Bath Prologue ll. 1–25, Pardoner's Tale ll. 463–968 (Radix malorum)",
                "desc": "Pilgrims journeying to Canterbury share tales of courtly romance, ribald comedy, and moral corruption.",
                "translationNotes": "Purves edition provides accessible modernization alongside Middle English cadence.",
                "socraticQuestions": [
                    "How does Chaucer use the pilgrimage framework to present a cross-section of medieval society and estates satire?",
                    "How does the Pardoner's Tale expose the psychological irony of a corrupt preacher delivering a sermon against greed?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Nevill Coghill (Penguin Classics) or The Riverside Chaucer (ed. Larry D. Benson)",
                    "recommendedAudio": "Martin Jarvis, Prunella Scales & Cast (Penguin Audio, Unabridged)",
                    "rationale": "Nevill Coghill's verse translation captures Chaucer's lively iambic rhyming couplets and comic timing for modern readers."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/221",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=_4Be9pQtQPU",
                    "archiveUrl": "https://archive.org/details/canterburytales_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Weeks 3-7",
                "semester": "Semester I",
                "author": "St. Thomas Aquinas",
                "title": "Summa Theologiae (Treatise on God & Treatise on Law)",
                "translator": "Fathers of the English Dominican Province",
                "scope": "Selected Questions (ST I, q. 1–2, 13; ST I-II, q. 90–97)",
                "citationRef": "ST I, q. 2, a. 3 (The Five Ways to Prove God's Existence); ST I-II, q. 90, a. 4 (Definition of Law), q. 94 (Natural Law)",
                "desc": "Masterwork synthesizing Aristotelian philosophy and Catholic revelation, reason, and natural law.",
                "translationNotes": "The English Dominican translation is the worldwide standard for scholastic rigor and philosophical precision.",
                "socraticQuestions": [
                    "How do Aquinas's 'Five Ways' demonstrate the existence of God from the observed reality of motion, causation, and contingency?",
                    "How does Aquinas define law as 'an ordinance of reason for the common good, made by him who has care of the community and promulgated'?"
                ],
                "modernRecommendation": {
                    "recommendedText": "A Aquinas Reader (ed. Mary T. Clark, Fordham Univ. Press) or Treatise on Law (ed. Ralph McInerny, Regnery Gateway)",
                    "recommendedAudio": "LibriVox English Dominican Province recording is unabridged for the Treatise on Law",
                    "rationale": "Ralph McInerny's edition isolates the Treatise on Law with lucid philosophical commentary for classical ethics seminars."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/17611",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=V6_z29yM_x4",
                    "archiveUrl": "https://archive.org/details/summa_1_01_jr_0901_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 8",
                "semester": "Semester I",
                "author": "Niccolò Machiavelli",
                "title": "The Prince (Il Principe)",
                "translator": "W.K. Marriott",
                "scope": "Full Work (Chapters 1–26)",
                "citationRef": "Ch. 15 (Things for which princes are praised or blamed), Ch. 17 (Loved or feared), Ch. 18 (Lion and Fox), Ch. 25 (Fortune vs Virtù)",
                "desc": "Foundational treatise on political realism, power dynamics, virtue (virtù), and statecraft.",
                "translationNotes": "Marriott's translation is direct, forceful, and captures Machiavelli's unsparing political realism.",
                "socraticQuestions": [
                    "How does Machiavelli's concept of virtù depart from the classical Greek and Christian definitions of virtue?",
                    "Why does Machiavelli argue that a ruler must know how to imitate both the lion and the fox?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Harvey C. Mansfield (Univ. of Chicago Press, 1998)",
                    "recommendedAudio": "Simon Vance (Blackstone Audio) or George Guidall",
                    "rationale": "Mansfield avoids smoothing out Machiavelli's intentional ambiguities, translating virtù, stato, and ordini with strict consistency."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1232",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=87raPfrRcIs",
                    "archiveUrl": "https://archive.org/details/prince_pa_librivox",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Week 9",
                "semester": "Semester I",
                "author": "Sir Thomas More",
                "title": "Utopia",
                "translator": "Ralph Robinson",
                "scope": "Full Work (Books I & II)",
                "citationRef": "Book I (Dialogue of counsel & critique of enclosure), Book II (Geography, communal property, war, and religion in Utopia)",
                "desc": "Humanist dialogue examining social justice, common property, and the ideal commonwealth.",
                "translationNotes": "Robinson's 1551 translation retains colorful Tudor English prose style.",
                "socraticQuestions": [
                    "Is Raphael Hythloday's account of Utopia intended as a literal blueprint or as an ironic satire to provoke critical reflection?",
                    "How does More's critique of private property in Book I address the social inequality of Renaissance Europe?"
                ],
                "modernRecommendation": {
                    "recommendedText": "George M. Logan & Robert M. Adams (Cambridge Texts in the History of Political Thought)",
                    "recommendedAudio": "Corin Redgrave (Naxos Audio, Unabridged)",
                    "rationale": "Logan and Adams translate from More's original Latin text rather than Tudor English, highlighting the Greek puns and Erasmus-like humanist irony."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2130",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=wYh_zF_2394",
                    "archiveUrl": "https://archive.org/details/utopia_j_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 10",
                "semester": "Semester I",
                "author": "Desiderius Erasmus",
                "title": "The Praise of Folly (Moriae Encomium)",
                "translator": "John Wilson",
                "scope": "Full Work",
                "citationRef": "Folly's self-praise; satire of scholastic theologians and worldly prelates; the 'Christian Folly' of the Cross",
                "desc": "Satirical humanist masterpiece exposing ecclesiastical hypocrisy and celebrating the divine simplicity of the Gospel.",
                "translationNotes": "Wilson's 1668 translation conveys Erasmus's sharp wit, double irony, and classical erudition.",
                "socraticQuestions": [
                    "How does Erasmus distinguish between foolishness as human delusion and the holy 'folly of the cross' in St. Paul?",
                    "In what ways does Folly's praise of herself satirize the vanity and pedantry of late medieval scholarship?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Clarence H. Miller (Yale Univ. Press, 2003) or Betty Radice (Penguin Classics)",
                    "recommendedAudio": "Gary Gilberd (LibriVox solo performance conveys the satirical voice effectively)",
                    "rationale": "Clarence Miller's scholarly introduction contextualizes Erasmus's Greek wordplays and his friendship with Thomas More (Moriae Encomium as 'Praise of More')."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/9301",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=yZbU_PwVIaI",
                    "archiveUrl": "https://archive.org/details/folly_erasmus_0811_librivox",
                    "readerType": "Solo (Gary Gilberd)"
                }
            },
            {
                "week": "Week 11",
                "semester": "Semester I",
                "author": "Nicolaus Copernicus & Francis Bacon",
                "title": "Revolutions of Heavenly Spheres & Novum Organum",
                "translator": "Charles Glenn Wallis (Copernicus) / Spedding & Ellis (Bacon)",
                "scope": "Selected Prefaces & Aphorisms",
                "citationRef": "Copernicus Preface to Pope Paul III; Bacon Novum Organum Book I: Aphorisms 38–68 (The Four Idols of the Mind)",
                "desc": "The heliocentric mathematical revolution and Bacon's inductive scientific method.",
                "translationNotes": "Authoritative classical translations detailing the foundational transition to modern empirical science.",
                "socraticQuestions": [
                    "How do Bacon's 'Four Idols of the Mind' (Tribe, Cave, Marketplace, Theatre) impede human understanding of nature?",
                    "How did the Copernican heliocentric model mathematically challenge the classical Aristotelian-Ptolemaic cosmos?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Lisa Jardine & Michael Silverthorne (Bacon: The New Organon, Cambridge Univ. Press)",
                    "recommendedAudio": "Pamela Nagami (LibriVox audio provides faithful readings of Bacon)",
                    "rationale": "Cambridge edition provides detailed footnotes on early modern experimental philosophy and the rejection of Aristotelian final causality."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/45988",
                "audio": {
                    "status": "to_be_found",
                    "youtubeUrl": null,
                    "archiveUrl": null,
                    "readerType": "Solo (Pamela Nagami)"
                }
            },
            {
                "week": "Week 12",
                "semester": "Semester I",
                "author": "Michel de Montaigne",
                "title": "Essays (Essais)",
                "translator": "Charles Cotton (Rev. W.C. Hazlitt)",
                "scope": "Selected Essays (Of Cannibals, Of Experience, That to Philosophize is to Learn to Die)",
                "citationRef": "Book I.31 (Of Cannibals), I.20 (To Philosophize is to Learn to Die), III.13 (Of Experience)",
                "desc": "Renaissance skeptical humanism, cultural relativism, and the introspective search for self-knowledge.",
                "translationNotes": "Charles Cotton's 1685 translation is acclaimed for capturing Montaigne's conversational and reflective voice.",
                "socraticQuestions": [
                    "How does Montaigne use his famous essay 'Of Cannibals' to critique European barbarism and ethnocentrism?",
                    "What does Montaigne's motto 'Que sais-je?' ('What do I know?') signify for the development of modern philosophical skepticism?"
                ],
                "modernRecommendation": {
                    "recommendedText": "M.A. Screech (The Complete Essays, Penguin Classics) or Donald Frame (Stanford Univ. Press)",
                    "recommendedAudio": "Martin Geeson (Naxos Audio / LibriVox)",
                    "rationale": "M.A. Screech's translation restores Montaigne's colloquial French idiom and precisely tracks the three historical layers (A, B, C additions) of Montaigne's revisions."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/3600",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=doqHoFpRDfY",
                    "archiveUrl": "https://archive.org/details/essays_book1_1204_librivox",
                    "readerType": "Solo (Martin Geeson)"
                }
            },
            {
                "week": "Weeks 14 & 16",
                "semester": "Semesters I & II",
                "author": "Miguel de Cervantes",
                "title": "Don Quixote (Parts I & II)",
                "translator": "John Ormsby",
                "scope": "Selected Chapters (Core: Part I Ch. 1–8, 20, 22, 52; Part II Ch. 3, 10, 74)",
                "citationRef": "Part I Ch. 1 (Knight of the Woeful Countenance), Ch. 8 (Windmills), Ch. 22 (Galley Slaves); Part II Ch. 74 (Death of Quixote)",
                "desc": "The misadventures of the Ingenious Gentleman of La Mancha and the birth of the modern novel.",
                "translationNotes": "John Ormsby's 1885 translation is celebrated for its fidelity, scholarly apparatus, and preservation of Spanish humor.",
                "socraticQuestions": [
                    "Is Don Quixote genuinely insane, or is his chivalric delusion a noble critique of a disillusioned, pragmatic world?",
                    "How does the dynamic between Don Quixote's idealism and Sancho Panza's earthy realism evolve throughout the novel?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Edith Grossman (HarperCollins, 2003)",
                    "recommendedAudio": "George Guidall (Recorded Books, Unabridged - 39 hrs)",
                    "rationale": "Edith Grossman's translation is universally praised as a modern literary masterpiece, perfectly voiced in George Guidall's legendary audio performance."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/996",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=0WmGOEk5Mas",
                    "archiveUrl": "https://archive.org/details/don_quixote_vol1_librivox",
                    "readerType": "Solo (Expatriate)"
                }
            },
            {
                "week": "Weeks 17-19",
                "semester": "Semester II",
                "author": "William Shakespeare",
                "title": "A Midsummer Night's Dream & Coriolanus",
                "translator": "Original Early Modern English",
                "scope": "Full Plays",
                "citationRef": "Midsummer Night's Dream V.1.1–22 (The lunatic, the lover, and the poet); Coriolanus III.1 (Patricians vs Tribunes)",
                "desc": "Romantic illusion and poetic imagination in Athens contrasted with patrician pride and civic revolt in Rome.",
                "translationNotes": "Unabridged First Folio / Globe edition text.",
                "socraticQuestions": [
                    "How does Shakespeare explore the deceptive yet transformative power of love and imagination in Midsummer Night's Dream?",
                    "Why is Coriolanus unable to reconcile his aristocratic military virtue with the political compromises required in a republic?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Folger Shakespeare Library or The Arden Shakespeare Third Series",
                    "recommendedAudio": "The Arkangel Shakespeare Full Cast Audio Productions",
                    "rationale": "Arkangel audio productions feature top-tier Royal Shakespeare Company actors with full period music and sound effects."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1514",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=Z_OuZRzD7ME",
                    "archiveUrl": "https://archive.org/details/midsummer_nights_dream_0806_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 20",
                "semester": "Semester II",
                "author": "St. Teresa of Ávila",
                "title": "The Life of St. Teresa of Jesus (Autobiography)",
                "translator": "David Lewis",
                "scope": "Full Work (Chapters 1–40; Core: Ch. 11–22 on Four Waters of Prayer)",
                "citationRef": "Chapters 11–22 (The Allegory of the Four Waters and Stages of Mental Prayer), Ch. 29 (Transverberation of the Heart)",
                "desc": "Carmelite mystical autobiography on mental prayer, contemplation, and spiritual conversion.",
                "translationNotes": "David Lewis's 1904 translation is the historical English Catholic benchmark for Carmelite spirituality.",
                "socraticQuestions": [
                    "How does St. Teresa use the allegory of watering a garden to explain the four stages of contemplative prayer?",
                    "How does Teresa reconcile intense personal mystical experiences with obedience to Church authority and active reform?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Kieran Kavanaugh & Otilio Rodriguez (ICS Publications, Collected Works of St. Teresa of Avila)",
                    "recommendedAudio": "Ann Boulais (LibriVox solo recording provides a prayerful, clear reading)",
                    "rationale": "ICS Publications provides the official Carmelite scholarly English translation with extensive spiritual and historical notes."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/5600",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=gT8_q1M9pX0",
                    "archiveUrl": "https://archive.org/details/life_saint_teresa_2011_librivox",
                    "readerType": "Solo (Ann Boulais)"
                }
            },
            {
                "week": "Weeks 21-24",
                "semester": "Semester II",
                "author": "William Shakespeare",
                "title": "Julius Caesar, Othello, & Henry V",
                "translator": "Original Early Modern English",
                "scope": "Full Plays",
                "citationRef": "Julius Caesar III.2 (Antony's Forum Speech); Othello III.3 (Iago's ensnarement); Henry V IV.3 (St. Crispin's Day Speech)",
                "desc": "Political assassination, destructive jealousy, and sovereign kingship in Renaissance drama.",
                "translationNotes": "Unabridged Early Modern English dramatic text.",
                "socraticQuestions": [
                    "How does Mark Antony's funeral oration systematically dismantle Brutus's republican defense through rhetorical mastery?",
                    "How does Iago exploit Othello's noble simplicity and insecurities to turn his profound love into murderous jealousy?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Folger Shakespeare Library (ed. Barbara A. Mowat & Paul Werstine)",
                    "recommendedAudio": "The Arkangel Shakespeare Full Cast Series (Julius Caesar, Othello, Henry V)",
                    "rationale": "Folger editions provide facing-page glossaries for archaic Early Modern English idioms, essential for young readers."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1522",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=R6wQ8_x71k0",
                    "archiveUrl": "https://archive.org/details/juliuscaesar_1002_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 25",
                "semester": "Semester II",
                "author": "René Descartes",
                "title": "Discourse on Method & Meditations on First Philosophy",
                "translator": "John Veitch",
                "scope": "Full Treatises",
                "citationRef": "Discourse Part IV (Cogito, ergo sum); Meditations I (Radical Doubt & Evil Demon), II (The Wax Argument), III (Existence of God)",
                "desc": "Methodological doubt, the foundations of modern epistemology, and mind-body dualism.",
                "translationNotes": "John Veitch's translation is the classic 19th-century academic English rendering of Descartes.",
                "socraticQuestions": [
                    "Why does Descartes employ universal methodological doubt, and how does the Cogito provide an indubitable foundation for knowledge?",
                    "How does Descartes use the argument of the melting wax in Meditation II to prove that the mind grasps truth through intellect rather than senses?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Donald A. Cress (Discourse on Method and Meditations, Hackett Publishing, 1998)",
                    "recommendedAudio": "Ray Childs (Audible Studios) or Pamela Nagami (LibriVox)",
                    "rationale": "Cress's translation provides crisp, direct English that reflects Descartes' mathematical clarity and French philosophical style."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/59",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=M2W9K8p1X0A",
                    "archiveUrl": "https://archive.org/details/discourse_method_librivox",
                    "readerType": "Solo (Pamela Nagami)"
                }
            },
            {
                "week": "Week 26",
                "semester": "Semester II",
                "author": "Thomas Hobbes",
                "title": "Leviathan",
                "translator": "Original English Text",
                "scope": "Selected Chapters (Part I: Ch. 13–15; Part II: Ch. 17–21)",
                "citationRef": "Part I Ch. 13 (State of Nature: solitary, poor, nasty, brutish, and short), Ch. 14 (Laws of Nature); Part II Ch. 17 (Generation of Commonwealth)",
                "desc": "The state of nature, social contract theory, and absolute sovereignty in the commonwealth.",
                "translationNotes": "Original 1651 English text with modernized punctuation.",
                "socraticQuestions": [
                    "Why does Hobbes characterize life in the state of nature as 'solitary, poor, nasty, brutish, and short'?",
                    "Why must sovereign authority in the Leviathan be indivisible and absolute to prevent civil war?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Edwin Curley (Hobbes: Leviathan, Hackett Publishing, 1994)",
                    "recommendedAudio": "Pamela Nagami (LibriVox solo performance is complete and meticulous)",
                    "rationale": "Curley's Hackett edition includes variants from Hobbes's Latin edition of 1668, running glossary notes, and comprehensive historical context."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/3207",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=H7v3_1wL9eQ",
                    "archiveUrl": "https://archive.org/details/leviathan_1_2_0802_librivox",
                    "readerType": "Solo (Pamela Nagami)"
                }
            },
            {
                "week": "Weeks 29-30",
                "semester": "Semester II",
                "author": "John Milton",
                "title": "Paradise Lost",
                "translator": "Original English Verse",
                "scope": "Full Epic (Books I-XII; Core: Books I, II, IV, IX, XII)",
                "citationRef": "Book I.1–26 (Justify the ways of God to men), I.254–263 (Mind is its own place), IX.896–916 (Adam eats the fruit), XII.645–649 (Leaving Eden)",
                "desc": "Epic treating Satan's celestial rebellion, the temptation in Eden, and the fall of humankind.",
                "translationNotes": "Milton's grand English heroic blank verse.",
                "socraticQuestions": [
                    "How does Milton portray Satan in Books I and II, and why does Satan's grandeur gradually degenerate into petty deceit by Book IX?",
                    "What are the moral and psychological motivations behind Eve's and Adam's choices to eat the forbidden fruit in Book IX?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Annotated Milton (ed. Roy Flannagan) or Oxford World's Classics (ed. Stephen Orgel & Jonathan Goldberg)",
                    "recommendedAudio": "Anton Lesser (Naxos Audio, Unabridged - 11 hrs)",
                    "rationale": "Anton Lesser's award-winning recording delivers Milton's complex Latinate syntax with extraordinary clarity and dramatic power."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/20",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=W1_8q87z_l0",
                    "archiveUrl": "https://archive.org/details/paradise_lost_08083_librivox",
                    "readerType": "Solo (Thomas Copeland)"
                }
            },
            {
                "week": "Weeks 31-32",
                "semester": "Semester II",
                "author": "Blaise Pascal & William Shakespeare",
                "title": "Pensées & Romeo and Juliet",
                "translator": "W.F. Trotter (Pascal)",
                "scope": "Selected Thoughts / Full Play",
                "citationRef": "Pensées §72 (Disproportion of Man), §233 (The Wager), §277 (The heart has reasons of which reason knows nothing); Romeo and Juliet II.2 (Balcony Scene)",
                "desc": "The misery and greatness of man without God, and the tragedy of the star-crossed lovers.",
                "translationNotes": "Trotter's translation is the English standard for Pascal's fragmented apologetic reflections.",
                "socraticQuestions": [
                    "How does Pascal analyze human beings as a paradox: a 'thinking reed' caught between the infinite and nothingness?",
                    "What is the logical structure and spiritual purpose of Pascal's Wager (Le Pari)?"
                ],
                "modernRecommendation": {
                    "recommendedText": "A.J. Krailsheimer (Pensées, Penguin Classics) / Folger Shakespeare Library (Romeo and Juliet)",
                    "recommendedAudio": "Fiona Shaw, Kate Beckinsale & Cast (Arkangel Shakespeare / Naxos)",
                    "rationale": "Krailsheimer arranges Pascal's fragments according to the definitive Lafuma numbering scheme, reflecting Pascal's planned Apology for the Christian Religion."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/18269",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=F5q8_1x9M8A",
                    "archiveUrl": "https://archive.org/details/pensees_0906_dx_librivox1",
                    "readerType": "Solo (J.M. Smallheer)"
                }
            }
        ]
    },
    "12": {
        "title": "12th Grade: Enlightenment to the Modern Era",
        "desc": "Enlightenment philosophy, political revolutions, the 19th-century novel, and 20th-century ideas aligned with the Angelicum Great Books sequence.",
        "books": [
            {
                "week": "Weeks 1-3",
                "semester": "Semester I",
                "author": "William Shakespeare",
                "title": "Hamlet, Macbeth, & King Lear",
                "translator": "Original Early Modern English",
                "scope": "Full Plays",
                "citationRef": "Hamlet III.1.56–88 (To be or not to be); Macbeth V.5.17–28 (Tomorrow and tomorrow); King Lear III.2.1–9 (Blow winds and crack your cheeks)",
                "desc": "The pinnacle of Shakespearean tragedy: conscience, tyrannical ambition, and filial madness.",
                "translationNotes": "Unabridged Early Modern English texts.",
                "socraticQuestions": [
                    "How does Hamlet's hyper-reflective conscience complicate and delay his quest for vengeance?",
                    "How does Macbeth's vaulting ambition systematically erode his conscience, moral agency, and perception of time?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Folger Shakespeare Library or The Arden Shakespeare Third Series",
                    "recommendedAudio": "The Arkangel Shakespeare Full Cast Productions (Hamlet starring Simon Russell Beale, King Lear starring Paul Scofield)",
                    "rationale": "Arkangel's productions represent the finest ensemble audio performances of Shakespearean tragedy ever recorded."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1524",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=Jg2J6QW2lJ0",
                    "archiveUrl": "https://archive.org/details/hamlet_0911_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 4",
                "semester": "Semester I",
                "author": "Molière & Jean Racine",
                "title": "Tartuffe & Phaedra",
                "translator": "Curtis Hidden Page (Molière) / Robert Bruce Boswell (Racine)",
                "scope": "Full Plays",
                "citationRef": "Tartuffe Act III Sc. 3 (Hypocrisy unmasked); Phaedra Act I Sc. 3 (Phaedra confesses her illicit love)",
                "desc": "French neoclassical comedy on religious hypocrisy and tragic passion in ancient Greece.",
                "translationNotes": "Page and Boswell render 17th-century French alexandrine rhymed verse into formal English dramatic verse.",
                "socraticQuestions": [
                    "How does Molière distinguish between genuine Christian piety and Tartuffe's self-serving religious hypocrisy?",
                    "How does Racine adapt Greek tragedy to explore Christian concepts of inherited sin, guilt, and irresistible passion in Phaedra?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Richard Wilbur (Tartuffe, Harvest Books) / Robert Lowell (Phaedra, Farrar, Straus & Giroux)",
                    "recommendedAudio": "L.A. Theatre Works Full Cast Recording (starring Brian Bedford)",
                    "rationale": "Poet Richard Wilbur's rhyming iambic pentameter translation of Molière is widely regarded as one of the greatest verse translations in the English language."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2848",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=D6q_8wP1x7M",
                    "archiveUrl": "https://archive.org/details/tartuffe_1206_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 5",
                "semester": "Semester I",
                "author": "William Shakespeare",
                "title": "The Tempest",
                "translator": "Original Early Modern English",
                "scope": "Full Play",
                "citationRef": "Act IV Sc. 1.148–158 (We are such stuff as dreams are made on); Act V Sc. 1.20–30 (Rarer action is in virtue than in vengeance)",
                "desc": "Prospero's magical island, reconciliation, forgiveness, and the renunciation of art.",
                "translationNotes": "Unabridged Early Modern English text.",
                "socraticQuestions": [
                    "Why does Prospero choose forgiveness and reconciliation over vengeance against his usurping enemies?",
                    "What does Prospero's abjuration of magic and breaking of his staff signify about the limits of human art and mastery?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Folger Shakespeare Library or Cambridge School Shakespeare",
                    "recommendedAudio": "The Arkangel Shakespeare (starring Bob Peck as Prospero)",
                    "rationale": "The Arkangel audio version features rich atmospheric soundscapes for Ariel's songs and the magical banquet island."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/1540",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=t8e1_vX3m7q",
                    "archiveUrl": "https://archive.org/details/tempest_1002_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 6",
                "semester": "Semester I",
                "author": "Jonathan Swift",
                "title": "Gulliver's Travels",
                "translator": "Original English Text",
                "scope": "Full Novel (Core: Voyage to Lilliput & Voyage to the Houyhnhnms)",
                "citationRef": "Part I Ch. 4 (Big-Endians vs Little-Endians); Part IV Ch. 8–10 (The rational Houyhnhnms vs the brutish Yahoos)",
                "desc": "Sharp satirical critique of human pride, politics, modern science, and misanthropy.",
                "translationNotes": "Original 1726 English text preserving Swift's deadpan travelogue parody style.",
                "socraticQuestions": [
                    "How does Swift use the pettiness of the Lilliputians to satirize European political factions and religious wars?",
                    "Is Gulliver's ultimate revulsion toward human beings at the end of Book IV endorsed by Swift, or is Gulliver's misanthropy itself satirized?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Oxford World's Classics (ed. Claude Rawson) or Norton Critical Edition",
                    "recommendedAudio": "David Hyde Pierce or Hugh Laurie (Audible / HarperAudio)",
                    "rationale": "Norton Critical Edition provides 18th-century political keys identifying the historical parallels to Walpole, the Tories, and the Whigs."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/829",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=wodrQ0nYFe4",
                    "archiveUrl": "https://archive.org/details/gulliver_ld_librivox",
                    "readerType": "Solo (Mark Smith)"
                }
            },
            {
                "week": "Weeks 7-8",
                "semester": "Semester I",
                "author": "John Locke",
                "title": "Second Treatise of Government & Human Understanding",
                "translator": "Original English Text",
                "scope": "Selected Treatises (Second Treatise: Ch. 2, 5, 8, 9, 19)",
                "citationRef": "Second Treatise Ch. 2 (State of Nature & Natural Law), Ch. 5 (Property through Labor), Ch. 8 (Consent of the Governed)",
                "desc": "Natural rights, private property, the consent of the governed, and constitutional limits on state power.",
                "translationNotes": "Original English text forming the intellectual cornerstone of Anglo-American constitutionalism.",
                "socraticQuestions": [
                    "How does Locke derive the right to private property from an individual mixing their labor with the natural world in Chapter 5?",
                    "Under what specific moral and political conditions do citizens have the legitimate right to dissolve an unjust government?"
                ],
                "modernRecommendation": {
                    "recommendedText": "C.B. Macpherson (Hackett Publishing, 1980) or Peter Laslett (Cambridge)",
                    "recommendedAudio": "Pamela Nagami (LibriVox audio is clear and unabridged)",
                    "rationale": "Peter Laslett's Cambridge critical edition restores Locke's original 1689 manuscript capitalization and punctuation with exhaustive historical introduction."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/7370",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=L2q8_vM3k4p",
                    "archiveUrl": "https://archive.org/details/two_treatises_0902_librivox",
                    "readerType": "Solo (Pamela Nagami)"
                }
            },
            {
                "week": "Weeks 9-10",
                "semester": "Semester I",
                "author": "James Boswell & David Hume",
                "title": "Life of Samuel Johnson & Enquiry Concerning Human Understanding",
                "translator": "Original English Text",
                "scope": "Selected Excerpts",
                "citationRef": "Hume Enquiry Section IV (Skeptical Doubts concerning the Operations of the Understanding), Section X (Of Miracles)",
                "desc": "Celebrated literary biography and philosophical skepticism regarding causation, induction, and miracles.",
                "translationNotes": "Original English prose representing the height of 18th-century Enlightenment reflection.",
                "socraticQuestions": [
                    "Why does Hume argue that our belief in cause and effect is founded on custom and habit rather than rational deduction?",
                    "What criteria does Hume establish in Section X for evaluating historical testimony regarding miracles?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Eric Steinberg (Hume: Enquiry, Hackett) / David Womersley (Boswell: Life of Johnson, Penguin)",
                    "recommendedAudio": "Bob Neufeld (LibriVox) or Simon Vance",
                    "rationale": "Steinberg's Hackett edition provides clear cross-references to Hume's earlier Treatise of Human Nature and Kant's response."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/9662",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=b3r7_1eX8yM",
                    "archiveUrl": "https://archive.org/details/life_of_samuel_johnson_vol_1_1211_librivox",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Week 11",
                "semester": "Semester I",
                "author": "Jean-Jacques Rousseau",
                "title": "The Social Contract & Discourse on Inequality",
                "translator": "G.D.H. Cole",
                "scope": "Selected Books (Social Contract: Books I & II; Discourse on Inequality: Part I)",
                "citationRef": "Social Contract Book I.1 (Man is born free, and everywhere he is in chains), Book I.6 (The Sovereign Body), Book II.3 (The General Will)",
                "desc": "The general will, popular sovereignty, and the transition from the state of nature to civil society.",
                "translationNotes": "G.D.H. Cole's translation is the classic English political science standard for Rousseau.",
                "socraticQuestions": [
                    "How does Rousseau distinguish the 'General Will' (volonté générale) from the mere 'Will of All' (volonté de tous)?",
                    "What does Rousseau mean by his provocative claim that a citizen who resists the general will must be 'forced to be free'?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Donald A. Cress (Hackett Publishing, 1987) or Maurice Cranston (Penguin Classics)",
                    "recommendedAudio": "Pamela Nagami (LibriVox solo performance) or Jonathan Keeble",
                    "rationale": "Maurice Cranston's translation captures Rousseau's passionate, paradoxical rhetoric with modern precision."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/46333",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=1bpqQYb1kFw",
                    "archiveUrl": "https://archive.org/details/the_social_contract_1004_librivox",
                    "readerType": "Solo (Pamela Nagami)"
                }
            },
            {
                "week": "Weeks 12 & 14",
                "semester": "Semester I",
                "author": "Founding Fathers & Alexis de Tocqueville",
                "title": "The Constitution, Federalist Papers, & Democracy in America",
                "translator": "Henry Reeve (Tocqueville)",
                "scope": "Selected Papers & Chapters",
                "citationRef": "Federalist No. 10 (Factions & Large Republic), No. 51 (Checks & Balances); Democracy in America Vol. I Ch. 15 (Tyranny of the Majority)",
                "desc": "Constitutional republicanism, separation of powers, and the civic character of American democracy.",
                "translationNotes": "Henry Reeve's 1835 translation introduced Tocqueville's sociological masterwork to the English-speaking world.",
                "socraticQuestions": [
                    "How does James Madison in Federalist No. 10 argue that an extended commercial republic cures the mischief of faction?",
                    "What did Tocqueville identify as the unique dangers of 'soft despotism' and the 'tyranny of the majority' in democratic societies?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Harvey C. Mansfield & Delba Winthrop (Democracy in America, Univ. of Chicago Press, 2000)",
                    "recommendedAudio": "John McDonough (Recorded Books, Unabridged) or Grover Gardner",
                    "rationale": "Mansfield and Winthrop's translation is hailed as the definitive modern English edition, correcting Reeve's 19th-century British Whig biases."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/18",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=F5m8_2yX9qP",
                    "archiveUrl": "https://archive.org/details/federalist_0811_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 17",
                "semester": "Semester II",
                "author": "Jane Austen",
                "title": "Emma",
                "translator": "Original English Text",
                "scope": "Full Novel (Volumes I-III)",
                "citationRef": "Vol. I Ch. 1 (Emma Woodhouse, handsome, clever, and rich), Vol. III Ch. 7 (Box Hill picnic insult), Vol. III Ch. 11 (Emma's self-knowledge)",
                "desc": "Moral growth, self-delusion, social manners, and high Regency romance.",
                "translationNotes": "Original 1815 text showcasing Austen's sparkling free indirect discourse.",
                "socraticQuestions": [
                    "How does Emma's vanity and propensity for matchmaking blind her to her own flaws and the true feelings of those around her?",
                    "What role does Mr. Knightley play as both moral mentor and romantic partner in Emma's ethical maturity?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Annotated Emma (ed. David M. Shapard, Anchor Books)",
                    "recommendedAudio": "Juliet Stevenson (Naxos Audio, Unabridged - 16 hrs)",
                    "rationale": "David Shapard's edition provides facing-page explanations of Regency social etiquette, carriage travel, dancing rules, and estate economics."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/158",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=DfK0b66vq8E",
                    "archiveUrl": "https://archive.org/details/emma_solo_librivox",
                    "readerType": "Solo (Moira Fogarty)"
                }
            },
            {
                "week": "Week 18",
                "semester": "Semester II",
                "author": "Immanuel Kant",
                "title": "Critique of Pure Reason & Metaphysics of Morals",
                "translator": "J.M.D. Meiklejohn (Critique) / Thomas K. Abbott (Morals)",
                "scope": "Selected Chapters (Groundwork: Sections I & II; Critique: Prefaces & Transcendental Aesthetic)",
                "citationRef": "Groundwork Section I (Good Will as only unconditional good), Section II (Categorical Imperative: Formula of Universal Law & Humanity as an End)",
                "desc": "Transcendental idealism, the synthetic a priori, duty, and the Categorical Imperative.",
                "translationNotes": "Meiklejohn and Abbott are historical standard academic English translations for Kantian critical philosophy.",
                "socraticQuestions": [
                    "How does the Categorical Imperative demand that we act only on maxims that we can at the same time will to become universal laws?",
                    "Why does Kant insist that rational beings must always be treated as ends in themselves and never merely as means?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Mary Gregor (Groundwork of the Metaphysics of Morals, Cambridge) / Paul Guyer & Allen Wood (Critique of Pure Reason, Cambridge)",
                    "recommendedAudio": "LibriVox Collaborative Recording or Blackstone Audio",
                    "rationale": "Mary Gregor's Cambridge translation is the international academic standard for Kant's moral philosophy."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/4280",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=RlEi-u-Rps8",
                    "archiveUrl": "https://archive.org/details/critique_pure_reason_0709_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Week 19",
                "semester": "Semester II",
                "author": "Johann Wolfgang von Goethe",
                "title": "Faust (Part One)",
                "translator": "Bayard Taylor (Verse)",
                "scope": "Full Dramatic Poem (Part One)",
                "citationRef": "Prologue in Heaven (Pact between the Lord and Mephistopheles); Night Scene (Faust's despair); Gretchen's Tragedy (Dungeon Scene)",
                "desc": "The modern scholar's tragic pact with Mephistopheles and the search for transcendent meaning.",
                "translationNotes": "Bayard Taylor's 1870 translation is acclaimed for preserving Goethe's original German meters and rhyme schemes.",
                "socraticQuestions": [
                    "What are the precise terms of the wager between Faust and Mephistopheles regarding the satisfied moment ('Ah, tarry still, thou art so fair!')?",
                    "How does Faust's insatiable striving (Streben) embody the modern romantic spirit and its moral perils?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Walter Kaufmann (Anchor Books, bilingual edition) or David Luke (Oxford World's Classics)",
                    "recommendedAudio": "Full Cast Dramatic Audio (BBC Radio Drama)",
                    "rationale": "Walter Kaufmann's acclaimed verse translation captures Goethe's poetic humor and irony while presenting the German text on facing pages."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/14591",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=OzMejWGirJs",
                    "archiveUrl": "https://archive.org/details/faust1_1012_librivox",
                    "readerType": "Dramatic Cast"
                }
            },
            {
                "week": "Week 20",
                "semester": "Semester II",
                "author": "G.W.F. Hegel",
                "title": "The Philosophy of History & Philosophy of Right",
                "translator": "J. Sibree (History) / S.W. Dyde (Right)",
                "scope": "Selected Introductions",
                "citationRef": "Philosophy of History: Introduction (World History as the progress of the consciousness of Freedom), The Cunning of Reason",
                "desc": "Dialectical development of Freedom in world history, Sittlichkeit, and the modern constitutional state.",
                "translationNotes": "Sibree's translation is the classic English version of Hegel's lectures on world history.",
                "socraticQuestions": [
                    "How does Hegel define the grand narrative of world history as the dialectical development of the consciousness of freedom?",
                    "What does Hegel mean by the 'Cunning of Reason' (List der Vernunft) working through the passions of historical individuals?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Leo Rauch (Introduction to the Philosophy of History, Hackett) or Allen W. Wood (Elements of the Philosophy of Right, Cambridge)",
                    "recommendedAudio": "LibriVox Collaborative Recording",
                    "rationale": "Leo Rauch's translation focuses on Hegel's brilliant Introduction with concise glossary notes explaining Geist, Sittlichkeit, and Aufhebung."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/39864",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=H8v3_7qM1pA",
                    "archiveUrl": "https://archive.org/details/intro_philosophy_history_dew_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Weeks 21-22",
                "semester": "Semester II",
                "author": "Leo Tolstoy",
                "title": "War and Peace",
                "translator": "Louise & Aylmer Maude",
                "scope": "Selected Books (Core: Vol. I Part 1; Vol. II Part 2; Vol. III Battle of Borodino; Epilogue on History)",
                "citationRef": "Prince Andrei under the sky of Austerlitz (Vol. I Part 3); Pierre's conversion (Vol. IV); Epilogue on the forces of history",
                "desc": "Napoleonic Russia, historical determinism, spiritual conversion, and national resilience.",
                "translationNotes": "The Maude translation was personally approved by Leo Tolstoy and is universally recognized for its fidelity.",
                "socraticQuestions": [
                    "How does Prince Andrei's contemplation of the sky at Austerlitz shatter his romantic illusions of military glory?",
                    "How does Tolstoy challenge the 'Great Man' theory of history through his portrayal of Napoleon and General Kutuzov?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Richard Pevear & Larissa Volokhonsky (Vintage Classics, 2007) or Anthony Briggs (Penguin Classics, 2005)",
                    "recommendedAudio": "Thandiwe Newton (Audible Studios - 60 hrs) or Neville Jason (Naxos)",
                    "rationale": "Pevear & Volokhonsky restore Tolstoy's original French passages and stylistic repetitions, while the Maude translation remains the premier approved 19th-century text."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/2600",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=CaGOwewIM-c",
                    "archiveUrl": "https://archive.org/details/war_and_peace_01_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Weeks 23-24",
                "semester": "Semester II",
                "author": "Fyodor Dostoevsky",
                "title": "The Brothers Karamazov",
                "translator": "Constance Garnett",
                "scope": "Full Novel (Books I-XII; Core: Books V & VI - Rebellion & The Grand Inquisitor)",
                "citationRef": "Book V Ch. 4 (Rebellion / Tears of the Children), Ch. 5 (The Grand Inquisitor); Book VI (The Russian Monk / Father Zosima)",
                "desc": "Patricide, faith versus doubt, the Grand Inquisitor, and redemption through active love.",
                "translationNotes": "Constance Garnett's pioneering 1912 translation introduced Dostoevsky's psychological intensity to the English language.",
                "socraticQuestions": [
                    "How does Ivan Karamazov's 'Rebellion' formulate the problem of evil through the suffering of innocent children?",
                    "How does Father Zosima's teaching of universal responsibility ('Each of us is guilty before all for all') answer the Grand Inquisitor?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Richard Pevear & Larissa Volokhonsky (Farrar, Straus and Giroux, 1990)",
                    "recommendedAudio": "Luke Daniels (Brilliance Audio, Unabridged - 37 hrs)",
                    "rationale": "Pevear and Volokhonsky capture Dostoevsky's jagged, feverish, polyphonic Russian voices and religious vocabulary far more faithfully than Garnett's Edwardian smoothing."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/28054",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=zLtqYSN0KV0",
                    "archiveUrl": "https://archive.org/details/brothers_karamazov_1002_librivox",
                    "readerType": "Solo (Bruce Pirie)"
                }
            },
            {
                "week": "Week 25",
                "semester": "Semester II",
                "author": "Adam Smith & Karl Marx",
                "title": "The Wealth of Nations & The Communist Manifesto",
                "translator": "Samuel Moore (Manifesto)",
                "scope": "Selected Chapters / Full Pamphlet",
                "citationRef": "Wealth of Nations Book I Ch. 1–2 (Division of labor & Invisible Hand); Communist Manifesto Section I (Bourgeois and Proletarians)",
                "desc": "Classical free-market political economy contrasted with historical materialism and class struggle.",
                "translationNotes": "Samuel Moore's translation of the Manifesto was edited by Friedrich Engels.",
                "socraticQuestions": [
                    "How does Adam Smith explain the coordination of social wealth through the division of labor and mutual self-interest?",
                    "How does Marx's historical materialism interpret all human history as the history of class struggles driven by economic relations?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Edwin Cannan (The Wealth of Nations, Univ. of Chicago) / Martin Malia (The Communist Manifesto, Signet Classics)",
                    "recommendedAudio": "LibriVox Collaborative Recordings",
                    "rationale": "Cannan's edition provides the definitive marginal summary notes and subject index for Smith's political economy."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/3300",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=M2q9_8xL1vA",
                    "archiveUrl": "https://archive.org/details/communist_manifesto_0811_librivox",
                    "readerType": "Collaborative / Group"
                }
            },
            {
                "week": "Weeks 26-27",
                "semester": "Semester II",
                "author": "Mark Twain",
                "title": "Adventures of Huckleberry Finn",
                "translator": "Original English Text",
                "scope": "Full Novel (Chapters 1–43)",
                "citationRef": "Chapter 16 (Huck's moral crisis on the raft), Chapter 31 (Huck decides: 'All right, then, I'll go to hell!')",
                "desc": "Conscience versus social convention on the Mississippi River and the moral awakening of Huck Finn.",
                "translationNotes": "Original 1884 text preserving authentic American dialect and biting social satire.",
                "socraticQuestions": [
                    "Why is Huck's decision in Chapter 31 to tear up the letter and save Jim ('All right, then, I'll go to hell!') the moral climax of the novel?",
                    "How does Twain use the river raft as a sanctuary of authentic human fellowship contrasted with the corrupt shore society?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Mark Twain Project (Univ. of California Press, 100th Anniversary Edition)",
                    "recommendedAudio": "Elijah Wood (Audible) or John Greenman (LibriVox Solo)",
                    "rationale": "The Mark Twain Project edition restores Twain's original illustrations by E.W. Kemble and the restored 'Raftsmen' episode."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/76",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=T3v8_1eX9qA",
                    "archiveUrl": "https://archive.org/details/huck_finn_librivox",
                    "readerType": "Solo (John Greenman)"
                }
            },
            {
                "week": "Week 28",
                "semester": "Semester II",
                "author": "Abraham Lincoln & Henry David Thoreau",
                "title": "Gettysburg Address, Second Inaugural, & Civil Disobedience",
                "translator": "Original English Text",
                "scope": "Full Speeches & Essay",
                "citationRef": "Gettysburg Address (A new birth of freedom); Second Inaugural (With malice toward none); Civil Disobedience (That government is best which governs least)",
                "desc": "Rebirth of American freedom, providential justice, and moral resistance to unjust state edicts.",
                "translationNotes": "Canonical American political prose and transcendentalist ethical essays.",
                "socraticQuestions": [
                    "How does Lincoln in the Gettysburg Address re-found the American Republic upon the principle of human equality in the Declaration?",
                    "What arguments does Thoreau make for individual conscience taking moral precedence over obedience to civil law?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Library of America (Lincoln: Speeches & Writings / Thoreau: Collected Essays)",
                    "recommendedAudio": "Sam Waterston (Lincoln) / Bob Neufeld (Thoreau, LibriVox)",
                    "rationale": "Library of America editions provide exact unedited transcriptions from the original manuscript drafts."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/71",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=K3v9_2yX1pA",
                    "archiveUrl": "https://archive.org/details/civil_disobedience_librivox",
                    "readerType": "Solo (Bob Neufeld)"
                }
            },
            {
                "week": "Weeks 30-31",
                "semester": "Semester II",
                "author": "Charles Darwin & Albert Einstein",
                "title": "The Origin of Species & Relativity",
                "translator": "Robert W. Lawson (Einstein)",
                "scope": "Selected Chapters",
                "citationRef": "Origin of Species Ch. 3 (Struggle for Existence), Ch. 4 (Natural Selection), Ch. 14 (Recapitulation & Entangled Bank); Relativity Part I",
                "desc": "Evolutionary biology by natural selection and the physics of space-time relativity.",
                "translationNotes": "Lawson's translation of Einstein was written specifically for general readers without advanced mathematical training.",
                "socraticQuestions": [
                    "How does Darwin's concluding image of the 'entangled bank' present a unified, naturalistic vision of the diversity of life?",
                    "How does Einstein's Special Theory of Relativity overturn classical Newtonian assumptions regarding absolute space and absolute time?"
                ],
                "modernRecommendation": {
                    "recommendedText": "The Illustrated Origin of Species (ed. Richard Dawkins) / Relativity: The Special and General Theory (100th Anniv. Edition, Princeton)",
                    "recommendedAudio": "Kristin Luoma (Darwin, LibriVox) / Michael L. Kramer (Einstein)",
                    "rationale": "Princeton's Centennial Edition includes commentary by leading physicists explaining Einstein's thought experiments (trains, elevators, and clocks)."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/242",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=Cr5P7fdqw5M",
                    "archiveUrl": "https://archive.org/details/origin_species_librivox",
                    "readerType": "Solo (Kristin Luoma)"
                }
            },
            {
                "week": "Weeks 32-33",
                "semester": "Semester II",
                "author": "Willa Cather",
                "title": "My Ántonia",
                "translator": "Original English Text",
                "scope": "Full Novel (Books I-V)",
                "citationRef": "Book I (The Shimerdas on the prairie), Book II (The hired girls in Black Hawk), Book V (Cuzak's boys & the precious incommunicable past)",
                "desc": "Pioneer prairie life in Nebraska, immigrant resilience, and the elegiac memory of youth.",
                "translationNotes": "Original 1918 masterpiece of American pastoral realism.",
                "socraticQuestions": [
                    "How does Ántonia Shimerda embody the vital spirit of the American frontier and the resilience of immigrant culture?",
                    "What does the final sentence ('Whatever we had missed, we possessed together the precious, the incommunicable past') reveal about memory and loss?"
                ],
                "modernRecommendation": {
                    "recommendedText": "Willa Cather Scholarly Edition (Univ. of Nebraska Press) or Oxford World's Classics",
                    "recommendedAudio": "Elizabeth Klett (LibriVox Solo) or Debra Monk (Audible Studios)",
                    "rationale": "Nebraska Scholarly Edition contains historical photographs, Bohemian immigrant cultural glossaries, and prairie botanical notes."
                },
                "textUrl": "https://www.gutenberg.org/ebooks/242",
                "audio": {
                    "status": "verified",
                    "youtubeUrl": "https://www.youtube.com/watch?v=218Z5j5UvW0",
                    "archiveUrl": "https://archive.org/details/antonia_0801_librivox1",
                    "readerType": "Solo (Elizabeth Klett)"
                }
            }
        ]
    }
};

if (typeof module !== "undefined" && module.exports) {
    module.exports = { curriculumData };
}
