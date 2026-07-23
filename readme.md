# Setup Instructions

## Server Setup
- Run `create-server.sh` script

## Firewall Configuration
- Update `/etc/default/ufw` line `DEFAULT_FORWARD_POLICY` from `DROP` to `ACCEPT`

- Create rules for the following using the following command `sudo ufw allow proto <tcp/udp> from <ip/any> to <outgoing> port <port>`

```
To                         Action      From
--                         ------      ----
10.8.0.0/24 1:65535/tcp    ALLOW       10.8.0.0/24
10.8.0.0/24 1:65535/udp    ALLOW       10.8.0.0/24
10.7.0.0/24 1:65535/tcp    ALLOW       10.7.0.0/24
10.7.0.0/24 1:65535/udp    ALLOW       10.7.0.0/24
[SERVER IP] 9443,8443/tcp  ALLOW       Anywhere
[SERVER IP] 80,443/tcp     ALLOW       Anywhere

[CA IP]     22            ALLOW OUT   [SERVER IP]
```
- Note that when you need to do things on the server that involve the internet, you should do `sudo ufw disable`.

## HTTPS Certificates
- Use `certbot` to keep https certificates up to date. Use the standalone server settings.
- The command is pretty straight forwards. Ensure the domain is pointing to the public IP address you're using

## Running the Server
- Within `/server` run `npm start -- example.org` (example.org being the domain the server is running from). Also, this script assumes you're sshing into the server machine. It
determines the host IP based on $SSH_CLIENT. See `start.sh`.

## Deploying the Server
- Within `/server` run `npm run deploy -- example.org` (example.org being the domain the server is running from).

## Hard Drives
- Mount 1 drive `/share`. If multiple drives wanted, use an lvm.
```
UUID=f65ea3bb-2c67-4cf1-b65e-23044f7c3ffe /share ext4 defaults,nofail 0 2
```

## Database
- Running reset-database.sh will delete and create the database. Use it to refresh data. However any unix/smb/vpn users won't be deleted this way.
