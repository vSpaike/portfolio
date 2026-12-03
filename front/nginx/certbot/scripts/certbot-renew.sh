#!/bin/sh
trap exit TERM

while :; do
  echo "[$(date)] Vérification du renouvellement Certbot..."
  certbot renew
  echo "[$(date)] Certbot mis à jour."
  sleep 12h & wait ${!}
done