#/bin/bash

APP_NAME="vpn-smb-manager"

cd ../client
npm run build
cd ../server

ID=$(sudo pm2 status | grep "$APP_NAME" | grep -Eo "^│[[:space:]][0-9]+" | grep -Eo "[0-9]+")
sudo pm2 delete $ID

sudo pm2 start --name "$APP_NAME" node -- index.js $1
sudo pm2 save
