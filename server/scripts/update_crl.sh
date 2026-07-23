#!/bin/bash
docker exec ca /bin/bash update_crl.sh
docker cp ca:/usr/share/easy-rsa/pki/crl.pem /tmp/
sudo mv /tmp/crl.pem /etc/openvpn/
sudo systemctl restart openvpn.service
