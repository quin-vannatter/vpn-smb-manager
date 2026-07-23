#!/bin/bash

docker exec ca /bin/bash revoke_certificate.sh "$2"
"$1"/scripts/update_crl.sh
rm "$1"/keys/"$2"*
