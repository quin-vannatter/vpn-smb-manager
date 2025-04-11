#/bin/bash

sudo rm -rf "$1";
sudo mkdir -p "$2";
sudo mv "$3" "$1" 2>/dev/null;