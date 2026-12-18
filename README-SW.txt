HANDENI OPEN SECONDARY SCHOOL WEBSITE
Starter project: public school website + admission form + protected admin dashboard.

MUHIMU:
- Hii ni toleo la mwanzo (starter) lenye ukurasa, fomu, Firebase connection na dashboard.
- Lazima ujaze Firebase Web App config kabla ya fomu/dashboard kufanya kazi.
- Lazima uweke Firestore Rules kama ilivyoelekezwa hapa chini.
- Usichapishe taarifa za siri za wanafunzi kwenye tovuti ya umma.

HATUA ZA KUANZA:
1. Fungua Firebase Console na uchague project yako ya Handeni Open Secondary School.
2. Nenda Project settings > General > Your apps > Add app (Web, alama </>).
3. Sajili jina la app, kisha nakili firebaseConfig inayoonyeshwa.
4. Fungua firebase-config.js na ubadilishe thamani zote za PASTE_... kwa config yako halisi.
5. Hakikisha Authentication > Sign-in method > Email/Password imewezeshwa.
6. Authentication > Users: tengeneza akaunti ya msimamizi (email na password).
7. Fungua firestore.rules; badilisha REPLACE_WITH_ADMIN_EMAIL kwa email hiyo hiyo ya admin.
8. Firebase Console > Firestore Database > Rules: bandika yaliyomo firestore.rules kisha Publish.
9. Hosting: Firebase Console > Hosting > Get started. Tumia Firebase CLI kwenye kompyuta au huduma ya deployment inayounga mkono static files.

MUUNDO:
- index.html: tovuti ya umma na fomu ya udahili.
- admin.html: ukurasa wa kuingia na dashboard.
- app.js / admin.js: JavaScript ya Firebase.
- firebase-config.js: sehemu ya kuweka config ya Firebase.
- firestore.rules: ruhusa za database.

USALAMA:
- Firebase web config si password; hata hivyo usiweke password ya admin ndani ya code.
- Ruhusa za admin zinategemea email iliyothibitishwa na Firebase Authentication.
- Firestore rules zinazuia wageni kusoma maombi. Admin pekee ndiye anaweza kusoma.
- Kwa uzalishaji halisi, ongeza App Check, ulinzi dhidi ya spam/rate limits, sera ya faragha na mchakato wa kuhifadhi/kufuta data.
- Taarifa za mawasiliano, picha, nembo, historia na matangazo halisi ya shule bado zinahitaji kuongezwa/kuthibitishwa.
