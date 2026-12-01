# NATEIVA School Game — family sync service (OVH)

Stores each family's progress blob under a FAMILY SYNC CODE so the same children keep
one progress across devices. No accounts, no passwords, no e-mails on this server —
the 10-character code (generated in the game's Parent Space) is the only key.
Figures: blob cap 200 KB (a full 6-child family save is ~30–60 KB); rate limit
120 requests per 10 minutes per IP (a device syncs at most once a minute).

## Install on the VPS (one time, as ubuntu@vps-6964d2a4.vps.ovh.us)

    sudo mkdir -p /opt/nateiva-school-game && sudo chown ubuntu /opt/nateiva-school-game
    cd /opt/nateiva-school-game && git clone https://github.com/meteilhip/Nateiva-School-Game.git repo || (cd repo && git pull)
    cd repo/ovh-sync && docker compose up -d --build

## Caddy route (add inside the existing vps-6964d2a4.vps.ovh.us site block)

    handle_path /school-game-sync/* {
        reverse_proxy 127.0.0.1:8092
    }

Then: `curl https://vps-6964d2a4.vps.ovh.us/school-game-sync/healthz` → `{"ok":true,...}`
The game detects the endpoint automatically; no client change is needed to activate.

## Auto-redeploy
The gated GitHub workflow (`.github/workflows/deploy-ovh.yml`) refreshes the service on
each push to main once the `OVH_SSH_*` repository secrets are configured.
