#!/bin/bash

cd /usr/share/easy-rsa
./easyrsa --batch build-server-full server nopass
./easyrsa gen-dh
cp /usr/share/easy-rsa/pki/private/server.key /tmp/