#!/bin/bash

cd /usr/share/easy-rsa
read -s -p 'Enter CA Password: ' password; echo;

openssl rsa \
    -in /src/pki/private/ca.key \
    -passin pass:$password \
    -out pki/private/ca.key