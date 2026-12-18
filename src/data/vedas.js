export const vedas = [
  {
    id: "rig",
    name: "Rig Veda",
    sanskrit: "ऋग्वेद",
    tagline: "The Veda of Knowledge & Sacred Hymns",
    meaning:
      "'Rig' means praise or verse. It is the oldest of the four Vedas, composed roughly 1500–1200 BCE, and contains 10,552 hymns (mantras) organized into 10 books called Mandalas.",
    keyFacts: [
      { label: "Language", value: "Vedic Sanskrit — an archaic form older than classical Sanskrit, built on intricate meters (Gayatri, Trishtubh, Jagati, Anushtubh)." },
      { label: "Primary Deities", value: "33 principal deities including Agni (fire), Indra (thunder), Soma (ritual drink), Varuna (cosmic law), Surya (sun), Ushas (dawn), and Mitra." },
      { label: "Three Recensions", value: "Three schools (Shakala, Bashkala, Sankhayana) preserved slightly different versions. Only the Shakala version, with all 10 Mandalas, survives complete." },
    ],
    highlights: [
      { title: "Nasadiya Sukta (10.129)", description: "The Hymn of Creation — 'Who truly knows how creation began?' One of history's earliest recorded philosophical questions." },
      { title: "Gayatri Mantra (3.62.10)", description: "The most sacred Vedic mantra, a prayer to Savitri (the sun) for mental illumination, recited daily by millions." },
      { title: "Purusha Sukta (10.90)", description: "The Cosmic Man hymn — the universe born from the primal Purusha's sacrifice, and the origin of the four Varnas concept." },
      { title: "Mandala 2–7 (Family Books)", description: "The oldest core of the Rig Veda, composed by specific priestly families (gotras) such as Angirasa and Vasishtha." },
    ],
    deities: [
      { name: "Agni", role: "Fire god — mediator between humans and gods. Every ritual invokes Agni first. Symbolises the inner light of consciousness that burns away impurity." },
      { name: "Indra", role: "King of gods, thunder and rain. His battle with the drought-demon Vritra symbolises light over darkness, cosmic order (Rta) over chaos." },
      { name: "Varuna", role: "God of cosmic order (Rta), truth and moral law. He watches all actions invisibly — a forerunner of karma and divine justice." },
      { name: "Surya", role: "The sun god — source of all life and light. The Gayatri mantra is a daily prayer to Surya for the illumination of mind and intellect." },
      { name: "Soma", role: "The ritual drink of immortality and the moon deity. Soma rituals were the centrepiece of Rig Vedic sacrificial ceremonies — an entire Mandala (9) is dedicated to it." },
      { name: "Ushas", role: "Goddess of dawn — among the most beautifully described figures in world literature, bringing light, hope, and new beginnings with each sunrise." },
    ],
  },
  {
    id: "sama",
    name: "Sama Veda",
    sanskrit: "सामवेद",
    tagline: "The Veda of Music, Melody & Devotion",
    meaning:
      "'Sama' means melody or song. It contains 1,875 verses — 1,771 of which are drawn from the Rig Veda — set to precise musical notations (svaras) for singing during rituals.",
    keyFacts: [
      { label: "Music as Practice", value: "Singing sacred syllables with sincere devotion purifies the mind faster than intellectual study alone. Sound is the bridge to the formless." },
      { label: "The Svaras", value: "The seven notes of Indian classical music (Sa Re Ga Ma Pa Dha Ni) originate from Sama Vedic chants, making it the root of all Indian music." },
      { label: "Udgata Priest", value: "The specialised Udgata priest sang Sama hymns during Soma sacrifices — the melody itself was sacred, not just the words." },
    ],
    highlights: [
      { title: "Nada Brahma — Sound is God", description: "Sama teaches that the universe itself is vibration (nada). Correct vocalisation of sacred syllables elevates consciousness." },
      { title: "Ananda — Bliss is Your Nature", description: "The Chandogya Upanishad of this Veda teaches that joy is not a goal to reach but the true nature of the Self." },
      { title: "Krishna's Words", description: "In the Bhagavad Gita (10.22), Krishna declares: 'Among the Vedas, I am the Sama Veda' — its most musically and spiritually exalted." },
      { title: "Gratitude as Daily Practice", description: "Dawn and dusk chants (Sandhya Vandanam) are gratitude rituals, pausing to thank the cosmos for another day of breath and awareness." },
    ],
  },
  {
    id: "yajur",
    name: "Yajur Veda",
    sanskrit: "यजुर्वेद",
    tagline: "The Veda of Ritual Action & Inner Discipline",
    meaning:
      "'Yajus' means sacrificial formula. This primarily prose Veda contains mantras and step-by-step ritual instructions for yajna (fire sacrifice).",
    keyFacts: [
      { label: "Two Versions", value: "Krishna (Black) Yajur Veda mixes prose with mantras; Shukla (White) Yajur Veda separates mantras from commentary and is more systematic." },
      { label: "Adhvaryu Priest", value: "The Adhvaryu priest used the Yajur Veda to physically perform the ritual — measuring the ground, kindling fire, offering ghee and Soma." },
      { label: "Shatapatha Brahmana", value: "Attached to the Shukla Yajur Veda, it is the most comprehensive prose text of ancient India — cosmology, mythology, and philosophy in one." },
    ],
    highlights: [
      { title: "Karma as Sacred Action", description: "Every action performed with awareness and right intention purifies both the doer and the world. Work itself becomes worship." },
      { title: "Inner Yajna", description: "The outer fire sacrifice is a metaphor for the inner practice of offering ego, desire, and attachment into the fire of awareness." },
      { title: "Ahimsa in Ritual", description: "Later Yajur tradition developed symbolic, non-violent sacrifice — grains instead of animals — the earliest roots of the ahimsa principle." },
      { title: "Brihadaranyaka Upanishad", description: "The crown Upanishad of the Yajur Veda tradition, containing Yajnavalkya's great dialogues on consciousness and the Self." },
    ],
  },
  {
    id: "atharva",
    name: "Atharva Veda",
    sanskrit: "अथर्ववेद",
    tagline: "The Veda of Practical Wisdom & Healing",
    meaning:
      "The most earthy and human of the four Vedas — 730 hymns and 6,000 mantras across 20 books. Unlike the others' focus on cosmic ritual, the Atharva addresses everyday human life: healing, love, prosperity, governance, protection, and the philosophy of time and existence. It is the direct root of Ayurveda.",
    keyFacts: [
      { label: "Medicine & Healing", value: "The oldest medical knowledge in the world — herbal remedies, healing mantras, and early surgical descriptions; the direct ancestor of Ayurveda." },
      { label: "Governance (Rajniti)", value: "Hymns on statecraft, the ethics of rulers, and a king's duty to protect all beings — a foundation of Indian political thought." },
      { label: "Cosmology of Time", value: "Kala Sukta — a hymn to Time as the ultimate creator and destroyer, among humanity's earliest philosophical treatments of time." },
    ],
    highlights: [
      { title: "Psychology & Mind", description: "Hymns to remove fear, anxiety, and mental illness — mantras used as psychotherapy, among the earliest records of mental healthcare." },
      { title: "Agriculture & Nature", description: "Spells for crops, rain, cattle, and home protection, deeply rooted in village life and the cycles of nature." },
      { title: "Love & Relationships", description: "Kama (love) spells, marriage hymns, and prayers for fertility and household harmony — all dimensions of human emotional life." },
    ],
  },
];

