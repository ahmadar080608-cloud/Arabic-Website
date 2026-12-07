# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 to fw-4 (Sūrat Qāf, to “﴿لَا تَخْتَصِمُوا لَدَيَّ﴾”). Next: “وقد أخبر سبحانه عن اختصام الكفار والشياطين بين يديه”.
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl 1–18. Next: faṣl 19 (حقائق الحياة بين العلم والجهل: تأملت أحوال الصوفية والزهاد).
- ʿUmdat al-Aḥkām (um): ḥadīth 1–50 — Kitāb al-Ṭahārah complete. Next: Kitāb al-Ṣalāh, Bāb al-Mawāqīt (ḥadīth 51). Numbering follows the Ṣughrā numbers in brackets in the Shamela file.
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-4 (to the duʿāʾ of Ibn Masʿūd for worry and grief). Next: “وقال ابن مسعود ما كرب نبي…” then the story of Abū Muʿalliq (check its chain).
- ʿUddat al-Ṣābirīn (us): us-0 to us-4 (to the end of Bāb 2). Next: Bāb 3 “في بيان أسماء الصبر بالإضافة إلى متعلقه”.
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). About 4,600 word forms in 2–35 still use the site dictionary instead of their own glossary line (list: run addq_all.py → qmiss.txt).


Build note: build.py now prefers an exact match after stripping وَ/فَ over a tashkīl-stripped guess (stops وَلَمْ being read as وَلِمَ). Before publishing, run `PYTHONPATH=. python3 fz.py <chapter files>` style check for fuzzy matches and add exact lines (gl/i.txt) where the guess has a different meaning.