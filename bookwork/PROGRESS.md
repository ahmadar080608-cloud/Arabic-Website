# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 to fw-28 (… fw-28 from the siege to the conquest of Makkah; deeds judged by their endings). Next: “فصل كان أول المخلوقات القلم … وجعل آدم آخر المخلوقات” (JK000060 line 1246).
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl to sk-35 (… Tarbiyat al-Nafs; ʿIllat al-Ibṭāʾ fī al-Ijābah; ʿIlāj al-Balāyā; Zuhhād Jahalah). Left out with a note: “Dawr al-Marʾah” (before sk-27’s second faṣl) and “al-Shahawāt Muhlikah” (end of sk-30). Next: “فصل شرف البشر” (SaydKhatir JK010547 line 1378).
- ʿUmdat al-Aḥkām (um): COMPLETE — all 423 ḥadīth (um-1 to um-70). SOURCE: Ṣughrā file Sham19Y0017103 (cleaned copy: run the snippet to make /tmp/um.txt).
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-18 (to Abū al-Dardāʾ weeping at the conquest of Cyprus). Next: “وقال علي بن الجعد حدثنا شعبة … لن يهلك الناس حتى يعذروا من أنفسهم” (DaWaDawa JK000062 line 845).
- ʿUddat al-Ṣābirīn (us): us-0 to us-18 (to the end of Bāb 11, “ayna al-muttaqūn?”). Gap: OpenITI missing page after line 757 (end of us-13). Next: Bāb 12 “في الأسباب التي تعين على الصبر” (CuddatSabirin JK000057 line 1018).
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). Every word form in 2–35 has its own glossary line (built from the Quranic Arabic Corpus + bookwork/quran/qlem meanings; see bookwork/quran).


Build note: build.py now prefers an exact match after stripping وَ/فَ over a tashkīl-stripped guess (stops وَلَمْ being read as وَلِمَ). Before publishing, run `PYTHONPATH=. python3 fz.py <chapter files>` style check for fuzzy matches and add exact lines (gl/i.txt) where the guess has a different meaning.
- Parallel work: `./mine.sh <chapter files>` rebuilds under a lock and lists missing words in just those files; each batch can use its own gl file (e.g. gl/fw25.txt).
