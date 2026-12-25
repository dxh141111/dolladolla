# ELYZAR - starter indipendente

Questa prima base sposta l'infrastruttura fuori da Meta AI. Include:
- server Node.js / Express;
- PostgreSQL;
- registrazione e login con password hashate;
- token di sessione a scadenza;
- endpoint di stato;
- schema iniziale per un registro contabile dei crediti demo.

## Requisiti
- Node.js 20+
- PostgreSQL 14+

## Avvio locale
1. Crea un database PostgreSQL chiamato `dolladolla`.
2. Esegui `db/schema.sql` sul database.
3. Copia `.env.example` in `.env`.
4. Inserisci `DATABASE_URL` e un `JWT_SECRET` casuale di almeno 32 caratteri.
5. Esegui `npm install`.
6. Esegui `npm start`.
7. Apri `http://localhost:3000`.

## API iniziali
- `GET /api/health`
- `POST /api/auth/register` con JSON `{ "username": "...", "password": "almeno-12-caratteri" }`
- `POST /api/auth/login` con lo stesso formato
- `GET /api/me` con header `Authorization: Bearer <token>`

## Stato e limiti
Il file HTML originale ricevuto è una demo client-side: saldo, bonus e risultati sono
modificabili dal browser e non sono sicuri né verificabili. Non collegare denaro reale.
Il prossimo passaggio è integrare la UI esistente con le API e spostare ogni calcolo
e modifica dei crediti sul server, con transazioni database e test.

Prima di qualsiasi uso con denaro reale servono verifiche legali, licenze e controlli
di conformità nel paese in cui il servizio viene offerto.

## App Android

Il progetto sorgente Android di ELYZAR è nella cartella `android-app/`. Leggi `android-app/README-ANDROID.md` per configurare l'URL HTTPS e generare l'APK con Android Studio. Non è incluso un APK già compilato.
