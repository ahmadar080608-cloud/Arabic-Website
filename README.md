# Arabic Website

A free Arabic study site. First section: flashcards from the AMAU "Learn Arabic With AMAU" deck, sorted by topic, with pictures, audio, gender and plurals.

## Credits
- Noun plurals and genders in the add-to-flashcards form (dict/plurals.json): derived from the Arramooz Arabic dictionary by Taha Zerrouki (github.com/linuxscout/arramooz), GNU GPL v2.
- Qurʾān word list for sūrahs 2–35 (quran.js): roots and grammar from the Quranic Arabic Corpus morphology v0.4 (corpus.quran.com; fork mustafa0x/quran-morphology), GNU GPL; English meanings written for this site. Rebuild scripts in bookwork/quran/.
- Speaking listener: Google Gemini (via Firebase AI Logic); backup on-device listener OpenAI Whisper base (onnx-community/whisper-base, Apache-2.0) and, for Qurʾān reading, tarteel-ai/whisper-base-ar-quran (ONNX by iqbalaesthetic/Basira, Apache-2.0), run with Transformers.js.
- Qurʾān vocabulary meter (dict/qfreq.json): lemma frequencies per sūrah from the Quranic Arabic Corpus morphology v0.4 (GNU GPL); meanings written for this site.
