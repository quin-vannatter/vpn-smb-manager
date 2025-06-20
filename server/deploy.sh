#/bin/bash

cd ../client
npm run build
cd ../server

ID=$(sudo pm2 status | grep "vpn-smb-manager" | grep -Eo "^│[[:space:]][0-9]+" | grep -Eo "[0-9]+")
sudo pm2 delete $ID
sudo pm2 start --name vpn-smb-manager node -- index.js $1
sudo pm2 save
