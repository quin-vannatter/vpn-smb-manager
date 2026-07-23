#!/bin/bash

if [ -z "$3" ]; then
    docker exec ca /bin/bash create_certificate_nopass.sh "$2"
else
    docker exec ca /bin/bash create_certificate.sh "$2" "$3"
fi
mkdir -p "$1"/keys/

docker cp ca:/usr/share/easy-rsa/pki/issued/"$2".crt "$1"/keys/
docker cp ca:/tmp/"$2".key "$1"/keys/
docker exec ca /bin/bash -c "rm -r /tmp/*"