# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1, fw-2, fw-3 (Sūrat Qāf, to “…عَنِ اللهِ وَأَسْمَائِهِ وَصِفَاتِهِ”). Next: “ثم أخبر سبحانه عن إحاطة علمه به حتى علم وساوس نفسه”.
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl 1–14. Next: faṣl 15 (حيل الشيطان ومكره).
- ʿUmdat al-Aḥkām (um): ḥadīth 1–35 (Bāb al-Madhy and Bāb al-Janābah begun). Next: ḥadīth 36.
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-3 (to the faṣl on hastiness: “قَدْ دَعَوْتُ رَبِّي فَلَمْ يَسْتَجِبْ لِي”). Next: the faṣl after al-istiʿjāl (Abū Dharr / the conditions of an answered duʿāʾ).
- ʿUddat al-Ṣābirīn (us): us-0 to us-3 (to the end of Bāb 1, the meaning of ṣabr in the language). Next: Bāb 2 “في حقيقة الصبر وكلام الناس فيه”.
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). About 4,600 word forms in 2–35 still use the site dictionary instead of their own glossary line (list: run addq_all.py → qmiss.txt).
