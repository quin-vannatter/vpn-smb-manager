#!/bin/bash

sudo userdel -r "$1"
sudo smbpasswd -x "$1"