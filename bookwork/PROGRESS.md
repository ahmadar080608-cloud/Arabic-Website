# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1 done (opening qāʿidah). Next: the faṣl on Sūrat Qāf.
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl 1–7. Next: faṣl 8.
- ʿUmdat al-Aḥkām (um): ḥadīth 1–18 (Ṭahārah to end of Bāb Dukhūl al-Khalāʾ). Next: Bāb al-Siwāk, ḥadīth 19.
- al-Dāʾ wa al-Dawāʾ (dd): dd-1 (the question; every illness has a cure; the Qurʾān is a cure). Next: the ruqyah of Abū Saʿīd (al-Fātiḥah).
- ʿUddat al-Ṣābirīn (us): opening praise + us-1. Next: “وَأَخْبَرَ عَنْ نَبِيِّهِ يُوسُفَ…”.
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). About 4,600 word forms in 2–35 still use the site dictionary instead of their own glossary line (list: run addq_all.py → qmiss.txt).
