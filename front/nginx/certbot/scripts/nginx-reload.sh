#!/bin/sh

while :; do
  sleep 6h & wait ${!}
  echo "[$(date)] Mise à jour de Nginx..."
  nginx -s reload
  echo "[$(date)] Nginx à jour."
done &

exec nginx -g "daemon off;"