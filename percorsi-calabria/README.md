# Percorsi Natura Calabria

Sito statico con la guida ai percorsi naturalistici ed escursionistici della Calabria, organizzata **provincia per provincia**. Nessuna build necessaria: HTML/CSS/JS puri in `index.html`, `style.css`, `app.js`, `trails-data.js`, `icons.js`.

Grafica: palette terracotta/verde-teal (ispirata a montagna e mare calabresi), font Fraunces (titoli) + Inter (testo) caricati da Google Fonts, icone SVG inline per zone e attività (nessuna dipendenza esterna oltre ai font).

Stato del contenuto per provincia:

| Provincia         | Stato       |
|-------------------|-------------|
| Catanzaro         | ✅ attivo (18 percorsi) |
| Cosenza           | ✅ attivo (18 percorsi) |
| Crotone           | ⏳ in arrivo |
| Reggio Calabria   | ⏳ in arrivo |
| Vibo Valentia     | ⏳ in arrivo |

Per aggiungere una nuova provincia: aggiungi le voci in `TRAILS` in `trails-data.js` con il relativo `provincia` (chiave di `PROVINCE`), e imposta `stato: 'attivo'` per quella provincia in `PROVINCE`. La UI (tab provincia, filtri per zona e attività, ricerca) è già pronta a gestirle senza altre modifiche.

Ogni percorso include anche un campo `attivita` (array di chiavi di `ACTIVITY_LABELS`: trekking, famiglie, birdwatching, torrentismo, mountain bike, speleologia, benessere) usato dal filtro "Attività" e dai badge sulle card. Oltre agli itinerari più noti, per ogni provincia sono inclusi anche percorsi meno conosciuti ma degni di nota (es. Monte Reventino e le Gole del Torrente Alli per Catanzaro, Cozzo del Pellegrino e le Grotte di Sant'Angelo per Cosenza).

## Anteprima locale

Apri `index.html` in un browser, oppure servi la cartella con un server statico qualsiasi, ad esempio:

```bash
cd percorsi-calabria
python3 -m http.server 8080
```

## Deploy automatico su Hetzner

Il workflow `.github/workflows/deploy-percorsi-calabria.yml` sincronizza questa cartella verso un server Hetzner via `rsync` su SSH a ogni push su `main` che tocca `percorsi-calabria/`.

### 1. Prepara il server Hetzner

Sul server (es. Ubuntu su Hetzner Cloud):

```bash
sudo apt update && sudo apt install -y nginx
sudo mkdir -p /var/www/percorsi-calabria
sudo chown -R deploy:deploy /var/www/percorsi-calabria
```

Configura un virtual host Nginx, ad esempio `/etc/nginx/sites-available/percorsi-calabria`:

```nginx
server {
  listen 80;
  server_name percorsicalabria.it www.percorsicalabria.it;
  root /var/www/percorsi-calabria;
  index index.html;

  location / {
    try_files $uri $uri/ =404;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/percorsi-calabria /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Per HTTPS, dopo aver puntato il DNS al server: `sudo certbot --nginx -d percorsicalabria.it -d www.percorsicalabria.it`.

### 2. Crea un utente di deploy con chiave SSH dedicata

```bash
ssh-keygen -t ed25519 -f deploy_key -C "github-actions-deploy" -N ""
# Copia il contenuto di deploy_key.pub in ~/.ssh/authorized_keys dell'utente di deploy sul server
```

### 3. Aggiungi i secrets su GitHub

In **Settings → Secrets and variables → Actions** del repository, crea:

| Secret               | Valore                                                       |
|----------------------|---------------------------------------------------------------|
| `HETZNER_HOST`       | IP o dominio del server Hetzner                                |
| `HETZNER_USER`       | utente SSH di deploy (es. `deploy`)                            |
| `HETZNER_SSH_KEY`    | chiave privata generata sopra (`deploy_key`, contenuto intero) |
| `HETZNER_TARGET_DIR` | cartella di destinazione, es. `/var/www/percorsi-calabria`     |
| `HETZNER_PORT`       | opzionale, porta SSH se diversa da 22                          |

Al primo push su `main` che modifica `percorsi-calabria/`, il workflow effettuerà il deploy automaticamente. Puoi anche lanciarlo manualmente da **Actions → Deploy Percorsi Natura Calabria → Run workflow**.
