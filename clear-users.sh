#!/bin/bash

for user in $(awk -F: '$3 >= 1000 && $3 < 65534 { print $1 }' /etc/passwd | grep -Ev "pi"); do
    sudo gpasswd -d pi $user
    sudo userdel -r $user
    sudo groupdel $user
done

for user in $(sudo pdbedit -L | grep -Eo "[a-z_]+" | grep -Ev "pi"); do
    sudo pdbedit -x -u $user
done