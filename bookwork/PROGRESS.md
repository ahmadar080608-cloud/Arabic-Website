# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 to fw-23 (… fw-23 pleasure follows love; the two confinements; taqwā sayings; the bridge in two steps). Next: “صاح بالصحابة واعظ: اقترب للناس حسابهم” (JK000060 line 1057).
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl to sk-30 (… Jihād al-Hawā; Ḥujub al-ʿAysh; Min Shaṭaḥāt al-Taṣawwuf). Left out with a note: “Dawr al-Marʾah” (before sk-27’s second faṣl) and “al-Shahawāt Muhlikah” (after sk-30). Next: the faṣl after al-Shahawāt Muhlikah (SaydKhatir JK010547, after line 1150 — find its end).
- ʿUmdat al-Aḥkām (um): COMPLETE — all 423 ḥadīth (um-1 to um-70). SOURCE: Ṣughrā file Sham19Y0017103 (cleaned copy: run the snippet to make /tmp/um.txt).
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-13 (to “wa rubba maghrūrin bi-sitri Allāhi ʿalayhi wa huwa lā yaʿlam”). Next: faṣl “وأعظم الخلق غرورا من اغتر بالدنيا” (DaWaDawa JK000062 line 669).
- ʿUddat al-Ṣābirīn (us): us-0 to us-13 (reasons 8–12, to “ḥattā yataṣaffā”). The OpenITI file has a missing page after line 757 and garbled line-ends to 825, so us-13 ends with a note. Next: Bāb 10 “في انقسام الصبر إلى محمود ومذموم” (CuddatSabirin JK000057 line 826).
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). Every word form in 2–35 has its own glossary line (built from the Quranic Arabic Corpus + bookwork/quran/qlem meanings; see bookwork/quran).


Build note: build.py now prefers an exact match after stripping وَ/فَ over a tashkīl-stripped guess (stops وَلَمْ being read as وَلِمَ). Before publishing, run `PYTHONPATH=. python3 fz.py <chapter files>` style check for fuzzy matches and add exact lines (gl/i.txt) where the guess has a different meaning.