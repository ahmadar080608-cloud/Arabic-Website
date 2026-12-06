# Book pipeline (public-domain books only)

Sources: OpenITI (github.com/OpenITI) — 0600AH (Ibn al-Jawzī, al-Maqdisī) and 0775AH (Ibn al-Qayyim).
Each chapter file (fw/, sk/, um/, dd/, us/) is typed and fully vowelled by hand from those texts; misprints corrected, modern editors' notes left out.
Glossary lines live in gl/*.txt as `word|meaning|root|form`.

Build: run `node unlock.js <password>` (writes out/*.json for the locked books, used as the word pool),
then `python3 build.py` (writes out/<book>.json and missing.txt — must be 0 before publishing).
Publish: `node ../tools/lock_books.js <password> out/{qiraa-rashida,qisas-nabiyyin,jawami-akhbar,tafsir-saadi,fadl-ilm-salaf,fawaid,sayd-khatir,da-wa-dawa,uddat-sabirin}.json`
ʿUmdat al-Aḥkām is NOT locked: it is written to ../umdah.js (Ḥadīth tab).

## Where each book stands (next = where to continue)
- al-Fawāʾid (fw): fw-1, fw-2 (Sūrat Qāf part 1, to “…لِعَبْدٍ مُنِيبٍ إِلَى اللهِ بِقَلْبِهِ وَجَوَارِحِهِ”). Next: “ثم دعاهم إلى التفكر في مادة أرزاقهم”.
- Ṣayd al-Khāṭir (sk): introduction + fuṣūl 1–11. Next: faṣl 12 (من أحب تصفية الأحوال) — note its weak ḥadīth.
- ʿUmdat al-Aḥkām (um): ḥadīth 1–24 (to end of Bāb al-Masḥ ʿalā al-Khuffayn). Next: Bāb fī al-Madhy, ḥadīth 25.
- al-Dāʾ wa al-Dawāʾ (dd): dd-1, dd-2 (to Abū Dharr: “يكفي من الدعاء مع البر…”). Next: “فصل: والدعاء من أنفع الأدوية”.
- ʿUddat al-Ṣābirīn (us): us-0, us-1, us-2 (to “…وَاللَّهُ ذُو الْفَضْلِ الْعَظِيمِ”). Next: “فصل: ولما كان الإيمان نصفين”.
- Qurʾān: all 114 sūrahs; sūrahs 2–35 from Tanzil (verbatim). About 4,600 word forms in 2–35 still use the site dictionary instead of their own glossary line (list: run addq_all.py → qmiss.txt).
