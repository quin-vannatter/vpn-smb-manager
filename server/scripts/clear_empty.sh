#!/bin/bash

sudo find "$1" -empty -type d -delete
sudo find "$1" ! -type l ! -type d ! -lname '*' \( ! \( -iname "*.mp4" -o -iname "*.mkv" -o -iname "*.avi" -o -iname "*.mov" -o -iname "*.m4v" -o -iname "*.webm" -o -iname "*.flv" -o -iname "*.wmv" -o -iname "*.mpg" -o -iname "*.mpeg" -o -iname "*.srt" -o -iname "*.idx" -o -iname "*.sub" -o -iname "*.smi" -o -iname "*.3gp" -o -iname "*.mts" -o -iname "*.m2ts" \) -o -iname "*sample*" \) -delete