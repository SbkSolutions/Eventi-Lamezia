# Percorsi Natura Catanzaro

Sito statico con la guida ai percorsi naturalistici ed escursionistici della provincia di Catanzaro (Valli Cupe, Sila Piccola, aree urbane/collinari, costa Ionica). Nessuna build necessaria: HTML/CSS/JS puri in `index.html`, `style.css`, `app.js`, `trails-data.js`.

## Anteprima locale

Apri `index.html` in un browser, oppure servi la cartella con un server statico qualsiasi, ad esempio:

```bash
cd percorsi-catanzaro
python3 -m http.server 8080
```

## Deploy automatico su Hetzner

Il workflow `.github/workflows/deploy-percorsi-catanzaro.yml` sincronizza questa cartella verso un server Hetzner via `rsync` su SSH a ogni push su `main` che tocca `percorsi-catanzaro/`.

### 1. Prepara il server Hetzner

Sul server (es. Ubuntu su Hetzner Cloud):

```bash
sudo apt update && sudo apt install -y nginx
sudo mkdir -p /var/www/percorsi-catanzaro
sudo chown -R deploy:deploy /var/www/percorsi-catanzaro
```

Configura un virtual host Nginx, ad esempio `/etc/nginx/sites-available/percorsi-catanzaro`:

```nginx
server {
  listen 80;
  server_name percorsicatanzaro.it www.percorsicatanzaro.it;
  root /var/www/percorsi-catanzaro;
  index index.html;

  location / {
    try_files $uri $uri/ =404;
  }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/percorsi-catanzaro /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Per HTTPS, dopo aver puntato il DNS al server: `sudo certbot --nginx -d percorsicatanzaro.it -d www.percorsicatanzaro.it`.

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
| `HETZNER_TARGET_DIR` | cartella di destinazione, es. `/var/www/percorsi-catanzaro`    |
| `HETZNER_PORT`       | opzionale, porta SSH se diversa da 22                          |

Al primo push su `main` che modifica `percorsi-catanzaro/`, il workflow effettuerà il deploy automaticamente. Puoi anche lanciarlo manualmente da **Actions → Deploy Percorsi Natura Catanzaro → Run workflow**.
