#!/bin/bash

cd /usr/share/easy-rsa
rm pki/issued/$1.crt
rm pki/private/$1.key
rm pki/reqs/$1.req
EASYRSA_BATCH=1 ./easyrsa build-client-full $1 nopass

cp pki/private/$1.key /tmp/