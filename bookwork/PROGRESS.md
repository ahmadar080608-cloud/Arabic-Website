# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 to fw-119 (… fw-85 the foundation and the fortress; fw-86 the four pillars of disbelief; fw-87–89 ignorance of Allah’s names, His real dealings, the ending and makr, the tree of the year; fw-90–91 taking the covenant with strength; fw-92 body and soul, the knower’s call; fw-93 rights in hardship, two kinds of knowing, the four dirhams; fw-94 consolation, ignorance of the path, obstacles on the journey; fw-95 three blessings, the principle of thoughts part one; fw-96–97 the mill of thoughts, wishing treachery, nobility of the soul; fw-98 the house of the heart; fw-99 sayings, how people know their Lord; fw-100 boredom with blessings; fw-101–102 knowing Allah by His beauty, the reality of praise; fw-103–104 “Allah is beautiful and loves beauty”, truthfulness with Allah; fw-105 qadar and revering Allah; fw-106 one who does not revere Allah, long life; fw-107 travellers, Shayṭān’s ways in; fw-108 forbidden pleasure, servitude of the limbs; fw-109 purity of tawḥīd, ināba; fw-110 the gasp; fw-111 thought; fw-112 pollination, two standings, pleasure; fw-113 Ayyūb, Yūsuf, the treasuries; fw-114 being joined to Allah; fw-115–116 success and being forsaken; fw-117–119 Ibn Taymiyya on trial, end of the book). COMPLETE — the whole of al-Fawāʾid is on the site.
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl to sk-43 (… sk-36 Sharaf al-Bashar … sk-43 al-Naẓāfah wa al-Jamāl; sk-39 and sk-41 carry a short note on tawassul / taʾwīl; sk-41 titled مسألة الصفات as in the Shamela edition). Left out with a note: “Dawr al-Marʾah” and “al-Shahawāt Muhlikah”. Next: “فصل اخشوشنوا” (SaydKhatir JK010547 line 1758). The Shamela edition (…Shamela0012028-ara1) is a useful check for garbled JK lines.
- ʿUmdat al-Aḥkām (um): COMPLETE — all 423 ḥadīth (um-1 to um-70). SOURCE: Ṣughrā file Sham19Y0017103 (cleaned copy: run the snippet to make /tmp/um.txt).
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-31 (… dd-26 weak body, loss of obedience, shortened life; dd-27 sin breeds sin; dd-28 worthlessness, ill effect, humiliation, sealed heart; dd-29 those cursed, loss of the angels’ duʿāʾ; dd-30 hadith of Samurah; dd-31 corruption in the earth). Next: “ومن عقوباتها أنها تطفئ من القلب نار الغيرة” (DaWaDawa JK000062 line 1324). Shamela0098093 is the clearer edition for checking garbled lines.
- ʿUddat al-Ṣābirīn (us): us-0 to us-18 (to the end of Bāb 11, “ayna al-muttaqūn?”). Gap: OpenITI missing page after line 757 (end of us-13). Next: Bāb 12 “في الأسباب التي تعين على الصبر” (CuddatSabirin JK000057 line 1018).
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). Every word form in 2–35 has its own glossary line (built from the Quranic Arabic Corpus + bookwork/quran/qlem meanings; see bookwork/quran).


Build note: build.py now prefers an exact match after stripping وَ/فَ over a tashkīl-stripped guess (stops وَلَمْ being read as وَلِمَ). Before publishing, run `PYTHONPATH=. python3 fz.py <chapter files>` style check for fuzzy matches and add exact lines (gl/i.txt) where the guess has a different meaning.
- Parallel work: `./mine.sh <chapter files>` rebuilds under a lock and lists missing words in just those files; each batch can use its own gl file (e.g. gl/fw25.txt).

- 24 Dec: user asked to finish all books, one at a time: al-Fawāʾid first, then al-Dāʾ wa al-Dawāʾ, ʿUddat al-Ṣābirīn, Ṣayd al-Khāṭir. fw c25–c30 drafts reviewed against the source and published as fw-29–34. dd c19–c25 reviewed and published. Still unreviewed drafts in bookwork/_paused: us c19–c26 (+ gl/dd19.txt, gl/us19.txt).

- Helpers: qh.py lets a chapter file write {{sūrah:āyah:from-to}} and fills in the exact Tanzil text; addgl.py adds glossary lines in both shadda orders; reg.py <new gl stems> lists older words whose guessed meaning a new glossary file has shifted (run it before publishing and pin fixes in gl/pin.txt).