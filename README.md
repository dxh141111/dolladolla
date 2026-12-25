# ELYZAR — base tecnica indipendente

Questa cartella è una base di sviluppo rebrandizzata. Non è un prodotto pronto per il pubblico e non abilita gioco con denaro reale.

## Contenuto
- Server Node.js / Express con registrazione e login demo.
- PostgreSQL e registro contabile iniziale per crediti esclusivamente virtuali.
- Landing page ELYZAR e logo ufficiale fornito, serviti dalla cartella `public`.
- Progetto Android WebView di partenza, con identificativo `com.dolladolla.app`.

## Avvio server
1. Installare Node.js 20+ e PostgreSQL 14+.
2. Creare il database `elyzar` ed eseguire `db/schema.sql`.
3. Copiare `.env.example` in `.env`; impostare `DATABASE_URL` e un `JWT_SECRET` casuale di almeno 32 caratteri.
4. Eseguire `npm install` e `npm start`.
5. Aprire `http://localhost:3000`.

## API presenti
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/me`

## Test

Eseguire `npm test` per verificare la pagina iniziale e il logo serviti dal server.

## Lavoro ancora necessario
- Collegare frontend completo alle API; questa landing page è soltanto una schermata provvisoria.
- Realizzare pannello Admin con ruoli, audit log, protezioni e test. Nessun pannello Admin completo è incluso in questo archivio.
- Completare test automatici, gestione errori, recupero password, verifica email, sessioni sicure, backup, monitoraggio e hardening.
- Configurare hosting, dominio, PostgreSQL gestito, HTTPS, segreti e deploy.
- Verificare licenze, normativa e requisiti di conformità con professionisti nei paesi in cui il servizio sarà offerto prima di qualsiasi funzione di gioco o denaro reale.

## Android
Aprire `android-app` con Android Studio. Il progetto è uno scheletro WebView: verificare la configurazione Gradle e il package, impostare l'URL HTTPS definitivo e completare test e firma prima di generare un APK/AAB.

## Importante
I crediti sono solo demo. Non integrare depositi, prelievi, pagamenti o puntate reali in assenza delle autorizzazioni e delle verifiche legali necessarie.


## Deploy su Vercel

La pagina statica è nella cartella `public`; la funzione serverless `api/[...path].js` esporta la stessa applicazione Express usata in locale. Impostare `JWT_SECRET` come variabile d'ambiente Vercel (almeno 32 caratteri casuali) e `DATABASE_URL` con una connessione PostgreSQL valida. Non inserire segreti nei file del repository. Dopo il caricamento dei file, eseguire un nuovo deployment.

La build è una base dimostrativa: non implementa giochi attivi, depositi, prelievi o gioco con denaro reale.
