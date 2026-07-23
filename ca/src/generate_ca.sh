#!/bin/bash

cd /usr/share/easy-rsa
./easyrsa build-ca nopass;
read -s -p 'Enter CA Password: ' password; echo;
openssl rsa -aes256 \
    -in pki/private/ca.key \
    -out pki/private/ca.key \
    -passout pass:$password;

rm -r /src/pki
mv pki /src/pki