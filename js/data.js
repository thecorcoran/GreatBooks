/**
 * Great Books Audio Directory: curriculum data.
 *
 * Each reading holds one or more works. A work links to a text and, where one
 * exists, a LibriVox recording of that same translation. Readers and running
 * times come from LibriVox's catalog. Run `npm run check` after changing a link.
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
        "scope": "Full Work",
        "desc": "The mythic origins of the Greek cosmos and the suffering titan's defiance of Zeus.",
        "citationRef": "Theogony ll. 1–115, 507–616; Prometheus ll. 1–127, 436–506",
        "id": "theogony-prometheus-bound",
        "works": [
          {
            "title": "Theogony",
            "translator": "Hugh G. Evelyn-White",
            "textUrl": "https://www.gutenberg.org/ebooks/348",
            "audio": {
              "url": "https://librivox.org/works-and-days-the-theogony-and-the-shield-of-heracles-by-hesiod/",
              "archiveId": "worksdaystheogonyshieldofheracles_1509_librivox",
              "readers": "Arthur Krolman",
              "minutes": 149
            },
            "note": "The Theogony is the second section of the recording."
          },
          {
            "title": "Prometheus Bound",
            "translator": "Theodore Alois Buckley",
            "textUrl": "https://www.gutenberg.org/ebooks/27458",
            "audio": {
              "url": "https://librivox.org/prometheus-bound-by-aeschylus/",
              "archiveId": "prometheus_bound_1302_librivox",
              "readers": "8 readers",
              "minutes": 63
            }
          }
        ],
        "socraticQuestions": [
          "How does Hesiod's cosmic order emerge from Chaos, and what role do the Muses play in establishing divine truth?",
          "Is Prometheus's theft of fire an act of noble philanthropy or destructive hubris against divine order?"
        ],
        "modernRecommendation": {
          "recommendedText": "M.L. West (Oxford World's Classics) for Hesiod; James Scully & C. John Herington (Oxford) for Prometheus Bound",
          "recommendedAudio": "David Warner & Cast (Naxos Audio / BBC Radio)",
          "rationale": "M.L. West provides modern philological accuracy for Hesiod's genealogical cosmology, while Scully & Herington restore the driving poetic meter of Aeschylean tragedy."
        }
      },
      {
        "week": "Weeks 2-3",
        "semester": "Semester I",
        "author": "Homer",
        "title": "The Iliad",
        "scope": "Full Work (Core Books: 1, 6, 9, 16, 18, 22, 24)",
        "desc": "The wrath of Achilles, the heroic code of honor, and the tragic mortality of the Trojan War.",
        "citationRef": "Iliad I.1–244 (Wrath), VI.390–502 (Hector & Andromache), IX (Embassy), XXIV.468–676 (Priam's Ransom)",
        "id": "the-iliad",
        "works": [
          {
            "title": "The Iliad",
            "translator": "Samuel Butler",
            "textUrl": "https://www.gutenberg.org/ebooks/2199",
            "audio": {
              "url": "https://librivox.org/the-iliad-version-2-by-homer/",
              "archiveId": "iliadv2_2407_librivox",
              "readers": "Peter Dann",
              "minutes": 849
            }
          }
        ],
        "socraticQuestions": [
          "What is the classical heroic code (timê and kleos), and why does Achilles reject Agamemnon's embassy in Book 9?",
          "How does the meeting between Priam and Achilles in Book 24 transform the meaning of tragic human mortality and grief?"
        ],
        "translationNotes": "Butler translates Homer into straightforward Victorian prose, emphasizing rapid narrative momentum over dactylic hexameter.",
        "modernRecommendation": {
          "recommendedText": "Robert Fagles (Penguin Classics, 1990) or Richmond Lattimore (Univ. of Chicago, 1951)",
          "recommendedAudio": "Derek Jacobi (Penguin Audio, abridged)",
          "rationale": "Butler's prose strips Homer of poetic meter. Fagles and Lattimore preserve the oral-formulaic cadence, epithets, and tragic elevation crucial for reciting and hearing epic verse."
        }
      },
      {
        "week": "Weeks 4-5",
        "semester": "Semester I",
        "author": "Homer",
        "title": "The Odyssey",
        "scope": "Full Work (Core Books: 1, 5, 9–12, 16, 19, 21–23)",
        "desc": "Odysseus's perilous nostos (homecoming) to Ithaca, testing cunning against fate and hubris.",
        "citationRef": "Odyssey I.1–21 (Invocation), IX.105–566 (Cyclops & Metis), XIX (Penelope), XXII (Suitor Slaughter)",
        "id": "the-odyssey",
        "works": [
          {
            "title": "The Odyssey",
            "translator": "Samuel Butler",
            "textUrl": "https://www.gutenberg.org/ebooks/1727",
            "audio": {
              "url": "https://librivox.org/the-odyssey-version-4-by-homer/",
              "archiveId": "odyssey_2409_librivox",
              "readers": "Peter Dann",
              "minutes": 647
            }
          }
        ],
        "socraticQuestions": [
          "How does Odysseus's cunning (metis) contrast with Achilles' martial force (bie)?",
          "In what ways is xenia (sacred hospitality) presented as the foundational moral test of classical civilization?"
        ],
        "translationNotes": "Butler's prose highlights domestic details and psychological wit in Odysseus's journey.",
        "modernRecommendation": {
          "recommendedText": "Robert Fagles (Penguin Classics, 1996) or Emily Wilson (W.W. Norton, 2017)",
          "recommendedAudio": "Ian McKellen (Penguin Audio, Unabridged) or Claire Danes (Audible)",
          "rationale": "Emily Wilson renders Homer into clean, strict iambic pentameter, while Fagles' translation voiced by Sir Ian McKellen provides the definitive modern theatrical listening experience."
        }
      },
      {
        "week": "Week 6",
        "semester": "Semester I",
        "author": "Aeschylus",
        "title": "The Oresteia (Agamemnon, Libation Bearers, Eumenides)",
        "scope": "Full Trilogy",
        "desc": "Tragic trilogy tracing the shift from tribal blood-feud vengeance to civic justice and the rule of law.",
        "citationRef": "Agamemnon ll. 160–257 (Hymn to Zeus / Pathei Mathos); Eumenides ll. 566–777 (Areopagus Trial)",
        "id": "the-oresteia-agamemnon-libation-bearers",
        "works": [
          {
            "title": "The Oresteia",
            "translator": "E. D. A. Morshead",
            "textUrl": "https://www.gutenberg.org/ebooks/8604",
            "audio": {
              "url": "https://librivox.org/the-oresteia-by-aeschylus/",
              "archiveId": "oresteia_1002_librivox",
              "readers": "20 readers",
              "minutes": 260
            }
          }
        ],
        "socraticQuestions": [
          "How does the trilogy resolve the endless cycle of blood-feud vengeance through civic trial by jury?",
          "What does Athena's transformation of the Furies into the Eumenides reveal about the necessary role of reverence and fear in justice?"
        ],
        "translationNotes": "Morshead's verse captures the dense choral majesty and archaic religious gravity of Aeschylus.",
        "modernRecommendation": {
          "recommendedText": "Robert Fagles (Penguin Classics) or Peter Meineck (Hackett Publishing)",
          "recommendedAudio": "Full Cast Dramatic Audio (BBC Radio Drama / L.A. Theatre Works)",
          "rationale": "Morshead's Victorian diction can obscure complex choral metaphors. Fagles and Meineck provide clear stage-ready poetic syntax designed for dramatic comprehension."
        }
      },
      {
        "week": "Week 7",
        "semester": "Semester I",
        "author": "Euripides",
        "title": "The Trojan Women & Alcestis",
        "scope": "Full Plays",
        "desc": "The devastation of the vanquished Trojan women and the heroic sacrifice of Alcestis.",
        "citationRef": "Trojan Women ll. 1–97, 608–799; Alcestis ll. 136–212, 280–392",
        "id": "the-trojan-women-alcestis",
        "works": [
          {
            "title": "The Trojan Women",
            "translator": "Gilbert Murray",
            "textUrl": "https://www.gutenberg.org/ebooks/10096",
            "audio": {
              "url": "https://librivox.org/the-trojan-women-by-euripides/",
              "archiveId": "thetrojanwomen_1008_librivox",
              "readers": "14 readers",
              "minutes": 103
            }
          },
          {
            "title": "Alcestis",
            "translator": "Gilbert Murray",
            "textUrl": "https://www.gutenberg.org/ebooks/10523",
            "audio": {
              "url": "https://librivox.org/alcestis-by-euripides/",
              "archiveId": "alcestis_1303_librivox",
              "readers": "11 readers",
              "minutes": 77
            }
          }
        ],
        "socraticQuestions": [
          "How does Euripides expose the brutality and moral degradation of imperial conquest through the captive Trojan women?",
          "Does Admetus truly love Alcestis, or is his grief self-absorbed? What constitutes authentic self-sacrifice?"
        ],
        "translationNotes": "Murray's rhymed verse brings musical lyricism, though students should note its late-Victorian aesthetic idiom.",
        "modernRecommendation": {
          "recommendedText": "David Kovacs (Loeb Classical Library / Harvard Univ. Press) or Nicholas Rudall (Ivan R. Dee)",
          "recommendedAudio": "BBC Radio 3 Full Cast Recording",
          "rationale": "Gilbert Murray's rhymed verse softens Euripides' stark realism. Modern unrhymed translations restore the raw psychological grief of Hecuba and Andromache."
        }
      },
      {
        "week": "Week 8",
        "semester": "Semester I",
        "author": "Aesop",
        "title": "Aesop's Fables",
        "scope": "Selected Fables",
        "desc": "Classical moral exemplars, allegories, and ethical animal fables.",
        "citationRef": "Fables: Wolf and Lamb, Town & Country Mouse, Tortoise & Hare, Belly & Members",
        "id": "aesops-fables",
        "works": [
          {
            "title": "Aesop's Fables",
            "translator": "V. S. Vernon Jones",
            "textUrl": "https://www.gutenberg.org/ebooks/11339",
            "audio": {
              "url": "https://librivox.org/aesops-fables-new-translation-by-aesop/",
              "archiveId": "aesops_fables_-_new_translation_1407_librivox",
              "readers": "Rosslyn Carlyle",
              "minutes": 269
            }
          }
        ],
        "socraticQuestions": [
          "How do animal allegories function as indirect critiques of political tyranny and human hypocrisy?",
          "Is the moral vision of Aesop fundamentally conservative or subtly subversive of worldly power?"
        ],
        "translationNotes": "Vernon Jones offers clear prose translations with concise traditional moral epigrams.",
        "modernRecommendation": {
          "recommendedText": "Laura Gibbs (Oxford World's Classics, 2002)",
          "recommendedAudio": "Derek Jacobi or Bill Homewood (Naxos Audio)",
          "rationale": "Laura Gibbs translates directly from early Greek and Latin recensions rather than medieval retellings, organizing fables by ancient thematic categories."
        }
      },
      {
        "week": "Week 9",
        "semester": "Semester I",
        "author": "Sophocles",
        "title": "Oedipus Rex & Oedipus at Colonus",
        "scope": "Full Plays",
        "desc": "Fate, divine justice, self-discovery, and the tragic redemption of Oedipus.",
        "citationRef": "Oedipus Rex ll. 1–150, 1086–1222; Colonus ll. 1556–1669",
        "id": "oedipus-rex-oedipus-at-colonus",
        "works": [
          {
            "title": "Oedipus Rex",
            "translator": "Francis Storr",
            "textUrl": "https://www.gutenberg.org/ebooks/31",
            "audio": {
              "url": "https://librivox.org/oedipus-rex-by-sophocles/",
              "archiveId": "oedipus_rex_1008_librivox",
              "readers": "10 readers",
              "minutes": 85
            }
          },
          {
            "title": "Oedipus at Colonus",
            "translator": "Francis Storr",
            "textUrl": "https://www.gutenberg.org/ebooks/31",
            "audio": {
              "url": "https://librivox.org/oedipus-at-colonus-by-sophocles/",
              "archiveId": "oedipusatcolonus_1009_librivox",
              "readers": "10 readers",
              "minutes": 96
            }
          }
        ],
        "socraticQuestions": [
          "Is Oedipus a victim of arbitrary fate, or is his downfall the tragic result of his relentless search for truth?",
          "How does the blind, wandering Oedipus in Colonus become transformed into a source of sacred blessing for Athens?"
        ],
        "translationNotes": "Storr's Loeb Classical Library verse retains dramatic irony and formal dignity.",
        "modernRecommendation": {
          "recommendedText": "Robert Fagles (Three Theban Plays, Penguin Classics) or David Grene (Univ. of Chicago)",
          "recommendedAudio": "Michael Sheen & Cast (Naxos Audio) / Derek Jacobi (BBC)",
          "rationale": "Fagles' Theban Plays translation is the gold standard for high school and university seminars, maintaining poetic urgency and clear choral strophes."
        }
      },
      {
        "week": "Week 10",
        "semester": "Semester I",
        "author": "Sophocles & Euripides",
        "title": "Antigone & Hippolytus",
        "scope": "Full Plays",
        "desc": "Divine law versus human edicts in Antigone, and holy passion versus pride in Hippolytus.",
        "citationRef": "Antigone ll. 440–525 (Unwritten Laws), 781–800 (Ode to Eros); Hippolytus ll. 373–430",
        "id": "antigone-hippolytus",
        "works": [
          {
            "title": "Antigone",
            "translator": "Francis Storr",
            "textUrl": "https://www.gutenberg.org/ebooks/31",
            "audio": {
              "url": "https://librivox.org/antigone-by-sophocles/",
              "archiveId": "antigone_1009_librivox",
              "readers": "10 readers",
              "minutes": 74
            }
          },
          {
            "title": "Hippolytus",
            "translator": "Gilbert Murray",
            "textUrl": "https://www.gutenberg.org/ebooks/8418",
            "audio": {
              "url": "https://librivox.org/hippolytus-by-euripides/",
              "archiveId": "hippolytus_1209_librivox",
              "readers": "12 readers",
              "minutes": 99
            }
          }
        ],
        "socraticQuestions": [
          "Does Antigone act out of pure religious piety or familial obstinacy? How does Creon justify the supremacy of state stability?",
          "How do Aphrodite and Artemis represent irreconcilable psychological and cosmic forces in human nature?"
        ],
        "translationNotes": "Paired editions contrast Sophoclean cosmic choral harmony with Euripidean psychological conflict.",
        "modernRecommendation": {
          "recommendedText": "Robert Fagles (Antigone, Penguin) / David Kovacs (Hippolytus, Harvard)",
          "recommendedAudio": "Fiona Shaw, Juliet Stevenson (Naxos Audio / BBC Drama)",
          "rationale": "Modern translations clarify the central debate in Antigone on natural law vs positive law, and strip Gilbert Murray's Victorian rhyming from Hippolytus."
        }
      },
      {
        "week": "Weeks 11-14",
        "semester": "Semester I",
        "author": "Herodotus",
        "title": "The Histories",
        "scope": "Selected Books (Books 1, 7, 8)",
        "desc": "The origin of history: the Persian Empire, Greek freedom, Marathon, Thermopylae, and Salamis.",
        "citationRef": "Book I.29–33 (Solon & Croesus), VII.201–239 (Thermopylae), VIII.83–96 (Salamis)",
        "id": "the-histories",
        "works": [
          {
            "title": "Histories, Book 1",
            "translator": "A. D. Godley",
            "textUrl": "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126",
            "otherText": {
              "label": "G. C. Macaulay, volume 1",
              "url": "https://www.gutenberg.org/ebooks/2707"
            },
            "audio": {
              "url": "https://librivox.org/herodotus-histories-vol-1/",
              "archiveId": "herodotus_histories1_0811_librivox1",
              "readers": "10 readers",
              "minutes": 614
            }
          },
          {
            "title": "Histories, Books 7 and 8",
            "translator": "A. D. Godley",
            "textUrl": "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0126",
            "otherText": {
              "label": "G. C. Macaulay, volume 2",
              "url": "https://www.gutenberg.org/ebooks/2456"
            },
            "audio": {
              "url": "https://librivox.org/herodotus-histories-vol-3-by-herodotus-of-halicarnassus/",
              "archiveId": "herodotus_histories_3_0912_librivox",
              "readers": "6 readers",
              "minutes": 422
            }
          }
        ],
        "socraticQuestions": [
          "What is Solon's lesson to Croesus regarding human prosperity, divine retribution (nemesis), and counting no man happy until death?",
          "How does Herodotus explain the ideological clash between Greek civic freedom (isonomia) and Persian imperial autocracy?"
        ],
        "modernRecommendation": {
          "recommendedText": "Aubrey de Sélincourt (rev. John Marincola, Penguin Classics) or The Landmark Herodotus (ed. Robert Strassler)",
          "recommendedAudio": "David Timson (Naxos Audio, Unabridged) or George Guidall",
          "rationale": "The Landmark Herodotus offers comprehensive maps, timelines, and running annotations indispensable for following the Persian and Greek geographical campaigns."
        }
      },
      {
        "week": "Week 15",
        "semester": "Semester I",
        "author": "Plutarch",
        "title": "Greek Lives (Lycurgus, Solon, Pericles, Alcibiades)",
        "scope": "Selected Lives",
        "desc": "Foundational moral and political biographies of legendary Athenian and Spartan leaders.",
        "citationRef": "Life of Lycurgus §8–14 (Spartan Agoge), Life of Pericles §12–14 (Parthenon Building)",
        "id": "greek-lives-lycurgus-solon-pericles-alci",
        "works": [
          {
            "title": "Lycurgus and Solon",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives01plut2",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/plutarchs_parallel_lives_vol_1/",
              "archiveId": "parallel_lives01_0810_librivox1",
              "readers": "6 readers",
              "minutes": 523
            }
          },
          {
            "title": "Pericles",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/liveswithenglish03plutuoft",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-of-the-noble-greeks-and-romans-vol-3-by-lucius-mestrius-plutarchus/",
              "archiveId": "plutarchs_lives_vol_3_0911_librivox",
              "readers": "2 readers",
              "minutes": 346
            }
          },
          {
            "title": "Alcibiades",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives04plutuoft",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-of-the-noble-greeks-and-romans-vol-4-by-lucius-mestrius-plutarchus/",
              "archiveId": "parallellivesvol4_1602_librivox",
              "readers": "John Burlinson",
              "minutes": 512
            }
          }
        ],
        "socraticQuestions": [
          "What are the moral virtues and perils of the Spartan communal regimen compared to Athenian democratic culture?",
          "How does the career of Alcibiades demonstrate the volatility of charisma and unbridled ambition in a democratic state?"
        ],
        "modernRecommendation": {
          "recommendedText": "Rex Warner (Penguin Classics, The Rise and Fall of Athens) or Robin Waterfield (Oxford)",
          "recommendedAudio": "Nicholas Boulton (Audible Studios) / Charlton Griffin",
          "rationale": "Rex Warner and Robin Waterfield modernize Dryden's 17th-century complex periodic sentences into clear, vivid modern narrative prose."
        }
      },
      {
        "week": "Week 16",
        "semester": "Semester I",
        "author": "Euripides",
        "title": "Medea & The Bacchae",
        "scope": "Full Plays",
        "desc": "Passionate vengeance in Corinth and Dionysian frenzy in Thebes.",
        "citationRef": "Medea ll. 214–270, 1019–1080; Bacchae ll. 64–169, 1043–1152",
        "id": "medea-the-bacchae",
        "works": [
          {
            "title": "Medea",
            "translator": "Gilbert Murray",
            "textUrl": "https://www.gutenberg.org/ebooks/35451",
            "audio": {
              "url": "https://librivox.org/medea-by-euripides/",
              "archiveId": "medea_1204_librivox",
              "readers": "12 readers",
              "minutes": 105
            }
          },
          {
            "title": "The Bacchae",
            "translator": "Gilbert Murray",
            "textUrl": "https://www.gutenberg.org/ebooks/8418",
            "audio": {
              "url": "https://librivox.org/the-bacchae-by-euripides/",
              "archiveId": "thebacchae_1011_librivox",
              "readers": "8 readers",
              "minutes": 95
            }
          }
        ],
        "socraticQuestions": [
          "How does Medea's inner monologue (thymos vs bouleumata) dramatize the tragic defeat of rational reflection by vengeful passion?",
          "What does King Pentheus's destruction reveal about the fatal danger of repressing the irrational and the sacred?"
        ],
        "translationNotes": "Murray's lyrical verse highlights the ecstatic and psychological intensity of Euripidean drama.",
        "modernRecommendation": {
          "recommendedText": "Robin Robertson (The Bacchae, Ecco/HarperCollins) / Rex Warner (Medea, Univ. of Chicago)",
          "recommendedAudio": "Fiona Shaw (Medea, Naxos Audio) / Alan Cumming (The Bacchae)",
          "rationale": "Robin Robertson's unrhymed verse restores the savage rhythmic energy and terrifying choral chants of Dionysian worship."
        }
      },
      {
        "week": "Weeks 18-19",
        "semester": "Semester II",
        "author": "Thucydides",
        "title": "The Peloponnesian War",
        "scope": "Selected Books (Books 1, 2, 5)",
        "desc": "Realist political analysis of the catastrophic conflict between Athens and Sparta.",
        "citationRef": "Book II.35–46 (Funeral Oration), II.47–54 (Plague), V.84–116 (Melian Dialogue)",
        "id": "the-peloponnesian-war",
        "works": [
          {
            "title": "The Peloponnesian War",
            "translator": "Richard Crawley",
            "textUrl": "https://www.gutenberg.org/ebooks/7142",
            "audio": {
              "url": "https://archive.org/details/historyofthepeloponnesianwar2_2603_librivox",
              "archiveId": "historyofthepeloponnesianwar2_2603_librivox",
              "readers": "Peter Dann",
              "minutes": 1175
            }
          }
        ],
        "socraticQuestions": [
          "How does the Melian Dialogue ('The strong do what they can and the weak suffer what they must') challenge traditional classical morality?",
          "Contrast Pericles' idealized funeral oration with the moral breakdown of Athenian civic virtue during the plague."
        ],
        "translationNotes": "Crawley's translation conveys Thucydides' compressed, austere political realism.",
        "modernRecommendation": {
          "recommendedText": "The Landmark Thucydides (ed. Robert B. Strassler, trans. Richard Crawley rev.) or Rex Warner (Penguin)",
          "recommendedAudio": "George Guidall (Recorded Books, Unabridged - 24 hrs)",
          "rationale": "The Landmark edition provides essential battlefield maps, naval charts, and side-by-side chronological marginal notes."
        }
      },
      {
        "week": "Week 20",
        "semester": "Semester II",
        "author": "Presocratic Philosophers",
        "title": "Fragments (Heraclitus, Parmenides, Anaxagoras)",
        "scope": "Selected Fragments",
        "desc": "The primordial cosmological search for the fundamental principle (arche) and Being.",
        "citationRef": "Heraclitus Fr. B12, B30, B50 (Logos); Parmenides Fr. B1–B8 (Way of Truth)",
        "id": "fragments-heraclitus-parmenides-anaxagor",
        "works": [
          {
            "title": "Early Greek Philosophy (the fragments, with commentary)",
            "translator": "John Burnet",
            "textUrl": "https://www.gutenberg.org/ebooks/67097",
            "note": "LibriVox has no recording of Burnet."
          }
        ],
        "socraticQuestions": [
          "How does Heraclitus's concept of universal flux (panta rhei) reconcile with the eternal unifying order of the Logos?",
          "Why does Parmenides argue that non-being is strictly unthinkable and change is an illusion of mortal senses?"
        ],
        "translationNotes": "Burnet's scholarly translations in Early Greek Philosophy established modern English study of Presocratics.",
        "modernRecommendation": {
          "recommendedText": "G.S. Kirk, J.E. Raven, & M. Schofield (The Presocratic Philosophers, Cambridge Univ. Press) or Robin Waterfield (Oxford)",
          "rationale": "KRS provides modern critical Greek text commentary analyzing the transition from mythos to logos in early Ionian thought."
        }
      },
      {
        "week": "Weeks 21-22",
        "semester": "Semester II",
        "author": "Plato",
        "title": "Ion, Meno, & Gorgias",
        "scope": "Full Dialogues",
        "desc": "Socratic investigations into poetic inspiration, the teachability of virtue, and rhetoric versus truth.",
        "citationRef": "Ion 533d–536d (Divine Inspiration); Meno 80a–86c (Recollection); Gorgias 482c–486d (Callicles)",
        "id": "ion-meno-gorgias",
        "works": [
          {
            "title": "Ion",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1635",
            "audio": {
              "url": "https://librivox.org/ion-by-plato/",
              "archiveId": "ion_spz_librivox",
              "readers": "Simon-Peter Zak",
              "minutes": 54
            }
          },
          {
            "title": "Meno",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1643",
            "audio": {
              "url": "https://librivox.org/meno-by-plato-2/",
              "archiveId": "meno_cc_librivox",
              "readers": "Chiquito Crasto",
              "minutes": 145
            }
          },
          {
            "title": "Gorgias",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1672",
            "audio": {
              "url": "https://librivox.org/gorgias-by-plato-platon/",
              "archiveId": "gorgias_1211",
              "readers": "Kevin Johnson",
              "minutes": 427
            }
          }
        ],
        "socraticQuestions": [
          "Is virtue teachable, or is it acquired through practice, divine dispensation, or recollection (anamnesis)?",
          "How does Socrates refute Callicles' claim that justice is merely a convention constructed by the weak to restrain the strong?"
        ],
        "translationNotes": "Jowett's Victorian prose is renowned for its elegance and philosophical clarity.",
        "modernRecommendation": {
          "recommendedText": "Donald J. Zeyl (Gorgias, Hackett) / G.M.A. Grube (Meno, Hackett)",
          "recommendedAudio": "Ray Childs or Ralph Cosham (Blackstone Audio)",
          "rationale": "Hackett translations offer strict literal consistency for technical Greek terms (eidos, episteme, techne) without Victorian paraphrase."
        }
      },
      {
        "week": "Weeks 23-24",
        "semester": "Semester II",
        "author": "Plato",
        "title": "The Republic",
        "scope": "Selected Books (Books I, II, IV, VII, X)",
        "desc": "Justice in the soul and the state, the allegory of the cave, and the philosopher-king.",
        "citationRef": "Book I 338c (Thrasymachus), II 359c (Gyges' Ring), VII 514a–520a (Allegory of the Cave)",
        "id": "the-republic",
        "works": [
          {
            "title": "The Republic",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/150",
            "audio": {
              "url": "https://librivox.org/the-republic-version-2-by-plato/",
              "archiveId": "republic_version_2_1310_librivox",
              "readers": "Bob Neufeld",
              "minutes": 747
            }
          }
        ],
        "socraticQuestions": [
          "What is the correspondence between the tripartite soul (reason, spiritedness, appetite) and the three classes of the ideal city?",
          "Why must the philosopher who has escaped the cave into the sunlight be compelled to return into the darkness to govern?"
        ],
        "translationNotes": "Jowett standard edition preserving classic Stephanus pagination references.",
        "modernRecommendation": {
          "recommendedText": "Allan Bloom (Basic Books, 1968) or C.D.C. Reeve (Hackett, 2004)",
          "recommendedAudio": "Ray Childs (Audible Studios) or Charlton Griffin",
          "rationale": "Allan Bloom's literal translation preserves the exact philosophical nuances, wordplays, and structural symmetries of Plato's Greek."
        }
      },
      {
        "week": "Week 25",
        "semester": "Semester II",
        "author": "Plato",
        "title": "Symposium",
        "scope": "Full Dialogue",
        "desc": "Speeches in praise of Eros and Diotima's ladder of divine beauty.",
        "citationRef": "189c–193e (Aristophanes' Halved Humans), 201d–212c (Diotima's Ladder of Beauty)",
        "id": "symposium",
        "works": [
          {
            "title": "Symposium",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1600",
            "audio": {
              "url": "https://librivox.org/the-symposium-by-plato-2/",
              "archiveId": "symposium_1403_librivox",
              "readers": "12 readers",
              "minutes": 153
            }
          }
        ],
        "socraticQuestions": [
          "How does Diotima define Eros not as a god, but as an intermediary spirit (daimon) between mortal lack and divine abundance?",
          "Trace the ascent of the soul on the Ladder of Beauty from physical form to the transcendent Form of the Beautiful itself."
        ],
        "translationNotes": "Jowett captures the witty banquet atmosphere alongside high metaphysical inquiry.",
        "modernRecommendation": {
          "recommendedText": "Alexander Nehamas & Paul Woodruff (Hackett, 1989) or Robin Waterfield (Oxford)",
          "recommendedAudio": "Full Cast Dramatic Audio (Naxos Audio / Audible)",
          "rationale": "Nehamas and Woodruff preserve the comedic banter and dramatic contrast between Socrates, Alcibiades, and Aristophanes."
        }
      },
      {
        "week": "Weeks 26-27",
        "semester": "Semester II",
        "author": "Plato",
        "title": "Trial & Death of Socrates (Apology, Euthyphro, Crito, Phaedo)",
        "scope": "Full Dialogues",
        "desc": "The examined life, civic obedience, piety, and the immortality of the soul.",
        "citationRef": "Euthyphro 10a (Piety Dilemma); Apology 38a (Examined Life); Crito 50a (Laws); Phaedo 64a",
        "id": "trial-death-of-socrates-apology-euthyphr",
        "works": [
          {
            "title": "Euthyphro",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1642",
            "audio": {
              "url": "https://librivox.org/euthyphro-by-plato/",
              "archiveId": "euthyphro_librivox",
              "readers": "2 readers",
              "minutes": 40
            }
          },
          {
            "title": "Apology",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1656",
            "audio": {
              "url": "https://librivox.org/apology-by-plato/",
              "archiveId": "apology_plato_bn_librivox",
              "readers": "Bob Neufeld",
              "minutes": 79
            }
          },
          {
            "title": "Crito",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1657",
            "note": "LibriVox has no English recording. It is short enough to read aloud together."
          },
          {
            "title": "Phaedo",
            "translator": "Benjamin Jowett",
            "textUrl": "https://www.gutenberg.org/ebooks/1658",
            "audio": {
              "url": "https://librivox.org/phaedo-by-plato/",
              "archiveId": "phaedo_1105_librivox",
              "readers": "Bob Neufeld",
              "minutes": 184
            }
          }
        ],
        "socraticQuestions": [
          "Why does Socrates refuse to escape from prison in Crito, even though he was condemned by an unjust verdict?",
          "What are Socrates' core arguments in Phaedo for philosophy being a lifelong preparation for the liberation of the soul?"
        ],
        "translationNotes": "Jowett's definitive rendering of Socrates' final speeches and serene death.",
        "modernRecommendation": {
          "recommendedText": "G.M.A. Grube (rev. John M. Cooper, The Trial and Death of Socrates, Hackett)",
          "recommendedAudio": "Ralph Cosham (Blackstone Audio) or David Rintoul (Naxos)",
          "rationale": "Grube's Hackett edition is the standard seminar translation used across collegiate Great Books programs for Socratic dialectic."
        }
      },
      {
        "week": "Weeks 28-29",
        "semester": "Semester II",
        "author": "Aristotle",
        "title": "Poetics, Nicomachean Ethics, & On the Soul",
        "scope": "Selected Treatises",
        "desc": "The structure of tragedy, virtue as the golden mean, happiness (eudaimonia), and the nature of the soul.",
        "citationRef": "Poetics 1449b (Catharsis); Ethics I.7 1097b (Ergon Argument), II.6 1106b (Mean); De Anima II.1 412a",
        "id": "poetics-nicomachean-ethics-on-the-soul",
        "works": [
          {
            "title": "Poetics",
            "translator": "Ingram Bywater",
            "textUrl": "https://www.gutenberg.org/ebooks/6763",
            "audio": {
              "url": "https://librivox.org/poetics-by-aristotle/",
              "archiveId": "poetics_librivox",
              "readers": "Robert Foster",
              "minutes": 144
            }
          },
          {
            "title": "Nicomachean Ethics",
            "translator": "Thomas Taylor",
            "textUrl": "https://archive.org/details/rhetoricpoetica00taylgoog",
            "otherText": {
              "label": "D. P. Chase",
              "url": "https://www.gutenberg.org/ebooks/8438"
            },
            "audio": {
              "url": "https://librivox.org/the-nicomachean-ethics-by-aristotle/",
              "archiveId": "nicomachean_ethics_ge_librivox",
              "readers": "Geoffrey Edwards",
              "minutes": 600
            }
          },
          {
            "title": "On the Soul",
            "translator": "J. A. Smith",
            "textUrl": "https://classics.mit.edu/Aristotle/soul.html",
            "note": "LibriVox has no recording."
          }
        ],
        "socraticQuestions": [
          "How does Aristotle define happiness (eudaimonia) as an activity of the soul expressing rational virtue over a complete life?",
          "Why does Aristotle claim in Poetics that poetry is more philosophical and serious than history?"
        ],
        "modernRecommendation": {
          "recommendedText": "Joe Sachs (Focus Publishing, Nicomachean Ethics & Poetics) or Terence Irwin (Hackett)",
          "recommendedAudio": "Charlton Griffin (AudioConnoisseur) or David Timson (Naxos)",
          "rationale": "Joe Sachs avoids Latinized jargon, translating Greek active concepts directly (e.g. arete as 'excellence', eudaimonia as 'active flourishing', energeia as 'being-at-work')."
        }
      },
      {
        "week": "Week 31",
        "semester": "Semester II",
        "author": "Plutarch",
        "title": "Lives (Aristides & Alexander the Great)",
        "scope": "Selected Lives",
        "desc": "Comparative studies in civic justice (Aristides the Just) and imperial glory (Alexander).",
        "citationRef": "Life of Aristides §7 (Ostracism); Life of Alexander §6 (Bucephalus), §14 (Diogenes), §31 (Gaugamela)",
        "id": "lives-aristides-alexander-the-great",
        "works": [
          {
            "title": "Aristides",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives02plutuoft",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-of-the-noble-greeks-and-romans-vol-2-by-lucius-mestrius-plutarchus/",
              "archiveId": "parallel_lives_02_1002_librivox",
              "readers": "6 readers",
              "minutes": 535
            }
          },
          {
            "title": "Alexander",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives07plut",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-vol-7-by-lucius-mestrius-plutarchus/",
              "archiveId": "parallel_lives_7_2007_librivox",
              "readers": "4 readers",
              "minutes": 538
            }
          }
        ],
        "socraticQuestions": [
          "Compare Aristides' selfless commitment to civic justice with Alexander's quest for world empire.",
          "Does Plutarch view Alexander's ambition as divine greatness or as a cautionary tale of unchecked power?"
        ],
        "modernRecommendation": {
          "recommendedText": "Ian Scott-Kilvert (The Age of Alexander, Penguin Classics) or Robin Waterfield (Oxford)",
          "recommendedAudio": "Michael Page (Brilliance Audio) or Nicholas Boulton",
          "rationale": "Scott-Kilvert provides modern military and geographic notes for Alexander's Persian campaigns through the Indus Valley."
        }
      },
      {
        "week": "Weeks 32-33",
        "semester": "Semester II",
        "author": "Hippocrates & Euclid",
        "title": "The Oath, Ancient Medicine, & Elements",
        "scope": "Selected Treatises",
        "desc": "Foundations of classical medical ethics and axiomatic geometric reasoning.",
        "citationRef": "Hippocratic Oath; Euclid Elements Book I: Defs 1–23, Postulates 1–5, Prop. 47 (Pythagorean)",
        "id": "the-oath-ancient-medicine-elements",
        "works": [
          {
            "title": "The Oath",
            "translator": "Francis Adams",
            "textUrl": "https://classics.mit.edu/Hippocrates/hippooath.html",
            "note": "LibriVox has no stand-alone recording. The Oath takes about two minutes to read aloud."
          },
          {
            "title": "On Ancient Medicine",
            "translator": "Francis Adams",
            "textUrl": "https://classics.mit.edu/Hippocrates/ancimed.html",
            "note": "LibriVox has no recording."
          },
          {
            "title": "Elements, Books 1 to 6",
            "translator": "John Casey",
            "textUrl": "https://www.gutenberg.org/ebooks/21076",
            "note": "No recording, and none needed: work the propositions with a straightedge and compass."
          }
        ],
        "socraticQuestions": [
          "How does Euclid build a system of geometric truth from a handful of self-evident definitions and postulates?",
          "What core ethical duties regarding patient sanctity and confidentiality are codified in the Hippocratic Oath?"
        ],
        "modernRecommendation": {
          "recommendedText": "Dana Densmore (Euclid's Elements, Green Lion Press) / G.E.R. Lloyd (Hippocratic Writings, Penguin)",
          "rationale": "Green Lion Press provides student-friendly geometric diagrams and line-by-line mathematical proofs for classical quadrivium seminars."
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
        "scope": "Full Epic (Core Books: I, II, IV, VI, XII)",
        "desc": "Aeneas's flight from burning Troy, the tragedy of Dido, and the epic founding of the Roman destiny.",
        "citationRef": "Book I.1–33 (Arma virumque cano), II (Fall of Troy), IV (Dido), VI (Underworld & Anchises), XII (Turnus)",
        "id": "the-aeneid",
        "works": [
          {
            "title": "The Aeneid",
            "translator": "John Dryden",
            "textUrl": "https://www.gutenberg.org/ebooks/228",
            "audio": {
              "url": "https://librivox.org/the-aeneid-of-virgil-version-2-by-virgil/",
              "archiveId": "aeneid_of_virgil_1708_librivox",
              "readers": "George Allen",
              "minutes": 786
            }
          }
        ],
        "socraticQuestions": [
          "How does Roman pietas (duty to gods, fatherland, and family) compel Aeneas to sacrifice his personal desires?",
          "Compare Virgil's underworld prophecy in Book VI with Homer's Nekyia in Odyssey XI."
        ],
        "translationNotes": "Dryden's 1697 Augustan heroic couplets provide elevated poetic majesty, though with 17th-century poetic cadence.",
        "modernRecommendation": {
          "recommendedText": "Robert Fagles (Penguin Classics, 2006) or Sarah Ruden (Yale Univ. Press, 2008)",
          "recommendedAudio": "Simon Callow (Penguin Audio, Unabridged - 13 hrs)",
          "rationale": "Dryden's rhymed couplets alter Virgil's metric rhythm. Fagles and Ruden provide direct, line-for-line fidelity to Virgil's Latin dactylic hexameter."
        }
      },
      {
        "week": "Weeks 3-4",
        "semester": "Semester I",
        "author": "Livy",
        "title": "History of Rome (Ab Urbe Condita)",
        "scope": "Selected Books (Book 1 & Early Republic)",
        "desc": "The mythic beginnings, kings, and early republican struggles for Roman liberty.",
        "citationRef": "Preface (Moral purpose of history), Book I.4–7 (Romulus & Remus), I.57–60 (Lucretia & Expulsion of Kings)",
        "id": "history-of-rome-ab-urbe-condita",
        "works": [
          {
            "title": "The History of Rome, volume 1",
            "translator": "Canon Roberts",
            "textUrl": "https://en.wikisource.org/wiki/From_the_Founding_of_the_City",
            "otherText": {
              "label": "D. Spillan, Books 1 to 8",
              "url": "https://www.gutenberg.org/ebooks/19725"
            },
            "audio": {
              "url": "https://librivox.org/the-history-of-rome-volume-1-by-titus-livius/",
              "archiveId": "history_of_rome_volume_1_2205_librivox",
              "readers": "18 readers",
              "minutes": 1079
            }
          }
        ],
        "socraticQuestions": [
          "Why does Livy state in his Preface that the primary purpose of studying history is to find moral models to imitate and vices to avoid?",
          "How does the myth of Lucretia symbolize the founding moral ethos of the Roman Republic?"
        ],
        "modernRecommendation": {
          "recommendedText": "Aubrey de Sélincourt (The Early History of Rome, Penguin Classics) or J.C. Yardley (Oxford)",
          "rationale": "De Sélincourt modernizes Livy's complex Latin rhetorical periods into fluid narrative English suited for high school readers."
        }
      },
      {
        "week": "Week 5",
        "semester": "Semester I",
        "author": "Plutarch",
        "title": "Roman Lives (Romulus, Numa Pompilius, Coriolanus, Caesar)",
        "scope": "Selected Lives",
        "desc": "Portraits of Rome's mythic founder, lawgiver king, tragic patrician, and dictator.",
        "citationRef": "Life of Numa §3–10 (Religious institutions), Life of Caesar §60–69 (Ides of March)",
        "id": "roman-lives-romulus-numa-pompilius-corio",
        "works": [
          {
            "title": "Romulus and Numa",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives01plut2",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/plutarchs_parallel_lives_vol_1/",
              "archiveId": "parallel_lives01_0810_librivox1",
              "readers": "6 readers",
              "minutes": 523
            }
          },
          {
            "title": "Coriolanus",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives04plutuoft",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-of-the-noble-greeks-and-romans-vol-4-by-lucius-mestrius-plutarchus/",
              "archiveId": "parallellivesvol4_1602_librivox",
              "readers": "John Burlinson",
              "minutes": 512
            }
          },
          {
            "title": "Caesar",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives07plut",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-vol-7-by-lucius-mestrius-plutarchus/",
              "archiveId": "parallel_lives_7_2007_librivox",
              "readers": "4 readers",
              "minutes": 538
            }
          }
        ],
        "socraticQuestions": [
          "How does Numa Pompilius use religious reverence rather than military force to civilize early Rome?",
          "Did Julius Caesar destroy the Roman Republic, or was his rise an inevitable symptom of its internal corruption?"
        ],
        "modernRecommendation": {
          "recommendedText": "Rex Warner (Fall of the Roman Republic, Penguin Classics) or Robin Waterfield (Oxford)",
          "recommendedAudio": "Charlton Griffin (AudioConnoisseur) or Nicholas Boulton",
          "rationale": "Modern editions group the Roman lives thematically and include updated archaeological and numismatic commentary."
        }
      },
      {
        "week": "Week 6",
        "semester": "Semester I",
        "author": "Julius Caesar",
        "title": "The Conquest of Gaul (Commentaries)",
        "scope": "Full Work",
        "desc": "Caesar's firsthand military accounts of the Gallic campaigns, crossing the Rhine, and siege warfare.",
        "citationRef": "Book I.1 (Gallia est omnis divisa in partes tres), IV.20–38 (First expedition to Britain), VII (Siege of Alesia)",
        "id": "the-conquest-of-gaul-commentaries",
        "works": [
          {
            "title": "The Gallic War",
            "translator": "T. Rice Holmes",
            "textUrl": "https://archive.org/details/commentariesonga00caesuoft",
            "otherText": {
              "label": "McDevitte and Bohn",
              "url": "https://www.gutenberg.org/ebooks/10657"
            },
            "audio": {
              "url": "https://librivox.org/commentaries-on-the-gallic-war-by-caesar-gaius-julius/",
              "archiveId": "commentaries_gallic_war_1105_librivox",
              "readers": "7 readers",
              "minutes": 436
            }
          }
        ],
        "socraticQuestions": [
          "Why does Caesar write his memoirs in the objective third person, and how does this serve his political rhetoric?",
          "What leadership qualities and strategic principles distinguish Caesar's victory at Alesia?"
        ],
        "modernRecommendation": {
          "recommendedText": "S.A. Handford (rev. Jane F. Gardner, Penguin Classics) or The Landmark Julius Caesar (ed. Kurt A. Raaflaub)",
          "recommendedAudio": "Charlton Griffin (AudioConnoisseur, Unabridged)",
          "rationale": "The Landmark Caesar features detailed tactical maps, siege diagrams of Alesia, and appendices on Roman legionary armor and engineering."
        }
      },
      {
        "week": "Week 7",
        "semester": "Semester I",
        "author": "Plutarch",
        "title": "Late Republic Lives (Cato the Younger, Antony, Brutus, Cicero)",
        "scope": "Selected Lives",
        "desc": "The moral collapse, philosophical resistance, and final civil wars of the Roman Republic.",
        "citationRef": "Life of Cato the Younger §65–70 (Death at Utica), Life of Cicero §46–49",
        "id": "late-republic-lives-cato-the-younger-ant",
        "works": [
          {
            "title": "Cicero",
            "translator": "Bernadotte Perrin",
            "textUrl": "https://archive.org/details/plutarchslives07plut",
            "otherText": {
              "label": "Dryden and Clough",
              "url": "https://www.gutenberg.org/ebooks/674"
            },
            "audio": {
              "url": "https://librivox.org/parallel-lives-vol-7-by-lucius-mestrius-plutarchus/",
              "archiveId": "parallel_lives_7_2007_librivox",
              "readers": "4 readers",
              "minutes": 538
            }
          },
          {
            "title": "Cato the Younger, Antony and Brutus",
            "translator": "Dryden and Clough",
            "textUrl": "https://www.gutenberg.org/ebooks/674",
            "note": "LibriVox has not recorded these three Lives yet."
          }
        ],
        "socraticQuestions": [
          "Why did Cato the Younger become the supreme martyr of Republican liberty in the eyes of Roman Stoics?",
          "How does Plutarch evaluate Brutus's decision to assassinate Caesar in defense of republican liberty?"
        ],
        "modernRecommendation": {
          "recommendedText": "Robin Waterfield (Plutarch: Roman Lives, Oxford World's Classics)",
          "recommendedAudio": "Charlton Griffin (AudioConnoisseur)",
          "rationale": "Waterfield captures the rhetorical polish of late Republican oratory and Cato's severe Stoic intransigence."
        }
      },
      {
        "week": "Week 8",
        "semester": "Semester I",
        "author": "Cicero",
        "title": "On Duties (De Officiis) & On Friendship (Laelius)",
        "scope": "Selected Treatises",
        "desc": "Stoic ethics applied to public duty, natural law, statesmanship, and noble friendship.",
        "citationRef": "De Officiis I.11–17 (Four Cardinal Virtues), III.19–28 (Honestum vs Utile); Laelius §18–27",
        "id": "on-duties-de-officiis-on-friendship-lael",
        "works": [
          {
            "title": "On Duties",
            "translator": "Walter Miller",
            "textUrl": "https://www.gutenberg.org/ebooks/47001",
            "audio": {
              "url": "https://librivox.org/on-duties-by-marcus-tullius-cicero/",
              "archiveId": "onduties_1503_librivox",
              "readers": "Geoffrey Edwards",
              "minutes": 381
            }
          },
          {
            "title": "On Friendship",
            "translator": "E. S. Shuckburgh",
            "textUrl": "https://www.gutenberg.org/ebooks/2808",
            "audio": {
              "url": "https://librivox.org/treatises-on-friendship-and-old-age-by-marcus-tullius-cicero/",
              "archiveId": "treatises_on_friendship_and_old_age_1810_librivox",
              "readers": "David Wales",
              "minutes": 192
            }
          }
        ],
        "socraticQuestions": [
          "How does Cicero resolve apparent conflicts between moral rectitude (honestum) and practical self-interest (utile)?",
          "Why does Cicero argue that true friendship can only exist among virtuous people?"
        ],
        "translationNotes": "Walter Miller's Loeb Classical Library edition remains the scholarly benchmark for Cicero's ethical prose.",
        "modernRecommendation": {
          "recommendedText": "E.M. Atkins & M.T. Griffin (Cicero: On Duties, Cambridge Texts in the History of Political Thought)",
          "rationale": "Cambridge edition provides detailed contextual notes on Roman legal procedure, natural law philosophy, and Hellenistic Stoic ethics."
        }
      },
      {
        "week": "Week 9",
        "semester": "Semester I",
        "author": "Tacitus",
        "title": "The Annals of Imperial Rome",
        "scope": "Selected Books (Books 1, 14, 15)",
        "desc": "A scathing historical examination of the Julio-Claudian emperors and imperial despotism.",
        "citationRef": "Book I.1–10 (Decline of liberty under Augustus), XIV.1–13 (Nero murders Agrippina), XV.38–44 (Great Fire of Rome)",
        "id": "the-annals-of-imperial-rome",
        "works": [
          {
            "title": "Annals, volume 1",
            "translator": "A. J. Church and W. J. Brodribb",
            "textUrl": "https://classics.mit.edu/Tacitus/annals.html",
            "audio": {
              "url": "https://librivox.org/annals-vol-1-by-tacitus/",
              "archiveId": "annals1_tacitus_0908_libtivox1",
              "readers": "4 readers",
              "minutes": 384
            }
          },
          {
            "title": "Annals, volume 3 (for the later books)",
            "translator": "A. J. Church and W. J. Brodribb",
            "textUrl": "https://classics.mit.edu/Tacitus/annals.html",
            "audio": {
              "url": "https://librivox.org/tacitus-annals-vol-3-church-and-brodribb/",
              "archiveId": "tacitus_annals_cb_vol3_0809_librivox1",
              "readers": "7 readers",
              "minutes": 472
            }
          }
        ],
        "socraticQuestions": [
          "How does Tacitus trace the psychological degeneration of absolute power under Tiberius and Nero?",
          "Can a virtuous citizen maintain moral integrity under an imperial tyranny according to Tacitus?"
        ],
        "translationNotes": "Church and Brodribb's translation matches Tacitus's cynical psychological realism and biting aphoristic style.",
        "modernRecommendation": {
          "recommendedText": "Michael Grant (The Annals of Imperial Rome, Penguin Classics) or A.J. Woodman (Hackett)",
          "recommendedAudio": "David Timson (Naxos Audio, Unabridged - 16 hrs)",
          "rationale": "Michael Grant's translation is crisp and fast-paced, accompanied by helpful genealogical charts of the Julio-Claudian dynasty."
        }
      },
      {
        "week": "Week 10",
        "semester": "Semester I",
        "author": "Lucretius",
        "title": "On the Nature of Things (De Rerum Natura)",
        "scope": "Selected Books (Books I, II, III)",
        "desc": "Epicurean atomism, materialist physics, and the liberation of the mind from superstitious fear.",
        "citationRef": "Book I.1–43 (Hymn to Venus), I.62–101 (Sacrifice of Iphigenia), III.830–869 (Death is nothing to us)",
        "id": "on-the-nature-of-things-de-rerum-natura",
        "works": [
          {
            "title": "On the Nature of Things",
            "translator": "William Ellery Leonard",
            "textUrl": "https://www.gutenberg.org/ebooks/785",
            "audio": {
              "url": "https://librivox.org/on-the-nature-of-things-by-lucretius-2/",
              "archiveId": "natureofthings_dv_librivox",
              "readers": "Daniel Vimont",
              "minutes": 632
            }
          }
        ],
        "socraticQuestions": [
          "How does Lucretius use physical atomism to argue against the fear of death and the fear of divine punishment?",
          "What is the Epicurean concept of ataraxia (tranquility), and how does it contrast with Stoic civic duty?"
        ],
        "translationNotes": "Leonard's blank verse captures the philosophical fervor and poetic beauty of Lucretius's Latin verse.",
        "modernRecommendation": {
          "recommendedText": "Martin Ferguson Smith (Hackett, 2001) or A.E. Stallings (Penguin Classics, 2007)",
          "recommendedAudio": "Simon Vance (Tantor Audio) or Charlton Griffin",
          "rationale": "A.E. Stallings translates Lucretius into modern rhyming fourteeners that recreate the poetic sweetness with which Lucretius 'coats the rim of the cup' of bitter medicine."
        }
      },
      {
        "week": "Week 11",
        "semester": "Semester I",
        "author": "Epictetus & Marcus Aurelius",
        "title": "Discourses & Meditations",
        "scope": "Selected Treatises (Enchiridion & Meditations Books II, IV, VIII)",
        "desc": "Roman Stoic discipline, inner mastery, spiritual exercises, and tranquility amidst chaos.",
        "citationRef": "Enchiridion §1 (Things in our control vs not in our control); Meditations II.1, IV.3 (Inner Citadel)",
        "id": "discourses-meditations",
        "works": [
          {
            "title": "Discourses (selected) and Enchiridion",
            "translator": "George Long",
            "textUrl": "https://www.gutenberg.org/ebooks/10661",
            "audio": {
              "url": "https://librivox.org/a-selection-from-the-discourses-of-epictetus-with-the-encheiridion-by-epictetus/",
              "archiveId": "selection_discourses_with_encheiridion_2203_librivox",
              "readers": "11 readers",
              "minutes": 448
            }
          },
          {
            "title": "Meditations",
            "translator": "George Long",
            "textUrl": "https://www.gutenberg.org/ebooks/15877",
            "audio": {
              "url": "https://librivox.org/the-meditations-of-marcus-aurelius/",
              "archiveId": "meditations_0708_librivox",
              "readers": "8 readers",
              "minutes": 419
            }
          }
        ],
        "socraticQuestions": [
          "What is the fundamental Stoic dichotomy between things up to us (prohairesis) and things not up to us?",
          "How does Marcus Aurelius construct an 'Inner Citadel' to preserve serenity while governing an empire in crisis?"
        ],
        "translationNotes": "George Long's classic translation captures the moral austerity and spiritual earnestness of late Stoicism.",
        "modernRecommendation": {
          "recommendedText": "Gregory Hays (Marcus Aurelius: Meditations, Modern Library, 2002) / Robin Hard (Epictetus, Oxford)",
          "recommendedAudio": "Richard Armitage (Audible Studios) or Duncan Steen (Naxos)",
          "rationale": "Gregory Hays's direct, punchy, aphoristic translation is universally acclaimed for capturing Marcus Aurelius's private spiritual journal entries."
        }
      },
      {
        "week": "Weeks 12-14",
        "semester": "Semester I",
        "author": "Ptolemy, Galen, & Plotinus",
        "title": "Almagest, Natural Faculties, & The Enneads",
        "scope": "Selected Excerpts",
        "desc": "Classical geocentric astronomy, Hellenistic teleological physiology, and Neoplatonic emanation.",
        "citationRef": "Enneads I.6 (On Beauty), V.1 (The Three Primary Hypostases: The One, Intellect, Soul)",
        "id": "almagest-natural-faculties-the-enneads",
        "works": [
          {
            "title": "Almagest",
            "note": "We have not found a free English text. Use a library copy."
          },
          {
            "title": "On the Natural Faculties",
            "translator": "Arthur John Brock",
            "textUrl": "https://www.gutenberg.org/ebooks/43383",
            "note": "LibriVox has no recording."
          },
          {
            "title": "The Enneads",
            "translator": "Kenneth Sylvan Guthrie",
            "textUrl": "https://www.gutenberg.org/ebooks/42930",
            "audio": {
              "url": "https://librivox.org/enneads-by-plotinus/",
              "archiveId": "enneads_-plotinus_1806_librivox",
              "readers": "Geoffrey Edwards",
              "minutes": 3252
            },
            "note": "The recording covers all four volumes (54 hours). The text link opens volume 1. Pick the treatises you need."
          }
        ],
        "socraticQuestions": [
          "How does Plotinus describe the universe as an eternal emanation from the One down through Divine Mind and World Soul?",
          "How does the human soul achieve mystical return (epistrophe) to the source of Divine Beauty?"
        ],
        "modernRecommendation": {
          "recommendedText": "Stephen MacKenna (rev. John Dillon, Penguin Classics) or Lloyd P. Gerson (The Enneads, Cambridge)",
          "rationale": "Stephen MacKenna's translation is renowned for its elevated metaphysical prose and theological resonance."
        }
      },
      {
        "week": "Weeks 17-18",
        "semester": "Semester II",
        "author": "Sacred Scripture",
        "title": "The New Testament & The Apocalypse of St. John",
        "scope": "Gospels, Epistles, & Revelation",
        "desc": "The life, death, and resurrection of Christ, early Christian epistles, and the apocalyptic vision.",
        "citationRef": "Matthew 5–7 (Sermon on the Mount); John 1:1–18 (Prologue); Romans 8; 1 Corinthians 13; Revelation 21–22",
        "id": "the-new-testament-the-apocalypse-of-st-j",
        "works": [
          {
            "title": "The New Testament",
            "translator": "Douay-Rheims",
            "textUrl": "https://www.gutenberg.org/ebooks/1582",
            "audio": {
              "url": "https://librivox.org/the-bible-douay-rheims-new-testament-by-douay-rheims-version/",
              "archiveId": "rheims_new_testament_1302_librivox",
              "readers": "James E. Carson",
              "minutes": 1522
            }
          }
        ],
        "socraticQuestions": [
          "How does the Sermon on the Mount invert classical aristocratic notions of honor and virtue through the Beatitudes?",
          "How does the Prologue of John synthesize the Hebrew concept of the Creative Word with the Greek philosophical Logos?"
        ],
        "translationNotes": "Douay-Rheims is the historic English translation from St. Jerome's Latin Vulgate, standard in classical Catholic curricula.",
        "modernRecommendation": {
          "recommendedText": "Revised Standard Version - Catholic Edition (RSV-CE) or New American Bible (NABRE)",
          "recommendedAudio": "The Word of Promise Audio Bible (Full Cast) or Truth and Life Dramatized Audio Bible",
          "rationale": "The RSV-CE preserves formal equivalence and literary dignity while incorporating modern manuscript scholarship (Dead Sea Scrolls and critical Greek texts)."
        }
      },
      {
        "week": "Weeks 19-20",
        "semester": "Semester II",
        "author": "St. Augustine",
        "title": "The Confessions",
        "scope": "Full Work (Books I-XIII; Core: Books I, II, VIII, IX, XI)",
        "desc": "Spiritual autobiography of grace, memory, psychological interiority, and divine conversion.",
        "citationRef": "Book I.1 (Restless heart), II.4 (Pear tree theft), VIII.12 (Tolle lege garden conversion), XI.14 (Nature of Time)",
        "id": "the-confessions",
        "works": [
          {
            "title": "The Confessions",
            "translator": "E. B. Pusey",
            "textUrl": "https://www.gutenberg.org/ebooks/3296",
            "audio": {
              "url": "https://librivox.org/the-confessions-by-saint-augustine-of-hippo/",
              "archiveId": "confessions_1510_librivox",
              "readers": "MaryAnn",
              "minutes": 705
            }
          }
        ],
        "socraticQuestions": [
          "Why does Augustine analyze the theft of the pears in Book II as an instance of pure, gratuitous attraction to evil?",
          "How does Augustine's psychological journey culminate in the garden at Milan (Tolle, lege) through the intervention of grace?"
        ],
        "translationNotes": "E.B. Pusey's classic Oxford Movement translation conveys Augustine's passionate, prayerful Latin prose.",
        "modernRecommendation": {
          "recommendedText": "Henry Chadwick (Oxford World's Classics, 1991) or Sarah Ruden (Modern Library, 2017)",
          "recommendedAudio": "Simon Vance (Tantor Audio, Unabridged) or Ralph Cosham",
          "rationale": "Henry Chadwick captures Augustine's intimate, prayerful Latin voice without Pusey's King James-era archaisms (thee/thou), making Augustine's psychological introspection immediately accessible."
        }
      },
      {
        "week": "Week 21",
        "semester": "Semester II",
        "author": "Boethius",
        "title": "The Consolation of Philosophy",
        "scope": "Full Work",
        "desc": "Lady Philosophy consoles the imprisoned senator on fortune, providence, evil, and supreme good.",
        "citationRef": "Book I (Lady Philosophy arrives), II (Wheel of Fortune), III.pr.9–12 (Supreme Good), V.pr.6 (God's Eternal Present)",
        "id": "the-consolation-of-philosophy",
        "works": [
          {
            "title": "The Consolation of Philosophy",
            "translator": "H. R. James",
            "textUrl": "https://www.gutenberg.org/ebooks/14328",
            "audio": {
              "url": "https://librivox.org/the-consolation-of-philosophy-by-boethius/",
              "archiveId": "the_consolation_of_philosophy_librivox",
              "readers": "17 readers",
              "minutes": 313
            }
          }
        ],
        "socraticQuestions": [
          "How does Lady Philosophy demonstrate that temporal fortune cannot provide authentic happiness?",
          "How does Boethius reconcile divine foreknowledge with human free will through God's eternal 'now' in Book V?"
        ],
        "modernRecommendation": {
          "recommendedText": "David R. Slavitt (Harvard Univ. Press) or V.E. Watts (Penguin Classics)",
          "rationale": "Watts's Penguin edition provides lucid philosophical footnotes explaining Boethius's transmission of Platonic and Aristotelian metaphysics into medieval Christendom."
        }
      },
      {
        "week": "Weeks 22-23",
        "semester": "Semester II",
        "author": "St. Augustine",
        "title": "The City of God (De Civitate Dei)",
        "scope": "Selected Books (Books I, XIV, XIX, XXII)",
        "desc": "The two loves building two cities: the earthly empire and the heavenly communion of saints.",
        "citationRef": "Book XIV.28 (Two Loves made two cities), XIX.11–17 (Peace as the tranquility of order - tranquilitas ordinis)",
        "id": "the-city-of-god-de-civitate-dei",
        "works": [
          {
            "title": "The City of God",
            "translator": "Marcus Dods",
            "textUrl": "https://www.gutenberg.org/ebooks/45304",
            "otherText": {
              "label": "Volume 2, Books 14 to 22",
              "url": "https://www.gutenberg.org/ebooks/45305"
            },
            "audio": {
              "url": "https://librivox.org/the-city-of-god-by-st-augustine-of-hippo/",
              "archiveId": "city_of_god_ds_librivox",
              "readers": "Darren L. Slider",
              "minutes": 2427
            },
            "note": "The text link opens volume 1 (Books 1 to 13)."
          }
        ],
        "socraticQuestions": [
          "How do the 'love of self to the contempt of God' and the 'love of God to the contempt of self' define the two cities?",
          "How does Augustine define peace as the 'tranquility of order' (tranquillitas ordinis) in civic and domestic life?"
        ],
        "translationNotes": "Marcus Dods' translation is the authoritative 19th-century rendering of Augustine's magnum opus.",
        "modernRecommendation": {
          "recommendedText": "Henry Bettenson (Penguin Classics, ed. G.R. Evans) or R.W. Dyson (Cambridge)",
          "recommendedAudio": "Bernard Mayes (Blackstone Audio, Unabridged selections)",
          "rationale": "Henry Bettenson's Penguin translation provides elegant modern phrasing and an invaluable introduction tracing the sack of Rome in 410 AD."
        }
      },
      {
        "week": "Week 24",
        "semester": "Semester II",
        "author": "The Qur'an",
        "title": "The Qur'an (Selected Surahs)",
        "scope": "Selected Surahs (Al-Fatiha, Al-Baqarah, Maryam, Al-Ikhlas)",
        "desc": "Foundational Islamic sacred text arranged in historical/thematic order.",
        "citationRef": "Surah 1 (The Opening), 19 (Mary), 24:35 (Ayat an-Nur / Light Verse), 112 (Unity of God)",
        "id": "the-quran-selected-surahs",
        "works": [
          {
            "title": "The Qur'an",
            "translator": "Marmaduke Pickthall",
            "textUrl": "https://www.gutenberg.org/ebooks/16955",
            "otherText": {
              "label": "J. M. Rodwell",
              "url": "https://www.gutenberg.org/ebooks/2800"
            },
            "audio": {
              "url": "https://archive.org/details/meaning_glorious_koran_0810_librivox",
              "archiveId": "meaning_glorious_koran_0810_librivox",
              "readers": "Volunteer readers",
              "minutes": 988
            },
            "note": "The text sets three translations side by side. Follow the lines marked P."
          }
        ],
        "socraticQuestions": [
          "How does the Qur'an present biblical figures such as Abraham, Moses, and Jesus (Isa) in its monotheistic narrative?",
          "What theological concepts of divine unity (Tawhid) and judgment are emphasized in early Meccan Surahs?"
        ],
        "modernRecommendation": {
          "recommendedText": "M.A.S. Abdel Haleem (Oxford World's Classics, 2004)",
          "recommendedAudio": "Nabil Yasien (Oxford Audio) or Ramadan El-Sabagh",
          "rationale": "Abdel Haleem translates in modern standard English paragraph structure with concise introductory context explaining the historical setting of each Surah."
        }
      },
      {
        "week": "Week 25",
        "semester": "Semester II",
        "author": "St. Bede the Venerable",
        "title": "Ecclesiastical History of the English People",
        "scope": "Selected Books (Books 1, 2, 4)",
        "desc": "The conversion of the Anglo-Saxons and the growth of the English Church.",
        "citationRef": "Book I.25–26 (Augustine of Canterbury arrives in Kent), II.13 (Sparrow in the banquet hall), IV.24 (Caedmon's Hymn)",
        "id": "ecclesiastical-history-of-the-english-pe",
        "works": [
          {
            "title": "Ecclesiastical History of England",
            "translator": "A. M. Sellar",
            "textUrl": "https://www.gutenberg.org/ebooks/38326",
            "audio": {
              "url": "https://librivox.org/ecclesiastical-history-of-england-by-the-venerable-bede/",
              "archiveId": "history_england_1209_librivox",
              "readers": "15 readers",
              "minutes": 786
            }
          }
        ],
        "socraticQuestions": [
          "What does the famous counselor's parable of the sparrow flying through the warm hall symbolize about mortal human life?",
          "How does Bede synthesize political history with the providential narrative of spiritual conversion?"
        ],
        "translationNotes": "A.M. Sellar's revision of Giles provides clear, faithful English narrative prose.",
        "modernRecommendation": {
          "recommendedText": "Leo Sherley-Price (rev. R.E. Latham, Penguin Classics)",
          "rationale": "Sherley-Price's Penguin edition includes useful appendices detailing early Anglo-Saxon dioceses and royal genealogies."
        }
      },
      {
        "week": "Week 26",
        "semester": "Semester II",
        "author": "Anonymous & Alfred Lord Tennyson",
        "title": "Sir Gawain and the Green Knight & Sir Galahad",
        "scope": "Full Poems",
        "desc": "Chivalric virtue, holy purity, loyalty, and Christian transformation of Arthurian romance.",
        "citationRef": "Gawain Fitts I (The Beheading Challenge), II (The Pentangle shield), III (The Temptations), IV (The Green Chapel)",
        "id": "sir-gawain-and-the-green-knight-sir-gala",
        "works": [
          {
            "title": "Sir Gawain and the Green Knight",
            "translator": "Jessie L. Weston",
            "textUrl": "https://www.gutenberg.org/ebooks/66084",
            "audio": {
              "url": "https://librivox.org/sir-gawain-and-the-green-knight-by-jessie-laidlay-weston/",
              "archiveId": "sirgawain_2112_librivox",
              "readers": "Thomas A. Copeland",
              "minutes": 120
            }
          },
          {
            "title": "Sir Galahad",
            "textUrl": "https://www.gutenberg.org/ebooks/8601",
            "note": "A short poem inside this Tennyson collection. Good for reading aloud."
          }
        ],
        "socraticQuestions": [
          "What does the Pentangle on Gawain's shield signify regarding the integration of knightly chivalry and Christian virtue?",
          "Why does Gawain accept the Green Girdle, and how does his confession at the Green Chapel redefine his understanding of honor?"
        ],
        "translationNotes": "Jessie L. Weston's classic verse translation captures the Middle English alliterative rhythm.",
        "modernRecommendation": {
          "recommendedText": "J.R.R. Tolkien (Del Rey / HarperCollins) or Simon Armitage (W.W. Norton, 2007)",
          "recommendedAudio": "Simon Armitage (Faber Audio) or Bill Homewood (Naxos)",
          "rationale": "J.R.R. Tolkien and Simon Armitage masterfully reproduce the distinct 4-stress alliterative line and bob-and-wheel stanzas of the Pearl Poet."
        }
      },
      {
        "week": "Week 28",
        "semester": "Semester II",
        "author": "Thomas à Kempis",
        "title": "The Imitation of Christ",
        "scope": "Full Work (Books I-IV)",
        "desc": "Devotio Moderna classic on spiritual humility, contemplation, and interior peace.",
        "citationRef": "Book I.1 (Imitation of Christ and contempt of worldly vanities), II.12 (The Royal Road of the Holy Cross), III.5 (Divine Love)",
        "id": "the-imitation-of-christ",
        "works": [
          {
            "title": "The Imitation of Christ",
            "translator": "William Benham",
            "textUrl": "https://www.gutenberg.org/ebooks/1653",
            "audio": {
              "url": "https://librivox.org/the-imitation-of-christ-by-thomas-a-kempis/",
              "archiveId": "imitation_of_christ_librivox",
              "readers": "David Barnes",
              "minutes": 522
            }
          }
        ],
        "socraticQuestions": [
          "Why does Thomas à Kempis argue that intellectual erudition without humility is spiritually worthless?",
          "What is the 'Royal Road of the Cross' (Via Regia Sanctae Crucis) in the pursuit of Christian discipleship?"
        ],
        "translationNotes": "William Benham's translation renders Kempis's rhythmic Latin devotion into simple, powerful devotional English.",
        "modernRecommendation": {
          "recommendedText": "Aloysius Croft & Harold Bolton (Tan Books) or Ronald Knox & Michael Oakley (Ignatius Press)",
          "recommendedAudio": "Simon Vance (Blackstone)",
          "rationale": "The Knox/Oakley translation captures the lyrical, rhythmic cadence of Kempis's Latin rhymed prose (musica ecclesiastica)."
        }
      },
      {
        "week": "Weeks 30-32",
        "semester": "Semester II",
        "author": "Dante Alighieri",
        "title": "The Divine Comedy (Inferno, Purgatorio, Paradiso)",
        "scope": "Curated Canticas (Core: Inferno I–V, XXVI, XXXIII–XXXIV; Purg. I, XXVII–XXX; Para. I, XXXI–XXXIII)",
        "desc": "The soul's journey guided by Virgil and Beatrice through sin, purgation, and the Beatific Vision.",
        "citationRef": "Inferno I.1–3 (Dark Wood), V.127–142 (Paolo & Francesca), XXVI (Ulysses); Paradiso XXXIII.143–145 (The Love that moves the sun)",
        "id": "the-divine-comedy-inferno-purgatorio-par",
        "works": [
          {
            "title": "The Divine Comedy",
            "translator": "Henry Wadsworth Longfellow",
            "textUrl": "https://www.gutenberg.org/ebooks/1004",
            "otherText": {
              "label": "Henry Francis Cary, illustrated by Doré",
              "url": "https://www.gutenberg.org/ebooks/8800"
            },
            "audio": {
              "url": "https://librivox.org/the-divine-comedy-by-dante-alighieri/",
              "archiveId": "divine_comedy_librivox",
              "readers": "16 readers",
              "minutes": 743
            }
          }
        ],
        "socraticQuestions": [
          "How does the punishment in each circle of Inferno embody the principle of contrapasso (retribution matching the nature of the sin)?",
          "How does Dante's vision of the Beatific Vision in Paradiso XXXIII synthesize theological intellect and divine love?"
        ],
        "modernRecommendation": {
          "recommendedText": "Robert & Jean Hollander (Anchor Books, 2000–2007) or Robin Kirkpatrick (Penguin Classics, 3 Vols)",
          "recommendedAudio": "Edoardo Ballerini (Recorded Books) or Ralph Cosham",
          "rationale": "Hollander provides an unmatched line-by-line literal translation paired with the most comprehensive theological and historical commentary available in modern English."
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
        "scope": "Selected Tales (General Prologue, Knight's Tale, Miller's Tale, Wife of Bath's Tale, Pardoner's Tale)",
        "desc": "Pilgrims journeying to Canterbury share tales of courtly romance, ribald comedy, and moral corruption.",
        "citationRef": "General Prologue ll. 1–42 (Whan that Aprille), Wife of Bath Prologue ll. 1–25, Pardoner's Tale ll. 463–968 (Radix malorum)",
        "id": "the-canterbury-tales",
        "works": [
          {
            "title": "The Canterbury Tales",
            "translator": "edited by D. Laing Purves",
            "textUrl": "https://www.gutenberg.org/ebooks/2383",
            "otherText": {
              "label": "Middle English, edited by Skeat",
              "url": "https://www.gutenberg.org/ebooks/22120"
            },
            "audio": {
              "url": "https://librivox.org/the-canterbury-tales-by-geoffrey-chaucer/",
              "archiveId": "canterburytales_librivox",
              "readers": "19 readers",
              "minutes": 1163
            }
          }
        ],
        "socraticQuestions": [
          "How does Chaucer use the pilgrimage framework to present a cross-section of medieval society and estates satire?",
          "How does the Pardoner's Tale expose the psychological irony of a corrupt preacher delivering a sermon against greed?"
        ],
        "translationNotes": "Purves edition provides accessible modernization alongside Middle English cadence.",
        "modernRecommendation": {
          "recommendedText": "Nevill Coghill (Penguin Classics) or The Riverside Chaucer (ed. Larry D. Benson)",
          "recommendedAudio": "Martin Jarvis, Prunella Scales & Cast (Penguin Audio, Unabridged)",
          "rationale": "Nevill Coghill's verse translation captures Chaucer's lively iambic rhyming couplets and comic timing for modern readers."
        }
      },
      {
        "week": "Weeks 3-7",
        "semester": "Semester I",
        "author": "St. Thomas Aquinas",
        "title": "Summa Theologiae (Treatise on God & Treatise on Law)",
        "scope": "Selected Questions (ST I, q. 1–2, 13; ST I-II, q. 90–97)",
        "desc": "Masterwork synthesizing Aristotelian philosophy and Catholic revelation, reason, and natural law.",
        "citationRef": "ST I, q. 2, a. 3 (The Five Ways to Prove God's Existence); ST I-II, q. 90, a. 4 (Definition of Law), q. 94 (Natural Law)",
        "id": "summa-theologiae-treatise-on-god-treatis",
        "works": [
          {
            "title": "Summa, First Part: questions 1 to 26",
            "translator": "English Dominican Province",
            "textUrl": "https://www.gutenberg.org/ebooks/17611",
            "audio": {
              "url": "https://librivox.org/summa-theologica-prima-pars-questions-1-26-by-thomas-aquinas/",
              "archiveId": "summa_1_01_jr_0901_librivox",
              "readers": "Jim Ruddy",
              "minutes": 765
            }
          },
          {
            "title": "Summa, Treatise on Law",
            "translator": "English Dominican Province",
            "textUrl": "https://www.gutenberg.org/ebooks/17897",
            "audio": {
              "url": "https://librivox.org/summa-theologica-09-pars-prima-secundae-treatise-on-law-and-grace-by-saint-thomas-aquinas/",
              "archiveId": "summatheologica09_1601_librivox",
              "readers": "M.S.C. Lambert, LC",
              "minutes": 1222
            }
          }
        ],
        "socraticQuestions": [
          "How do Aquinas's 'Five Ways' demonstrate the existence of God from the observed reality of motion, causation, and contingency?",
          "How does Aquinas define law as 'an ordinance of reason for the common good, made by him who has care of the community and promulgated'?"
        ],
        "translationNotes": "The English Dominican translation is the worldwide standard for scholastic rigor and philosophical precision.",
        "modernRecommendation": {
          "recommendedText": "A Aquinas Reader (ed. Mary T. Clark, Fordham Univ. Press) or Treatise on Law (ed. Ralph McInerny, Regnery Gateway)",
          "rationale": "Ralph McInerny's edition isolates the Treatise on Law with lucid philosophical commentary for classical ethics seminars."
        }
      },
      {
        "week": "Week 8",
        "semester": "Semester I",
        "author": "Niccolò Machiavelli",
        "title": "The Prince (Il Principe)",
        "scope": "Full Work (Chapters 1–26)",
        "desc": "Foundational treatise on political realism, power dynamics, virtue (virtù), and statecraft.",
        "citationRef": "Ch. 15 (Things for which princes are praised or blamed), Ch. 17 (Loved or feared), Ch. 18 (Lion and Fox), Ch. 25 (Fortune vs Virtù)",
        "id": "the-prince-il-principe",
        "works": [
          {
            "title": "The Prince",
            "translator": "W. K. Marriott",
            "textUrl": "https://www.gutenberg.org/ebooks/1232",
            "audio": {
              "url": "https://librivox.org/the-prince-by-niccolo-machiavelli-3/",
              "archiveId": "prince_bn_librivox",
              "readers": "Bob Neufeld",
              "minutes": 206
            }
          }
        ],
        "socraticQuestions": [
          "How does Machiavelli's concept of virtù depart from the classical Greek and Christian definitions of virtue?",
          "Why does Machiavelli argue that a ruler must know how to imitate both the lion and the fox?"
        ],
        "translationNotes": "Marriott's translation is direct, forceful, and captures Machiavelli's unsparing political realism.",
        "modernRecommendation": {
          "recommendedText": "Harvey C. Mansfield (Univ. of Chicago Press, 1998)",
          "recommendedAudio": "Simon Vance (Blackstone Audio) or George Guidall",
          "rationale": "Mansfield avoids smoothing out Machiavelli's intentional ambiguities, translating virtù, stato, and ordini with strict consistency."
        }
      },
      {
        "week": "Week 9",
        "semester": "Semester I",
        "author": "Sir Thomas More",
        "title": "Utopia",
        "scope": "Full Work (Books I & II)",
        "desc": "Humanist dialogue examining social justice, common property, and the ideal commonwealth.",
        "citationRef": "Book I (Dialogue of counsel & critique of enclosure), Book II (Geography, communal property, war, and religion in Utopia)",
        "id": "utopia",
        "works": [
          {
            "title": "Utopia",
            "translator": "Gilbert Burnet",
            "textUrl": "https://www.gutenberg.org/ebooks/2130",
            "audio": {
              "url": "https://librivox.org/utopia-by-thomas-more/",
              "archiveId": "utopia_j_librivox",
              "readers": "Jenilee",
              "minutes": 234
            }
          }
        ],
        "socraticQuestions": [
          "Is Raphael Hythloday's account of Utopia intended as a literal blueprint or as an ironic satire to provoke critical reflection?",
          "How does More's critique of private property in Book I address the social inequality of Renaissance Europe?"
        ],
        "modernRecommendation": {
          "recommendedText": "George M. Logan & Robert M. Adams (Cambridge Texts in the History of Political Thought)",
          "recommendedAudio": "Corin Redgrave (Naxos Audio, Unabridged)",
          "rationale": "Logan and Adams translate from More's original Latin text rather than Tudor English, highlighting the Greek puns and Erasmus-like humanist irony."
        }
      },
      {
        "week": "Week 10",
        "semester": "Semester I",
        "author": "Desiderius Erasmus",
        "title": "The Praise of Folly (Moriae Encomium)",
        "scope": "Full Work",
        "desc": "Satirical humanist masterpiece exposing ecclesiastical hypocrisy and celebrating the divine simplicity of the Gospel.",
        "citationRef": "Folly's self-praise; satire of scholastic theologians and worldly prelates; the 'Christian Folly' of the Cross",
        "id": "the-praise-of-folly-moriae-encomium",
        "works": [
          {
            "title": "The Praise of Folly",
            "translator": "John Wilson",
            "textUrl": "https://www.gutenberg.org/ebooks/9371",
            "audio": {
              "url": "https://librivox.org/the-praise-of-folly-by-erasmus/",
              "archiveId": "folly_erasmus_0811_librivox",
              "readers": "Anna Simon",
              "minutes": 223
            }
          }
        ],
        "socraticQuestions": [
          "How does Erasmus distinguish between foolishness as human delusion and the holy 'folly of the cross' in St. Paul?",
          "In what ways does Folly's praise of herself satirize the vanity and pedantry of late medieval scholarship?"
        ],
        "translationNotes": "Wilson's 1668 translation conveys Erasmus's sharp wit, double irony, and classical erudition.",
        "modernRecommendation": {
          "recommendedText": "Clarence H. Miller (Yale Univ. Press, 2003) or Betty Radice (Penguin Classics)",
          "rationale": "Clarence Miller's scholarly introduction contextualizes Erasmus's Greek wordplays and his friendship with Thomas More (Moriae Encomium as 'Praise of More')."
        }
      },
      {
        "week": "Week 11",
        "semester": "Semester I",
        "author": "Nicolaus Copernicus & Francis Bacon",
        "title": "Revolutions of Heavenly Spheres & Novum Organum",
        "scope": "Selected Prefaces & Aphorisms",
        "desc": "The heliocentric mathematical revolution and Bacon's inductive scientific method.",
        "citationRef": "Copernicus Preface to Pope Paul III; Bacon Novum Organum Book I: Aphorisms 38–68 (The Four Idols of the Mind)",
        "id": "revolutions-of-heavenly-spheres-novum-or",
        "works": [
          {
            "title": "Dedication of the Revolutions of the Heavenly Bodies",
            "translator": "from the Harvard Classics",
            "textUrl": "https://www.gutenberg.org/ebooks/13182",
            "audio": {
              "url": "https://librivox.org/prefaces-and-prologues-to-famous-books-by-various/",
              "archiveId": "prefaces_prologues_1201_librivox",
              "readers": "Volunteer readers"
            },
            "note": "One preface inside a larger collection. Look for Copernicus in the contents."
          },
          {
            "title": "Novum Organum",
            "translator": "edited by Joseph Devey",
            "textUrl": "https://www.gutenberg.org/ebooks/45988",
            "note": "LibriVox has no recording."
          }
        ],
        "socraticQuestions": [
          "How do Bacon's 'Four Idols of the Mind' (Tribe, Cave, Marketplace, Theatre) impede human understanding of nature?",
          "How did the Copernican heliocentric model mathematically challenge the classical Aristotelian-Ptolemaic cosmos?"
        ],
        "translationNotes": "Authoritative classical translations detailing the foundational transition to modern empirical science.",
        "modernRecommendation": {
          "recommendedText": "Lisa Jardine & Michael Silverthorne (Bacon: The New Organon, Cambridge Univ. Press)",
          "rationale": "Cambridge edition provides detailed footnotes on early modern experimental philosophy and the rejection of Aristotelian final causality."
        }
      },
      {
        "week": "Week 12",
        "semester": "Semester I",
        "author": "Michel de Montaigne",
        "title": "Essays (Essais)",
        "scope": "Selected Essays (Of Cannibals, Of Experience, That to Philosophize is to Learn to Die)",
        "desc": "Renaissance skeptical humanism, cultural relativism, and the introspective search for self-knowledge.",
        "citationRef": "Book I.31 (Of Cannibals), I.20 (To Philosophize is to Learn to Die), III.13 (Of Experience)",
        "id": "essays-essais",
        "works": [
          {
            "title": "Essays, Book 1",
            "translator": "Charles Cotton",
            "textUrl": "https://www.gutenberg.org/ebooks/3600",
            "audio": {
              "url": "https://librivox.org/essays-book-1-by-michel-eyquem-de-montaigne/",
              "archiveId": "essays_book1_1204_librivox",
              "readers": "18 readers",
              "minutes": 1025
            },
            "note": "For \"Of Cannibals\" and \"That to Study Philosophy Is to Learn to Die\"."
          },
          {
            "title": "Essays, Book 3",
            "translator": "Charles Cotton",
            "textUrl": "https://www.gutenberg.org/ebooks/3600",
            "audio": {
              "url": "https://librivox.org/essays-book-3-by-michel-eyquem-de-montaigne/",
              "archiveId": "essays_book3_1306_librivox",
              "readers": "5 readers",
              "minutes": 1231
            },
            "note": "For \"Of Experience\"."
          }
        ],
        "socraticQuestions": [
          "How does Montaigne use his famous essay 'Of Cannibals' to critique European barbarism and ethnocentrism?",
          "What does Montaigne's motto 'Que sais-je?' ('What do I know?') signify for the development of modern philosophical skepticism?"
        ],
        "translationNotes": "Charles Cotton's 1685 translation is acclaimed for capturing Montaigne's conversational and reflective voice.",
        "modernRecommendation": {
          "recommendedText": "M.A. Screech (The Complete Essays, Penguin Classics) or Donald Frame (Stanford Univ. Press)",
          "rationale": "M.A. Screech's translation restores Montaigne's colloquial French idiom and precisely tracks the three historical layers (A, B, C additions) of Montaigne's revisions."
        }
      },
      {
        "week": "Weeks 14 & 16",
        "semester": "Semesters I & II",
        "author": "Miguel de Cervantes",
        "title": "Don Quixote (Parts I & II)",
        "scope": "Selected Chapters (Core: Part I Ch. 1–8, 20, 22, 52; Part II Ch. 3, 10, 74)",
        "desc": "The misadventures of the Ingenious Gentleman of La Mancha and the birth of the modern novel.",
        "citationRef": "Part I Ch. 1 (Knight of the Woeful Countenance), Ch. 8 (Windmills), Ch. 22 (Galley Slaves); Part II Ch. 74 (Death of Quixote)",
        "id": "don-quixote-parts-i-ii",
        "works": [
          {
            "title": "Don Quixote, volume 1",
            "translator": "John Ormsby",
            "textUrl": "https://www.gutenberg.org/ebooks/5921",
            "audio": {
              "url": "https://librivox.org/don-quixote-vol-1-by-miguel-de-cervantes-saavedra/",
              "archiveId": "don_quixote_vol1_librivox",
              "readers": "17 readers",
              "minutes": 1277
            }
          },
          {
            "title": "Don Quixote, volume 2",
            "translator": "John Ormsby",
            "textUrl": "https://www.gutenberg.org/ebooks/5946",
            "audio": {
              "url": "https://librivox.org/don-quixote-vol-2-ormsby-translation-by-miguel-de-cervantes-saavedra/",
              "archiveId": "donquixotevol2_ormsby_1704_librivox",
              "readers": "Expatriate",
              "minutes": 1175
            }
          }
        ],
        "socraticQuestions": [
          "Is Don Quixote genuinely insane, or is his chivalric delusion a noble critique of a disillusioned, pragmatic world?",
          "How does the dynamic between Don Quixote's idealism and Sancho Panza's earthy realism evolve throughout the novel?"
        ],
        "translationNotes": "John Ormsby's 1885 translation is celebrated for its fidelity, scholarly apparatus, and preservation of Spanish humor.",
        "modernRecommendation": {
          "recommendedText": "Edith Grossman (HarperCollins, 2003)",
          "recommendedAudio": "George Guidall (Recorded Books, Unabridged - 39 hrs)",
          "rationale": "Edith Grossman's translation is universally praised as a modern literary masterpiece, perfectly voiced in George Guidall's legendary audio performance."
        }
      },
      {
        "week": "Weeks 17-19",
        "semester": "Semester II",
        "author": "William Shakespeare",
        "title": "A Midsummer Night's Dream & Coriolanus",
        "scope": "Full Plays",
        "desc": "Romantic illusion and poetic imagination in Athens contrasted with patrician pride and civic revolt in Rome.",
        "citationRef": "Midsummer Night's Dream V.1.1–22 (The lunatic, the lover, and the poet); Coriolanus III.1 (Patricians vs Tribunes)",
        "id": "a-midsummer-nights-dream-coriolanus",
        "works": [
          {
            "title": "A Midsummer Night's Dream",
            "textUrl": "https://www.gutenberg.org/ebooks/1514",
            "audio": {
              "url": "https://librivox.org/a-midsummer-nights-dream-version-3-by-william-shakespeare/",
              "archiveId": "midsummernightsdream3_1401_librivox",
              "readers": "20 readers",
              "minutes": 137
            }
          },
          {
            "title": "Coriolanus",
            "textUrl": "https://www.gutenberg.org/ebooks/1535",
            "audio": {
              "url": "https://librivox.org/coriolanus-by-william-shakespeare/",
              "archiveId": "coriolanus_1202_librivox",
              "readers": "27 readers",
              "minutes": 199
            }
          }
        ],
        "socraticQuestions": [
          "How does Shakespeare explore the deceptive yet transformative power of love and imagination in Midsummer Night's Dream?",
          "Why is Coriolanus unable to reconcile his aristocratic military virtue with the political compromises required in a republic?"
        ],
        "translationNotes": "Unabridged First Folio / Globe edition text.",
        "modernRecommendation": {
          "recommendedText": "The Folger Shakespeare Library or The Arden Shakespeare Third Series",
          "recommendedAudio": "The Arkangel Shakespeare Full Cast Audio Productions",
          "rationale": "Arkangel audio productions feature top-tier Royal Shakespeare Company actors with full period music and sound effects."
        }
      },
      {
        "week": "Week 20",
        "semester": "Semester II",
        "author": "St. Teresa of Ávila",
        "title": "The Life of St. Teresa of Jesus (Autobiography)",
        "scope": "Full Work (Chapters 1–40; Core: Ch. 11–22 on Four Waters of Prayer)",
        "desc": "Carmelite mystical autobiography on mental prayer, contemplation, and spiritual conversion.",
        "citationRef": "Chapters 11–22 (The Allegory of the Four Waters and Stages of Mental Prayer), Ch. 29 (Transverberation of the Heart)",
        "id": "the-life-of-st-teresa-of-jesus-autobiogr",
        "works": [
          {
            "title": "The Life of St. Teresa of Jesus",
            "translator": "John Dalton",
            "textUrl": "https://books.google.com/books?id=3cUCAAAAQAAJ",
            "otherText": {
              "label": "David Lewis",
              "url": "https://www.gutenberg.org/ebooks/8120"
            },
            "audio": {
              "url": "https://librivox.org/life-of-st-teresa-by-teresa-de-jesus/",
              "archiveId": "life_st_teresa_ab_librivox",
              "readers": "Ann Boulais",
              "minutes": 812
            }
          }
        ],
        "socraticQuestions": [
          "How does St. Teresa use the allegory of watering a garden to explain the four stages of contemplative prayer?",
          "How does Teresa reconcile intense personal mystical experiences with obedience to Church authority and active reform?"
        ],
        "modernRecommendation": {
          "recommendedText": "Kieran Kavanaugh & Otilio Rodriguez (ICS Publications, Collected Works of St. Teresa of Avila)",
          "rationale": "ICS Publications provides the official Carmelite scholarly English translation with extensive spiritual and historical notes."
        }
      },
      {
        "week": "Weeks 21-24",
        "semester": "Semester II",
        "author": "William Shakespeare",
        "title": "Julius Caesar, Othello, & Henry V",
        "scope": "Full Plays",
        "desc": "Political assassination, destructive jealousy, and sovereign kingship in Renaissance drama.",
        "citationRef": "Julius Caesar III.2 (Antony's Forum Speech); Othello III.3 (Iago's ensnarement); Henry V IV.3 (St. Crispin's Day Speech)",
        "id": "julius-caesar-othello-henry-v",
        "works": [
          {
            "title": "Julius Caesar",
            "textUrl": "https://www.gutenberg.org/ebooks/1522",
            "audio": {
              "url": "https://librivox.org/julius-caesar-by-william-shakespeare-2/",
              "archiveId": "juliuscaesar_1605_librivox",
              "readers": "22 readers",
              "minutes": 145
            }
          },
          {
            "title": "Othello",
            "textUrl": "https://www.gutenberg.org/ebooks/1531",
            "audio": {
              "url": "https://librivox.org/othello-by-william-shakespeare/",
              "archiveId": "othello_1005_librivox",
              "readers": "21 readers",
              "minutes": 187
            }
          },
          {
            "title": "Henry V",
            "textUrl": "https://www.gutenberg.org/ebooks/2253",
            "audio": {
              "url": "https://librivox.org/henry-v-by-william-shakespeare/",
              "archiveId": "henryv_1101_librivox",
              "readers": "25 readers",
              "minutes": 184
            }
          }
        ],
        "socraticQuestions": [
          "How does Mark Antony's funeral oration systematically dismantle Brutus's republican defense through rhetorical mastery?",
          "How does Iago exploit Othello's noble simplicity and insecurities to turn his profound love into murderous jealousy?"
        ],
        "translationNotes": "Unabridged Early Modern English dramatic text.",
        "modernRecommendation": {
          "recommendedText": "The Folger Shakespeare Library (ed. Barbara A. Mowat & Paul Werstine)",
          "recommendedAudio": "The Arkangel Shakespeare Full Cast Series (Julius Caesar, Othello, Henry V)",
          "rationale": "Folger editions provide facing-page glossaries for archaic Early Modern English idioms, essential for young readers."
        }
      },
      {
        "week": "Week 25",
        "semester": "Semester II",
        "author": "René Descartes",
        "title": "Discourse on Method & Meditations on First Philosophy",
        "scope": "Full Treatises",
        "desc": "Methodological doubt, the foundations of modern epistemology, and mind-body dualism.",
        "citationRef": "Discourse Part IV (Cogito, ergo sum); Meditations I (Radical Doubt & Evil Demon), II (The Wax Argument), III (Existence of God)",
        "id": "discourse-on-method-meditations-on-first",
        "works": [
          {
            "title": "Discourse on the Method",
            "translator": "John Veitch",
            "textUrl": "https://www.gutenberg.org/ebooks/59",
            "audio": {
              "url": "https://librivox.org/discourse-on-the-method-by-rene-descartes/",
              "archiveId": "discourse_method_librivox",
              "readers": "6 readers",
              "minutes": 150
            }
          },
          {
            "title": "Meditations on First Philosophy",
            "translator": "John Veitch",
            "textUrl": "https://en.wikisource.org/wiki/Meditations_on_First_Philosophy",
            "audio": {
              "url": "https://librivox.org/meditations-on-first-philosophy-by-rene-descartes/",
              "archiveId": "meditations_descartes_dew_librivox",
              "readers": "D.E. Wittkower",
              "minutes": 209
            }
          }
        ],
        "socraticQuestions": [
          "Why does Descartes employ universal methodological doubt, and how does the Cogito provide an indubitable foundation for knowledge?",
          "How does Descartes use the argument of the melting wax in Meditation II to prove that the mind grasps truth through intellect rather than senses?"
        ],
        "translationNotes": "John Veitch's translation is the classic 19th-century academic English rendering of Descartes.",
        "modernRecommendation": {
          "recommendedText": "Donald A. Cress (Discourse on Method and Meditations, Hackett Publishing, 1998)",
          "recommendedAudio": "Ray Childs (Audible Studios)",
          "rationale": "Cress's translation provides crisp, direct English that reflects Descartes' mathematical clarity and French philosophical style."
        }
      },
      {
        "week": "Week 26",
        "semester": "Semester II",
        "author": "Thomas Hobbes",
        "title": "Leviathan",
        "scope": "Selected Chapters (Part I: Ch. 13–15; Part II: Ch. 17–21)",
        "desc": "The state of nature, social contract theory, and absolute sovereignty in the commonwealth.",
        "citationRef": "Part I Ch. 13 (State of Nature: solitary, poor, nasty, brutish, and short), Ch. 14 (Laws of Nature); Part II Ch. 17 (Generation of Commonwealth)",
        "id": "leviathan",
        "works": [
          {
            "title": "Leviathan, Books 1 and 2",
            "textUrl": "https://www.gutenberg.org/ebooks/3207",
            "audio": {
              "url": "https://librivox.org/leviathan-books-i-and-ii-by-thomas-hobbes/",
              "archiveId": "leviathan_1_2_0802_librivox",
              "readers": "16 readers",
              "minutes": 693
            }
          }
        ],
        "socraticQuestions": [
          "Why does Hobbes characterize life in the state of nature as 'solitary, poor, nasty, brutish, and short'?",
          "Why must sovereign authority in the Leviathan be indivisible and absolute to prevent civil war?"
        ],
        "translationNotes": "Original 1651 English text with modernized punctuation.",
        "modernRecommendation": {
          "recommendedText": "Edwin Curley (Hobbes: Leviathan, Hackett Publishing, 1994)",
          "rationale": "Curley's Hackett edition includes variants from Hobbes's Latin edition of 1668, running glossary notes, and comprehensive historical context."
        }
      },
      {
        "week": "Weeks 29-30",
        "semester": "Semester II",
        "author": "John Milton",
        "title": "Paradise Lost",
        "scope": "Full Epic (Books I-XII; Core: Books I, II, IV, IX, XII)",
        "desc": "Epic treating Satan's celestial rebellion, the temptation in Eden, and the fall of humankind.",
        "citationRef": "Book I.1–26 (Justify the ways of God to men), I.254–263 (Mind is its own place), IX.896–916 (Adam eats the fruit), XII.645–649 (Leaving Eden)",
        "id": "paradise-lost",
        "works": [
          {
            "title": "Paradise Lost",
            "textUrl": "https://www.gutenberg.org/ebooks/1745",
            "audio": {
              "url": "https://librivox.org/paradise-lost-by-john-milton-2/",
              "archiveId": "paradiselost_1411_librivox",
              "readers": "Thomas A. Copeland",
              "minutes": 659
            }
          }
        ],
        "socraticQuestions": [
          "How does Milton portray Satan in Books I and II, and why does Satan's grandeur gradually degenerate into petty deceit by Book IX?",
          "What are the moral and psychological motivations behind Eve's and Adam's choices to eat the forbidden fruit in Book IX?"
        ],
        "translationNotes": "Milton's grand English heroic blank verse.",
        "modernRecommendation": {
          "recommendedText": "The Annotated Milton (ed. Roy Flannagan) or Oxford World's Classics (ed. Stephen Orgel & Jonathan Goldberg)",
          "recommendedAudio": "Anton Lesser (Naxos Audio, Unabridged - 11 hrs)",
          "rationale": "Anton Lesser's award-winning recording delivers Milton's complex Latinate syntax with extraordinary clarity and dramatic power."
        }
      },
      {
        "week": "Weeks 31-32",
        "semester": "Semester II",
        "author": "Blaise Pascal & William Shakespeare",
        "title": "Pensées & Romeo and Juliet",
        "scope": "Selected Thoughts / Full Play",
        "desc": "The misery and greatness of man without God, and the tragedy of the star-crossed lovers.",
        "citationRef": "Pensées §72 (Disproportion of Man), §233 (The Wager), §277 (The heart has reasons of which reason knows nothing); Romeo and Juliet II.2 (Balcony Scene)",
        "id": "pensees-romeo-and-juliet",
        "works": [
          {
            "title": "Pensées",
            "translator": "W. F. Trotter",
            "textUrl": "https://www.gutenberg.org/ebooks/18269",
            "audio": {
              "url": "https://librivox.org/pensees_by_blaise_pascal/",
              "archiveId": "pensees_0906_dx_librivox1",
              "readers": "dexter",
              "minutes": 675
            }
          },
          {
            "title": "Romeo and Juliet",
            "textUrl": "https://www.gutenberg.org/ebooks/1513",
            "audio": {
              "url": "https://librivox.org/romeo-and-juliet-version-2-by-william-shakespeare/",
              "archiveId": "romeo_juliet_1001_librivox",
              "readers": "29 readers",
              "minutes": 184
            }
          }
        ],
        "socraticQuestions": [
          "How does Pascal analyze human beings as a paradox: a 'thinking reed' caught between the infinite and nothingness?",
          "What is the logical structure and spiritual purpose of Pascal's Wager (Le Pari)?"
        ],
        "translationNotes": "Trotter's translation is the English standard for Pascal's fragmented apologetic reflections.",
        "modernRecommendation": {
          "recommendedText": "A.J. Krailsheimer (Pensées, Penguin Classics) / Folger Shakespeare Library (Romeo and Juliet)",
          "recommendedAudio": "Fiona Shaw, Kate Beckinsale & Cast (Arkangel Shakespeare / Naxos)",
          "rationale": "Krailsheimer arranges Pascal's fragments according to the definitive Lafuma numbering scheme, reflecting Pascal's planned Apology for the Christian Religion."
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
        "scope": "Full Plays",
        "desc": "The pinnacle of Shakespearean tragedy: conscience, tyrannical ambition, and filial madness.",
        "citationRef": "Hamlet III.1.56–88 (To be or not to be); Macbeth V.5.17–28 (Tomorrow and tomorrow); King Lear III.2.1–9 (Blow winds and crack your cheeks)",
        "id": "hamlet-macbeth-king-lear",
        "works": [
          {
            "title": "Hamlet",
            "textUrl": "https://www.gutenberg.org/ebooks/1524",
            "audio": {
              "url": "https://librivox.org/hamlet-by-william-shakespeare/",
              "archiveId": "hamlet_0911_librivox",
              "readers": "23 readers",
              "minutes": 233
            }
          },
          {
            "title": "Macbeth",
            "textUrl": "https://www.gutenberg.org/ebooks/1533",
            "audio": {
              "url": "https://librivox.org/the-tragedy-of-macbeth-by-william-shakespeare/",
              "archiveId": "macbeth_0810_librivox",
              "readers": "29 readers",
              "minutes": 132
            }
          },
          {
            "title": "King Lear",
            "textUrl": "https://www.gutenberg.org/ebooks/1532",
            "audio": {
              "url": "https://librivox.org/king-lear-by-william-shakespeare/",
              "archiveId": "king_lear_librivox",
              "readers": "24 readers",
              "minutes": 203
            }
          }
        ],
        "socraticQuestions": [
          "How does Hamlet's hyper-reflective conscience complicate and delay his quest for vengeance?",
          "How does Macbeth's vaulting ambition systematically erode his conscience, moral agency, and perception of time?"
        ],
        "translationNotes": "Unabridged Early Modern English texts.",
        "modernRecommendation": {
          "recommendedText": "The Folger Shakespeare Library or The Arden Shakespeare Third Series",
          "recommendedAudio": "The Arkangel Shakespeare Full Cast Productions (Hamlet starring Simon Russell Beale, King Lear starring Paul Scofield)",
          "rationale": "Arkangel's productions represent the finest ensemble audio performances of Shakespearean tragedy ever recorded."
        }
      },
      {
        "week": "Week 4",
        "semester": "Semester I",
        "author": "Molière & Jean Racine",
        "title": "Tartuffe & Phaedra",
        "scope": "Full Plays",
        "desc": "French neoclassical comedy on religious hypocrisy and tragic passion in ancient Greece.",
        "citationRef": "Tartuffe Act III Sc. 3 (Hypocrisy unmasked); Phaedra Act I Sc. 3 (Phaedra confesses her illicit love)",
        "id": "tartuffe-phaedra",
        "works": [
          {
            "title": "Tartuffe",
            "translator": "Curtis Hidden Page",
            "textUrl": "https://www.gutenberg.org/ebooks/2027",
            "audio": {
              "url": "https://librivox.org/tartuffe-by-moliere/",
              "archiveId": "tartuffe_1206_librivox",
              "readers": "12 readers",
              "minutes": 109
            }
          },
          {
            "title": "Phaedra",
            "translator": "Robert Bruce Boswell",
            "textUrl": "https://www.gutenberg.org/ebooks/1977",
            "audio": {
              "url": "https://librivox.org/phaedra-by-jean-racine/",
              "archiveId": "phaedra_1306_librivox",
              "readers": "9 readers",
              "minutes": 99
            }
          }
        ],
        "socraticQuestions": [
          "How does Molière distinguish between genuine Christian piety and Tartuffe's self-serving religious hypocrisy?",
          "How does Racine adapt Greek tragedy to explore Christian concepts of inherited sin, guilt, and irresistible passion in Phaedra?"
        ],
        "translationNotes": "Page and Boswell render 17th-century French alexandrine rhymed verse into formal English dramatic verse.",
        "modernRecommendation": {
          "recommendedText": "Richard Wilbur (Tartuffe, Harvest Books) / Robert Lowell (Phaedra, Farrar, Straus & Giroux)",
          "recommendedAudio": "L.A. Theatre Works Full Cast Recording (starring Brian Bedford)",
          "rationale": "Poet Richard Wilbur's rhyming iambic pentameter translation of Molière is widely regarded as one of the greatest verse translations in the English language."
        }
      },
      {
        "week": "Week 5",
        "semester": "Semester I",
        "author": "William Shakespeare",
        "title": "The Tempest",
        "scope": "Full Play",
        "desc": "Prospero's magical island, reconciliation, forgiveness, and the renunciation of art.",
        "citationRef": "Act IV Sc. 1.148–158 (We are such stuff as dreams are made on); Act V Sc. 1.20–30 (Rarer action is in virtue than in vengeance)",
        "id": "the-tempest",
        "works": [
          {
            "title": "The Tempest",
            "textUrl": "https://www.gutenberg.org/ebooks/23042",
            "audio": {
              "url": "https://librivox.org/the-tempest-by-william-shakespeare/",
              "archiveId": "tempest_1002_librivox",
              "readers": "19 readers",
              "minutes": 116
            }
          }
        ],
        "socraticQuestions": [
          "Why does Prospero choose forgiveness and reconciliation over vengeance against his usurping enemies?",
          "What does Prospero's abjuration of magic and breaking of his staff signify about the limits of human art and mastery?"
        ],
        "translationNotes": "Unabridged Early Modern English text.",
        "modernRecommendation": {
          "recommendedText": "The Folger Shakespeare Library or Cambridge School Shakespeare",
          "recommendedAudio": "The Arkangel Shakespeare (starring Bob Peck as Prospero)",
          "rationale": "The Arkangel audio version features rich atmospheric soundscapes for Ariel's songs and the magical banquet island."
        }
      },
      {
        "week": "Week 6",
        "semester": "Semester I",
        "author": "Jonathan Swift",
        "title": "Gulliver's Travels",
        "scope": "Full Novel (Core: Voyage to Lilliput & Voyage to the Houyhnhnms)",
        "desc": "Sharp satirical critique of human pride, politics, modern science, and misanthropy.",
        "citationRef": "Part I Ch. 4 (Big-Endians vs Little-Endians); Part IV Ch. 8–10 (The rational Houyhnhnms vs the brutish Yahoos)",
        "id": "gullivers-travels",
        "works": [
          {
            "title": "Gulliver's Travels",
            "textUrl": "https://www.gutenberg.org/ebooks/829",
            "audio": {
              "url": "https://librivox.org/gullivers-travels-vers3-by-jonathan-swift/",
              "archiveId": "gulliverstravelsvers3_2504_librivox",
              "readers": "Peter Dann",
              "minutes": 597
            }
          }
        ],
        "socraticQuestions": [
          "How does Swift use the pettiness of the Lilliputians to satirize European political factions and religious wars?",
          "Is Gulliver's ultimate revulsion toward human beings at the end of Book IV endorsed by Swift, or is Gulliver's misanthropy itself satirized?"
        ],
        "translationNotes": "Original 1726 English text preserving Swift's deadpan travelogue parody style.",
        "modernRecommendation": {
          "recommendedText": "Oxford World's Classics (ed. Claude Rawson) or Norton Critical Edition",
          "recommendedAudio": "David Hyde Pierce or Hugh Laurie (Audible / HarperAudio)",
          "rationale": "Norton Critical Edition provides 18th-century political keys identifying the historical parallels to Walpole, the Tories, and the Whigs."
        }
      },
      {
        "week": "Weeks 7-8",
        "semester": "Semester I",
        "author": "John Locke",
        "title": "Second Treatise of Government & Human Understanding",
        "scope": "Selected Treatises (Second Treatise: Ch. 2, 5, 8, 9, 19)",
        "desc": "Natural rights, private property, the consent of the governed, and constitutional limits on state power.",
        "citationRef": "Second Treatise Ch. 2 (State of Nature & Natural Law), Ch. 5 (Property through Labor), Ch. 8 (Consent of the Governed)",
        "id": "second-treatise-of-government-human-unde",
        "works": [
          {
            "title": "Second Treatise of Government",
            "textUrl": "https://www.gutenberg.org/ebooks/7370",
            "audio": {
              "url": "https://librivox.org/two-treatises-of-civil-government-by-john-locke/",
              "archiveId": "two_treatises_0902_librivox",
              "readers": "7 readers",
              "minutes": 664
            },
            "note": "The recording holds both treatises. Skip ahead to the second."
          },
          {
            "title": "Essay Concerning Human Understanding, Book 1",
            "textUrl": "https://www.gutenberg.org/ebooks/10615",
            "audio": {
              "url": "https://librivox.org/an-essay-concerning-humane-understanding-by-john-locke/",
              "archiveId": "essay_humaneunderstanding_1401_librivox",
              "readers": "11 readers",
              "minutes": 1044
            }
          }
        ],
        "socraticQuestions": [
          "How does Locke derive the right to private property from an individual mixing their labor with the natural world in Chapter 5?",
          "Under what specific moral and political conditions do citizens have the legitimate right to dissolve an unjust government?"
        ],
        "translationNotes": "Original English text forming the intellectual cornerstone of Anglo-American constitutionalism.",
        "modernRecommendation": {
          "recommendedText": "C.B. Macpherson (Hackett Publishing, 1980) or Peter Laslett (Cambridge)",
          "rationale": "Peter Laslett's Cambridge critical edition restores Locke's original 1689 manuscript capitalization and punctuation with exhaustive historical introduction."
        }
      },
      {
        "week": "Weeks 9-10",
        "semester": "Semester I",
        "author": "James Boswell & David Hume",
        "title": "Life of Samuel Johnson & Enquiry Concerning Human Understanding",
        "scope": "Selected Excerpts",
        "desc": "Celebrated literary biography and philosophical skepticism regarding causation, induction, and miracles.",
        "citationRef": "Hume Enquiry Section IV (Skeptical Doubts concerning the Operations of the Understanding), Section X (Of Miracles)",
        "id": "life-of-samuel-johnson-enquiry-concernin",
        "works": [
          {
            "title": "The Life of Samuel Johnson, volume 1",
            "textUrl": "https://www.gutenberg.org/ebooks/8918",
            "otherText": {
              "label": "A one-volume abridgment",
              "url": "https://www.gutenberg.org/ebooks/1564"
            },
            "audio": {
              "url": "https://librivox.org/the-life-of-samuel-johnson-vol-1-by-james-boswell/",
              "archiveId": "life_of_samuel_johnson_vol1_0808_librivox1",
              "readers": "17 readers",
              "minutes": 840
            }
          },
          {
            "title": "An Enquiry Concerning Human Understanding",
            "textUrl": "https://www.gutenberg.org/ebooks/9662",
            "audio": {
              "url": "https://librivox.org/an-enquiry-concerning-human-understanding-by-david-hume/",
              "archiveId": "human_understanding_0711_lv_2",
              "readers": "11 readers",
              "minutes": 354
            }
          }
        ],
        "socraticQuestions": [
          "Why does Hume argue that our belief in cause and effect is founded on custom and habit rather than rational deduction?",
          "What criteria does Hume establish in Section X for evaluating historical testimony regarding miracles?"
        ],
        "translationNotes": "Original English prose representing the height of 18th-century Enlightenment reflection.",
        "modernRecommendation": {
          "recommendedText": "Eric Steinberg (Hume: Enquiry, Hackett) / David Womersley (Boswell: Life of Johnson, Penguin)",
          "rationale": "Steinberg's Hackett edition provides clear cross-references to Hume's earlier Treatise of Human Nature and Kant's response."
        }
      },
      {
        "week": "Week 11",
        "semester": "Semester I",
        "author": "Jean-Jacques Rousseau",
        "title": "The Social Contract & Discourse on Inequality",
        "scope": "Selected Books (Social Contract: Books I & II; Discourse on Inequality: Part I)",
        "desc": "The general will, popular sovereignty, and the transition from the state of nature to civil society.",
        "citationRef": "Social Contract Book I.1 (Man is born free, and everywhere he is in chains), Book I.6 (The Sovereign Body), Book II.3 (The General Will)",
        "id": "the-social-contract-discourse-on-inequal",
        "works": [
          {
            "title": "The Social Contract",
            "translator": "translator not named",
            "textUrl": "https://archive.org/details/famousutopiasbe00andrgoog",
            "otherText": {
              "label": "G. D. H. Cole",
              "url": "https://www.gutenberg.org/ebooks/46333"
            },
            "audio": {
              "url": "https://librivox.org/the-social-contract-by-jean-jacques-rousseau/",
              "archiveId": "the_social_contract_1004_librivox",
              "readers": "12 readers",
              "minutes": 287
            }
          },
          {
            "title": "Discourse on Inequality",
            "translator": "translator not named",
            "textUrl": "https://www.gutenberg.org/ebooks/11136",
            "audio": {
              "url": "https://librivox.org/a-discourse-upon-the-origin-and-the-foundation-of-the-inequality-among-mankind-by-jean-jacques-rousseau/",
              "archiveId": "discourse_inequality_ej_librivox",
              "readers": "ej",
              "minutes": 166
            }
          }
        ],
        "socraticQuestions": [
          "How does Rousseau distinguish the 'General Will' (volonté générale) from the mere 'Will of All' (volonté de tous)?",
          "What does Rousseau mean by his provocative claim that a citizen who resists the general will must be 'forced to be free'?"
        ],
        "modernRecommendation": {
          "recommendedText": "Donald A. Cress (Hackett Publishing, 1987) or Maurice Cranston (Penguin Classics)",
          "rationale": "Maurice Cranston's translation captures Rousseau's passionate, paradoxical rhetoric with modern precision."
        }
      },
      {
        "week": "Weeks 12 & 14",
        "semester": "Semester I",
        "author": "Founding Fathers & Alexis de Tocqueville",
        "title": "The Constitution, Federalist Papers, & Democracy in America",
        "scope": "Selected Papers & Chapters",
        "desc": "Constitutional republicanism, separation of powers, and the civic character of American democracy.",
        "citationRef": "Federalist No. 10 (Factions & Large Republic), No. 51 (Checks & Balances); Democracy in America Vol. I Ch. 15 (Tyranny of the Majority)",
        "id": "the-constitution-federalist-papers-democ",
        "works": [
          {
            "title": "The Constitution",
            "textUrl": "https://www.archives.gov/founding-docs/constitution-transcript",
            "audio": {
              "url": "https://librivox.org/united-states-constitution-and-amendments-by-united-states-government/",
              "archiveId": "usconstitution_1610_librivox",
              "readers": "Laurie Anne Walden",
              "minutes": 56
            }
          },
          {
            "title": "The Federalist Papers",
            "textUrl": "https://www.gutenberg.org/ebooks/1404",
            "audio": {
              "url": "https://librivox.org/the-federalist-papers-by-alexander-hamilton-john-jay-and-james-madison/",
              "archiveId": "federalist_papers_librivox",
              "readers": "24 readers",
              "minutes": 1272
            }
          },
          {
            "title": "Democracy in America, volume 1",
            "translator": "Henry Reeve",
            "textUrl": "https://www.gutenberg.org/ebooks/815",
            "audio": {
              "url": "https://librivox.org/democracy-in-america-vol-i-by-alexis-de-tocqueville/",
              "archiveId": "democracy_america_vol1_0709",
              "readers": "17 readers",
              "minutes": 1063
            }
          },
          {
            "title": "Democracy in America, volume 2",
            "translator": "Henry Reeve",
            "textUrl": "https://www.gutenberg.org/ebooks/816",
            "audio": {
              "url": "https://librivox.org/democracy-in-america-vol2-by-a-dtocqueville/",
              "archiveId": "democracy_in_america_vol2_0808_librivox1",
              "readers": "7 readers",
              "minutes": 723
            }
          }
        ],
        "socraticQuestions": [
          "How does James Madison in Federalist No. 10 argue that an extended commercial republic cures the mischief of faction?",
          "What did Tocqueville identify as the unique dangers of 'soft despotism' and the 'tyranny of the majority' in democratic societies?"
        ],
        "translationNotes": "Henry Reeve's 1835 translation introduced Tocqueville's sociological masterwork to the English-speaking world.",
        "modernRecommendation": {
          "recommendedText": "Harvey C. Mansfield & Delba Winthrop (Democracy in America, Univ. of Chicago Press, 2000)",
          "recommendedAudio": "John McDonough (Recorded Books, Unabridged) or Grover Gardner",
          "rationale": "Mansfield and Winthrop's translation is hailed as the definitive modern English edition, correcting Reeve's 19th-century British Whig biases."
        }
      },
      {
        "week": "Week 17",
        "semester": "Semester II",
        "author": "Jane Austen",
        "title": "Emma",
        "scope": "Full Novel (Volumes I-III)",
        "desc": "Moral growth, self-delusion, social manners, and high Regency romance.",
        "citationRef": "Vol. I Ch. 1 (Emma Woodhouse, handsome, clever, and rich), Vol. III Ch. 7 (Box Hill picnic insult), Vol. III Ch. 11 (Emma's self-knowledge)",
        "id": "emma",
        "works": [
          {
            "title": "Emma",
            "textUrl": "https://www.gutenberg.org/ebooks/158",
            "audio": {
              "url": "https://librivox.org/emma-by-jane-austen-2/",
              "archiveId": "emma_version_5_1002_librivox",
              "readers": "Moira Fogarty",
              "minutes": 1004
            }
          }
        ],
        "socraticQuestions": [
          "How does Emma's vanity and propensity for matchmaking blind her to her own flaws and the true feelings of those around her?",
          "What role does Mr. Knightley play as both moral mentor and romantic partner in Emma's ethical maturity?"
        ],
        "translationNotes": "Original 1815 text showcasing Austen's sparkling free indirect discourse.",
        "modernRecommendation": {
          "recommendedText": "The Annotated Emma (ed. David M. Shapard, Anchor Books)",
          "recommendedAudio": "Juliet Stevenson (Naxos Audio, Unabridged - 16 hrs)",
          "rationale": "David Shapard's edition provides facing-page explanations of Regency social etiquette, carriage travel, dancing rules, and estate economics."
        }
      },
      {
        "week": "Week 18",
        "semester": "Semester II",
        "author": "Immanuel Kant",
        "title": "Critique of Pure Reason & Metaphysics of Morals",
        "scope": "Selected Chapters (Groundwork: Sections I & II; Critique: Prefaces & Transcendental Aesthetic)",
        "desc": "Transcendental idealism, the synthetic a priori, duty, and the Categorical Imperative.",
        "citationRef": "Groundwork Section I (Good Will as only unconditional good), Section II (Categorical Imperative: Formula of Universal Law & Humanity as an End)",
        "id": "critique-of-pure-reason-metaphysics-of-m",
        "works": [
          {
            "title": "Groundwork of the Metaphysic of Morals",
            "translator": "Thomas K. Abbott",
            "textUrl": "https://www.gutenberg.org/ebooks/5682",
            "audio": {
              "url": "https://librivox.org/fundamental-principles-of-the-metaphysic-of-morals-by-immanuel-kant/",
              "archiveId": "principles_metaphysic_morals_1109_librivox",
              "readers": "4 readers",
              "minutes": 202
            }
          },
          {
            "title": "The Critique of Pure Reason",
            "translator": "J. M. D. Meiklejohn",
            "textUrl": "https://www.gutenberg.org/ebooks/4280",
            "audio": {
              "url": "https://librivox.org/the-critique-of-pure-reason-by-immanuel-kant",
              "archiveId": "critique_pure_reason_0709_librivox",
              "readers": "15 readers",
              "minutes": 1569
            }
          }
        ],
        "socraticQuestions": [
          "How does the Categorical Imperative demand that we act only on maxims that we can at the same time will to become universal laws?",
          "Why does Kant insist that rational beings must always be treated as ends in themselves and never merely as means?"
        ],
        "translationNotes": "Meiklejohn and Abbott are historical standard academic English translations for Kantian critical philosophy.",
        "modernRecommendation": {
          "recommendedText": "Mary Gregor (Groundwork of the Metaphysics of Morals, Cambridge) / Paul Guyer & Allen Wood (Critique of Pure Reason, Cambridge)",
          "rationale": "Mary Gregor's Cambridge translation is the international academic standard for Kant's moral philosophy."
        }
      },
      {
        "week": "Week 19",
        "semester": "Semester II",
        "author": "Johann Wolfgang von Goethe",
        "title": "Faust (Part One)",
        "scope": "Full Dramatic Poem (Part One)",
        "desc": "The modern scholar's tragic pact with Mephistopheles and the search for transcendent meaning.",
        "citationRef": "Prologue in Heaven (Pact between the Lord and Mephistopheles); Night Scene (Faust's despair); Gretchen's Tragedy (Dungeon Scene)",
        "id": "faust-part-one",
        "works": [
          {
            "title": "Faust, Part One",
            "translator": "Bayard Taylor",
            "textUrl": "https://www.gutenberg.org/ebooks/14591",
            "audio": {
              "url": "https://librivox.org/faust-part-1-by-johann-wolfgang-von-goethe/",
              "archiveId": "faust1_1111_librivox",
              "readers": "23 readers",
              "minutes": 259
            }
          }
        ],
        "socraticQuestions": [
          "What are the precise terms of the wager between Faust and Mephistopheles regarding the satisfied moment ('Ah, tarry still, thou art so fair!')?",
          "How does Faust's insatiable striving (Streben) embody the modern romantic spirit and its moral perils?"
        ],
        "translationNotes": "Bayard Taylor's 1870 translation is acclaimed for preserving Goethe's original German meters and rhyme schemes.",
        "modernRecommendation": {
          "recommendedText": "Walter Kaufmann (Anchor Books, bilingual edition) or David Luke (Oxford World's Classics)",
          "recommendedAudio": "Full Cast Dramatic Audio (BBC Radio Drama)",
          "rationale": "Walter Kaufmann's acclaimed verse translation captures Goethe's poetic humor and irony while presenting the German text on facing pages."
        }
      },
      {
        "week": "Week 20",
        "semester": "Semester II",
        "author": "G.W.F. Hegel",
        "title": "The Philosophy of History & Philosophy of Right",
        "scope": "Selected Introductions",
        "desc": "Dialectical development of Freedom in world history, Sittlichkeit, and the modern constitutional state.",
        "citationRef": "Philosophy of History: Introduction (World History as the progress of the consciousness of Freedom), The Cunning of Reason",
        "id": "the-philosophy-of-history-philosophy-of",
        "works": [
          {
            "title": "Introduction to the Philosophy of History",
            "translator": "J. Sibree",
            "textUrl": "https://www.marxists.org/reference/archive/hegel/works/hi/lectures.htm",
            "audio": {
              "url": "https://librivox.org/introduction-to-the-philosophy-of-history-by-georg-wilhelm-freidreich-hegel/",
              "archiveId": "intro_philosophy_history_dew_librivox",
              "readers": "D.E. Wittkower",
              "minutes": 275
            }
          },
          {
            "title": "Philosophy of Right",
            "note": "We have not found a clean free English text or a recording. Use a library copy."
          }
        ],
        "socraticQuestions": [
          "How does Hegel define the grand narrative of world history as the dialectical development of the consciousness of freedom?",
          "What does Hegel mean by the 'Cunning of Reason' (List der Vernunft) working through the passions of historical individuals?"
        ],
        "translationNotes": "Sibree's translation is the classic English version of Hegel's lectures on world history.",
        "modernRecommendation": {
          "recommendedText": "Leo Rauch (Introduction to the Philosophy of History, Hackett) or Allen W. Wood (Elements of the Philosophy of Right, Cambridge)",
          "rationale": "Leo Rauch's translation focuses on Hegel's brilliant Introduction with concise glossary notes explaining Geist, Sittlichkeit, and Aufhebung."
        }
      },
      {
        "week": "Weeks 21-22",
        "semester": "Semester II",
        "author": "Leo Tolstoy",
        "title": "War and Peace",
        "scope": "Selected books (core: Books 1, 3 and 10, and the First Epilogue)",
        "desc": "Napoleonic Russia, historical determinism, spiritual conversion, and national resilience.",
        "citationRef": "Prince Andrew under the sky at Austerlitz (Book 3); Borodino (Book 10); the First Epilogue",
        "id": "war-and-peace",
        "works": [
          {
            "title": "War and Peace, Book 1",
            "translator": "Louise and Aylmer Maude",
            "textUrl": "https://www.gutenberg.org/ebooks/2600",
            "audio": {
              "url": "https://librivox.org/war-and-peace-book-01-by-leo-tolstoy/",
              "archiveId": "war_and_peace_01_librivox",
              "readers": "14 readers",
              "minutes": 332
            },
            "note": "LibriVox has all 17 books as separate recordings. The text is the whole novel."
          },
          {
            "title": "War and Peace, Book 3 (Austerlitz)",
            "translator": "Louise and Aylmer Maude",
            "textUrl": "https://www.gutenberg.org/ebooks/2600",
            "audio": {
              "url": "https://librivox.org/war-and-peace-book-03-by-leo-tolstoy/",
              "archiveId": "war_and_peace_03_0712_librivox",
              "readers": "6 readers",
              "minutes": 302
            }
          },
          {
            "title": "War and Peace, Book 10 (Borodino)",
            "translator": "Louise and Aylmer Maude",
            "textUrl": "https://www.gutenberg.org/ebooks/2600",
            "audio": {
              "url": "https://librivox.org/war-and-peace-book-10-by-leo-tolstoy/",
              "archiveId": "war_and_peace_10_0904_librivox",
              "readers": "11 readers",
              "minutes": 450
            }
          },
          {
            "title": "War and Peace, First Epilogue",
            "translator": "Louise and Aylmer Maude",
            "textUrl": "https://www.gutenberg.org/ebooks/2600",
            "audio": {
              "url": "https://librivox.org/war-and-peace-book-16-first-epilogue-1813-1820-by-leo-tolstoy/",
              "archiveId": "war_and_peace_16_1105_librivox",
              "readers": "7 readers",
              "minutes": 151
            }
          }
        ],
        "socraticQuestions": [
          "How does Prince Andrei's contemplation of the sky at Austerlitz shatter his romantic illusions of military glory?",
          "How does Tolstoy challenge the 'Great Man' theory of history through his portrayal of Napoleon and General Kutuzov?"
        ],
        "translationNotes": "The Maude translation was personally approved by Leo Tolstoy and is universally recognized for its fidelity.",
        "modernRecommendation": {
          "recommendedText": "Richard Pevear & Larissa Volokhonsky (Vintage Classics, 2007) or Anthony Briggs (Penguin Classics, 2005)",
          "recommendedAudio": "Thandiwe Newton (Audible Studios - 60 hrs) or Neville Jason (Naxos)",
          "rationale": "Pevear & Volokhonsky restore Tolstoy's original French passages and stylistic repetitions, while the Maude translation remains the premier approved 19th-century text."
        }
      },
      {
        "week": "Weeks 23-24",
        "semester": "Semester II",
        "author": "Fyodor Dostoevsky",
        "title": "The Brothers Karamazov",
        "scope": "Full Novel (Books I-XII; Core: Books V & VI - Rebellion & The Grand Inquisitor)",
        "desc": "Patricide, faith versus doubt, the Grand Inquisitor, and redemption through active love.",
        "citationRef": "Book V Ch. 4 (Rebellion / Tears of the Children), Ch. 5 (The Grand Inquisitor); Book VI (The Russian Monk / Father Zosima)",
        "id": "the-brothers-karamazov",
        "works": [
          {
            "title": "The Brothers Karamazov",
            "translator": "Constance Garnett",
            "textUrl": "https://www.gutenberg.org/ebooks/28054",
            "audio": {
              "url": "https://librivox.org/brothers-karamazov-v3-by-fyodor-dostoyevsky/",
              "archiveId": "brothers_karamazov_v3_2002_librivox",
              "readers": "Bruce Pirie",
              "minutes": 2378
            }
          }
        ],
        "socraticQuestions": [
          "How does Ivan Karamazov's 'Rebellion' formulate the problem of evil through the suffering of innocent children?",
          "How does Father Zosima's teaching of universal responsibility ('Each of us is guilty before all for all') answer the Grand Inquisitor?"
        ],
        "translationNotes": "Constance Garnett's pioneering 1912 translation introduced Dostoevsky's psychological intensity to the English language.",
        "modernRecommendation": {
          "recommendedText": "Richard Pevear & Larissa Volokhonsky (Farrar, Straus and Giroux, 1990)",
          "recommendedAudio": "Luke Daniels (Brilliance Audio, Unabridged - 37 hrs)",
          "rationale": "Pevear and Volokhonsky capture Dostoevsky's jagged, feverish, polyphonic Russian voices and religious vocabulary far more faithfully than Garnett's Edwardian smoothing."
        }
      },
      {
        "week": "Week 25",
        "semester": "Semester II",
        "author": "Adam Smith & Karl Marx",
        "title": "The Wealth of Nations & The Communist Manifesto",
        "scope": "Selected Chapters / Full Pamphlet",
        "desc": "Classical free-market political economy contrasted with historical materialism and class struggle.",
        "citationRef": "Wealth of Nations Book I Ch. 1–2 (Division of labor), Book IV Ch. 2 (the invisible hand); Communist Manifesto Section I (Bourgeois and Proletarians)",
        "id": "the-wealth-of-nations-the-communist-mani",
        "works": [
          {
            "title": "The Wealth of Nations, Book 1",
            "textUrl": "https://www.gutenberg.org/ebooks/3300",
            "audio": {
              "url": "https://librivox.org/the-wealth-of-nations-book-1-by-adam-smith/",
              "archiveId": "wealth_nations01_se",
              "readers": "Stephen Escalera",
              "minutes": 557
            }
          },
          {
            "title": "The Wealth of Nations, Book 4",
            "textUrl": "https://www.gutenberg.org/ebooks/3300",
            "audio": {
              "url": "https://librivox.org/the-wealth-of-nations-book-4-by-adam-smith/",
              "archiveId": "wealth_nations04_1001_librivox",
              "readers": "Stephen Escalera",
              "minutes": 646
            },
            "note": "For the chapter on the invisible hand, Book 4, chapter 2."
          },
          {
            "title": "The Communist Manifesto",
            "translator": "Samuel Moore",
            "textUrl": "https://www.gutenberg.org/ebooks/61",
            "audio": {
              "url": "https://librivox.org/the-communist-manifesto-by-karl-marx-and-friendrich-engels/",
              "archiveId": "communistmanifesto_librivox",
              "readers": "Jon Ingram",
              "minutes": 97
            }
          }
        ],
        "socraticQuestions": [
          "How does Adam Smith explain the coordination of social wealth through the division of labor and mutual self-interest?",
          "How does Marx's historical materialism interpret all human history as the history of class struggles driven by economic relations?"
        ],
        "translationNotes": "Samuel Moore's translation of the Manifesto was edited by Friedrich Engels.",
        "modernRecommendation": {
          "recommendedText": "Edwin Cannan (The Wealth of Nations, Univ. of Chicago) / Martin Malia (The Communist Manifesto, Signet Classics)",
          "rationale": "Cannan's edition provides the definitive marginal summary notes and subject index for Smith's political economy."
        }
      },
      {
        "week": "Weeks 26-27",
        "semester": "Semester II",
        "author": "Mark Twain",
        "title": "Adventures of Huckleberry Finn",
        "scope": "Full Novel (Chapters 1–43)",
        "desc": "Conscience versus social convention on the Mississippi River and the moral awakening of Huck Finn.",
        "citationRef": "Chapter 16 (Huck's moral crisis on the raft), Chapter 31 (Huck decides: 'All right, then, I'll go to hell!')",
        "id": "adventures-of-huckleberry-finn",
        "works": [
          {
            "title": "Adventures of Huckleberry Finn",
            "textUrl": "https://www.gutenberg.org/ebooks/76",
            "audio": {
              "url": "https://librivox.org/the-adventures-of-huckleberry-finn-by-mark-twain/",
              "archiveId": "huck_finn_librivox",
              "readers": "Annie Coleman Rothenberg",
              "minutes": 642
            }
          }
        ],
        "socraticQuestions": [
          "Why is Huck's decision in Chapter 31 to tear up the letter and save Jim ('All right, then, I'll go to hell!') the moral climax of the novel?",
          "How does Twain use the river raft as a sanctuary of authentic human fellowship contrasted with the corrupt shore society?"
        ],
        "translationNotes": "Original 1884 text preserving authentic American dialect and biting social satire.",
        "modernRecommendation": {
          "recommendedText": "The Mark Twain Project (Univ. of California Press, 100th Anniversary Edition)",
          "recommendedAudio": "Elijah Wood (Audible)",
          "rationale": "The Mark Twain Project edition restores Twain's original illustrations by E.W. Kemble and the restored 'Raftsmen' episode."
        }
      },
      {
        "week": "Week 28",
        "semester": "Semester II",
        "author": "Abraham Lincoln & Henry David Thoreau",
        "title": "Gettysburg Address, Second Inaugural, & Civil Disobedience",
        "scope": "Full Speeches & Essay",
        "desc": "Rebirth of American freedom, providential justice, and moral resistance to unjust state edicts.",
        "citationRef": "Gettysburg Address (A new birth of freedom); Second Inaugural (With malice toward none); Civil Disobedience (That government is best which governs least)",
        "id": "gettysburg-address-second-inaugural-civi",
        "works": [
          {
            "title": "Gettysburg Address",
            "textUrl": "https://www.gutenberg.org/ebooks/4",
            "audio": {
              "url": "https://librivox.org/the-gettysburg-address-by-abraham-lincoln-version-2/",
              "archiveId": "gettysburg_johng_librivox",
              "readers": "John Greenman",
              "minutes": 3
            }
          },
          {
            "title": "Second Inaugural Address",
            "textUrl": "https://www.gutenberg.org/ebooks/8",
            "audio": {
              "url": "https://librivox.org/abraham-lincolns-inaugural-addresses-by-abraham-lincoln/",
              "archiveId": "lincolnsinauguraladdresses_1501_librivox",
              "readers": "John Greenman",
              "minutes": 42
            },
            "note": "The recording holds both of his inaugurals."
          },
          {
            "title": "Civil Disobedience",
            "textUrl": "https://www.gutenberg.org/ebooks/71",
            "audio": {
              "url": "https://librivox.org/civil-disobedience-by-henry-david-thoreau/",
              "archiveId": "civil_disobedience_bn_librivox",
              "readers": "Bob Neufeld",
              "minutes": 63
            }
          }
        ],
        "socraticQuestions": [
          "How does Lincoln in the Gettysburg Address re-found the American Republic upon the principle of human equality in the Declaration?",
          "What arguments does Thoreau make for individual conscience taking moral precedence over obedience to civil law?"
        ],
        "translationNotes": "Canonical American political prose and transcendentalist ethical essays.",
        "modernRecommendation": {
          "recommendedText": "Library of America (Lincoln: Speeches & Writings / Thoreau: Collected Essays)",
          "recommendedAudio": "Sam Waterston (Lincoln)",
          "rationale": "Library of America editions provide exact unedited transcriptions from the original manuscript drafts."
        }
      },
      {
        "week": "Weeks 30-31",
        "semester": "Semester II",
        "author": "Charles Darwin & Albert Einstein",
        "title": "The Origin of Species & Relativity",
        "scope": "Selected Chapters",
        "desc": "Evolutionary biology by natural selection and the physics of space-time relativity.",
        "citationRef": "Origin of Species Ch. 3 (Struggle for Existence), Ch. 4 (Natural Selection), last chapter (Recapitulation & Entangled Bank); Relativity Part I",
        "id": "the-origin-of-species-relativity",
        "works": [
          {
            "title": "The Origin of Species",
            "textUrl": "https://www.gutenberg.org/ebooks/2009",
            "audio": {
              "url": "https://librivox.org/the-origin-of-species-by-charles-darwin/",
              "archiveId": "origin_species_librivox",
              "readers": "15 readers",
              "minutes": 1463
            }
          },
          {
            "title": "Relativity",
            "translator": "Robert W. Lawson",
            "textUrl": "https://www.gutenberg.org/ebooks/5001",
            "audio": {
              "url": "https://librivox.org/relativity-by-albert-einstein/",
              "archiveId": "relativity_librivox",
              "readers": "8 readers",
              "minutes": 220
            }
          }
        ],
        "socraticQuestions": [
          "How does Darwin's concluding image of the 'entangled bank' present a unified, naturalistic vision of the diversity of life?",
          "How does Einstein's Special Theory of Relativity overturn classical Newtonian assumptions regarding absolute space and absolute time?"
        ],
        "translationNotes": "Lawson's translation of Einstein was written specifically for general readers without advanced mathematical training.",
        "modernRecommendation": {
          "recommendedText": "The Illustrated Origin of Species (ed. Richard Dawkins) / Relativity: The Special and General Theory (100th Anniv. Edition, Princeton)",
          "recommendedAudio": "Michael L. Kramer (Einstein)",
          "rationale": "Princeton's Centennial Edition includes commentary by leading physicists explaining Einstein's thought experiments (trains, elevators, and clocks)."
        }
      },
      {
        "week": "Weeks 32-33",
        "semester": "Semester II",
        "author": "Willa Cather",
        "title": "My Ántonia",
        "scope": "Full Novel (Books I-V)",
        "desc": "Pioneer prairie life in Nebraska, immigrant resilience, and the elegiac memory of youth.",
        "citationRef": "Book I (The Shimerdas on the prairie), Book II (The hired girls in Black Hawk), Book V (Cuzak's boys & the precious incommunicable past)",
        "id": "my-antonia",
        "works": [
          {
            "title": "My Ántonia",
            "textUrl": "https://www.gutenberg.org/ebooks/19810",
            "audio": {
              "url": "https://librivox.org/my-antonia-by-willa-cather/",
              "archiveId": "antonia_0801_librivox1",
              "readers": "11 readers",
              "minutes": 487
            }
          }
        ],
        "socraticQuestions": [
          "How does Ántonia Shimerda embody the vital spirit of the American frontier and the resilience of immigrant culture?",
          "What does the final sentence ('Whatever we had missed, we possessed together the precious, the incommunicable past') reveal about memory and loss?"
        ],
        "translationNotes": "Original 1918 masterpiece of American pastoral realism.",
        "modernRecommendation": {
          "recommendedText": "Willa Cather Scholarly Edition (Univ. of Nebraska Press) or Oxford World's Classics",
          "recommendedAudio": "Debra Monk (Audible Studios)",
          "rationale": "Nebraska Scholarly Edition contains historical photographs, Bohemian immigrant cultural glossaries, and prairie botanical notes."
        }
      }
    ]
  }
};

// Learning Folk's build_weeks.py reads one text and one recording per reading.
// These older field names are filled in from the works so that it keeps working.
for (const year of Object.values(curriculumData)) for (const b of year.books) {
  const w = b.works.find((x) => x.textUrl) || {}, a = b.works.find((x) => x.audio);
  b.translator = [...new Set(b.works.map((x) => x.translator).filter(Boolean))].join(" / ");
  b.textUrl = w.textUrl || "";
  b.audio = a ? { archiveUrl: "https://archive.org/details/" + a.audio.archiveId } : {};
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { curriculumData };
}