export const vedaStructure = [
  {
    id: "samhitas",
    title: "1. Samhitas",
    description:
      "The oldest core — collections of hymns, mantras, and prayers to the deities. These are the 'Vedas' in the popular sense, sung or chanted in sacrificial rituals for cosmic blessings.",
    example: "e.g. Rig Samhita (10,552 hymns) · Sama Samhita (1,875) · Yajur Samhita · Atharva Samhita (730 hymns)",
  },
  {
    id: "brahmanas",
    title: "2. Brahmanas",
    description:
      "Prose commentaries explaining the rituals of the Samhitas — their meaning, procedure, and mythological context. Highly technical, priestly, and narrative in character.",
    example: "e.g. Shatapatha Brahmana · Aitareya Brahmana · Taittiriya Brahmana — contain early philosophy and cosmogonic myths",
  },
  {
    id: "aranyakas",
    title: "3. Aranyakas",
    description:
      "'Forest texts' for sages who left the village for the forest. They begin to internalise ritual: the outer sacrifice becomes an inner mental contemplation. A transitional genre.",
    example: "e.g. Brihadaranyaka · Aitareya Aranyaka — profound meditations on breath, consciousness, and the nature of the Self",
  },
  {
    id: "upanishads-layer",
    title: "4. Upanishads",
    description:
      "The philosophical crown — Vedanta, the end and fulfillment of the Vedas. Pure inquiry into Brahman (ultimate reality), Atman (self), and moksha (liberation).",
    example: "e.g. 108 Upanishads; 13 principal ones — Brihadaranyaka, Chandogya, Mandukya, Katha, Mundaka, Isha, Taittiriya, Kena, Prashna …",
  },
];
