#!/bin/bash

# Install required components
sudo apt-get install npm openvpn bridge-utils ufw sqlite3 samba

# Copy the server.conf and up script to the VPN Server
sudo cp ./vpn-config/* /etc/openvpn/

# Start and enable the VPN
sudo service openvpn restart

# Install node dependencies
sudo npm install -g n
sudo n stable

# Create the database and install server
cd ./server
sqlite3 vpn-smb-manager.db < ./config/tables.sql
npm install

sudo npm install -g pm2
sudo npm install -g @angular/cli
sudo pm2 install pm2-logrotate

# Set up samba server conf
cd ..
sudo cp ./smb-config/* /etc/samba/

# Create bridge and eth interfaces to facilitate communication
sudo cp ./create-interfaces /etc/init.d/
sudo chmod +x /etc/init.d/create-interfaces
sudo update-rc.d create-interfaces defaults
sudo service create-interfaces start