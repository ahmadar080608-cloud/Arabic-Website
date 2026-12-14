# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 to fw-20 (… dawlat al-bidaʿ; “buy yourself today”; the overloaded traveller). Next: JK000060 line 942 (“هل السائق العجلان يملك أمره” — verse; then “من تلمح حلاوة العافية”).
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl to sk-27 (… al-Taslīm lil-Ḥikmah al-ʿUlyā; Ḥalāwat al-Ṭāʿah wa Shuʾm al-Maʿṣiyah; the faṣl “Dawr al-Marʾah” on marriage/bodily fluids left out with a note). Next: “فصل بين السر والعلانية” (SaydKhatir JK010547 line 957).
- ʿUmdat al-Aḥkām (um): COMPLETE — all 423 ḥadīth (um-1 to um-70). SOURCE: Ṣughrā file Sham19Y0017103 (cleaned copy: run the snippet to make /tmp/um.txt).
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 to dd-10 (to the ḥadīth of Buraydah, “ayyuhā al-nās utītum”). Next: Jābir in Muslim “كل ما أسكر حرام … طينة الخبال” (DaWaDawa JK000062 line 550).
- ʿUddat al-Ṣābirīn (us): us-0 to us-10 (Bāb 9 to “ṣalawātu Allāhi wa salāmuhu ʿalayhim ajmaʿīn”). Next: “فإن قيل أي أنواع الصبر الثلاثة أكمل” (CuddatSabirin JK000057 line 645).
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). Every word form in 2–35 has its own glossary line (built from the Quranic Arabic Corpus + bookwork/quran/qlem meanings; see bookwork/quran).


Build note: build.py now prefers an exact match after stripping وَ/فَ over a tashkīl-stripped guess (stops وَلَمْ being read as وَلِمَ). Before publishing, run `PYTHONPATH=. python3 fz.py <chapter files>` style check for fuzzy matches and add exact lines (gl/i.txt) where the guess has a different meaning.