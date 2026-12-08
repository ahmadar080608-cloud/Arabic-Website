# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 to fw-15 (… ghayrah; sayings to “كفى بك فخرا أنه لك رب”). Next: “فصل إياك والمعاصي فإنها أذلت عز اسجدوا” (JK000060 ~line 732).
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl to sk-23 (… Ḥayāt al-Barzakh, Ḥayrat ʿĀlim). Next: “فصل طريق الفلاح” (SaydKhatir JK010547 line 662).
- ʿUmdat al-Aḥkām (um): COMPLETE — all 423 ḥadīth (um-1 to um-70). SOURCE: Ṣughrā file Sham19Y0017103 (cleaned copy: run the snippet to make /tmp/um.txt).
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-7 (to “لم يفرق بين الشرك وغيره”). Next: “وكاغترار بعض الجهال بقوله ﴿يا أيها الإنسان ما غرك﴾” (DaWaDawa JK000062 line 375).
- ʿUddat al-Ṣābirīn (us): us-0 to us-6 (Bāb 5 and Bāb 6 to “وجعله أسيرا عندهم”). Next: “فصل وهاهنا نكتة بديعة” (CuddatSabirin JK000057 line 418).
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). About 4,600 word forms in 2–35 still use the site dictionary instead of their own glossary line (list: run addq_all.py → qmiss.txt).


Build note: build.py now prefers an exact match after stripping وَ/فَ over a tashkīl-stripped guess (stops وَلَمْ being read as وَلِمَ). Before publishing, run `PYTHONPATH=. python3 fz.py <chapter files>` style check for fuzzy matches and add exact lines (gl/i.txt) where the guess has a different meaning.