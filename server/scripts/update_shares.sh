#!/bin/bash


sudo mkdir -p /share/public
sudo mkdir -p /share/users/"$1"/private

sudo chmod 777 /share/public
sudo chmod 771 /share
sudo chmod 771 /share/users
sudo chmod 750 /share/users/"$1"
sudo chmod 777 /share/users/"$1"/private

sudo chown root.root /share/public
sudo chown root.root /share
sudo chown root.root /share/users
sudo chown root."$1" /share/users/"$1"
sudo chown root.root /share/users/"$1"/private

sudo rm /share/users/"$1"/public
sudo ln -s /share/public /share/users/"$1"/public
sudo chmod 777 /share/users/"$1"/public
