# Vlog IT

Aplicație web full-stack dezvoltată pentru proba tehnică IT, prin care utilizatorii își pot crea un cont, pot încărca vlog-uri video, pot căuta și filtra postările după tag-uri și pot interacționa cu videoclipurile (vizualizări, comentarii, like-uri).

---

## Tehnologii folosite

### Frontend
- **React (v19) & Vite** – construirea interfeței pe bază de componente și gestionarea stării aplicației (`useState`, `useEffect`).
- **CSS3** – stilizare custom dedicată fiecărei pagini și componente (`HomeLog`, `HomeNelog`, `login`, `SignUp`, `profile`, `add_video`, `SearchPage`, `navbar`).
- **Fetch API & LocalStorage** – comunicarea cu serverul prin HTTP și păstrarea token-ului JWT / a sesiunii utilizatorului în browser.

### Backend
- **Node.js & Express** – server REST API pentru gestionarea rutelor de autentificare (`/api/auth`) și a vlog-urilor (`/api/videos`).
- **MongoDB & Mongoose** – bază de date NoSQL în care sunt stocate colecțiile `User` (nume complet, telefon, email, parolă criptată, avatar, abonați) și `Video` (titlu, descriere, tag-uri, URL video, vizualizări, like-uri, comentarii, referință către autor).
- **JWT (jsonwebtoken) & bcryptjs** – criptarea parolelor la înregistrare și autentificarea/autorizarea cererilor printr-un middleware `protect` (valabilitate token: 7 zile).
- **Multer** – gestionarea upload-ului de fișiere video direct pe server (stocate local în folderul `/uploads` și servite static).
- **CORS & dotenv** – configurarea variabilelor de mediu și permiterea cererilor între frontend și backend.

---

## Structura proiectului

- `frontend/src/pages/`:
  - `homepage_nelogat` (`HomeNelog.jsx`) & `homepage_logat` (`HomeLog.jsx`) – pagini principale adaptate în funcție de starea de autentificare.
  - `navbar` (`navbar.jsx`) – bară de navigare stateful.
  - `sign_up` (`SignUp.jsx`) & `log_in` (`login.jsx`, `forgot.jsx`) – formulare de înregistrare, autentificare și recuperare parolă.
  - `profile` (`profile.jsx`) – afișarea și editarea datelor personale și lista vlog-urilor proprii.
  - `add` (`add_video.jsx`) – formular/modal pentru încărcarea unui vlog nou (fișier video, titlu, descriere, tag-uri).
  - `search` (`SearchPage.jsx`) & `video` – căutarea, filtrarea și vizualizarea videoclipurilor.
- `backend/`:
  - `server.js` – inițializarea serverului Express, conectarea la MongoDB, configurarea folderului static `uploads` și montarea rutelor.
  - `models/User.js` & `models/Video.js` – schemele Mongoose pentru utilizatori și videoclipuri.
  - `routes/authRoutes.js` – endpoint-uri pentru register, login, preluare și actualizare profil.
  - `routes/videoRoutes.js` – endpoint-uri pentru upload video, listare/căutare/filtrare, incrementare vizualizări, comentarii și ștergere vlog.
  - `middleware/authMiddleware.js` – verificarea token-ului JWT pentru rutele protejate.

---

Task-uri și funcționalități implementate
Task-uri de bază
Homepage (Logat & Nelogat): Interfață diferită în funcție de autentificare (HomeNelog vs HomeLog), cu design responsive.

Navbar Stateful: Afișează opțiuni diferite pentru utilizatorii nelogați față de cei autentificați și permite navigarea rapidă între pagini.

Register & Login: Validarea câmpurilor pe backend (verificare email duplicat, confirmare parolă), criptarea parolei cu bcryptjs și generarea unui token JWT salvat în browser pentru persistența sesiunii.

Autorizare (Middleware protect): Protejarea rutelor care necesită cont (profil, postare vlog, adăugare comentariu, ștergere vlog). Ștergerea unui videoclip (DELETE /api/videos/:id) verifică explicit dacă utilizatorul logat este autorul postării.

Pagina de Profil: Preluarea datelor utilizatorului (GET /api/auth/me) și a vlog-urilor postate de acesta (GET /api/videos/my), plus posibilitatea de a-și actualiza numele și numărul de telefon (PUT /api/auth/me).

Adăugare Vlog: Formular prin care utilizatorul încarcă un fișier video, adaugă titlu, descriere și tag-uri(POST /api/videos).

Căutare, Filtrare și Sortare (SearchPage): Căutare după titlu ($regex), filtrare după tag-uri ($in) și sortare după cele mai recente sau după numărul de vizualizări (views).

Vizualizări & Comentarii: Incrementarea automată a vizualizărilor (PATCH /api/videos/:id/view) și posibilitatea utilizatorilor logați de a lăsa comentarii la videoclipuri (POST /api/videos/:id/comment).

## Opinia mea
Pentru mine proba a fost foarte interesantă, dar și un pic dificilă. Mi-a oferit ocazia să învăț ce înseamnă să creezi un site funcțional de la zero și câte lucruri se pot strica prin adăugarea unei singure linii noi de cod. Am întâmpinat dificultăți la aranjarea elementelor pe pagină, încadrarea și vizibilitatea lor. Cu toate acestea, am lucrat cu plăcere la proiect și mi-am dat seama cât de mult îmi place dezvoltarea web.
