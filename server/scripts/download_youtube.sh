#!/bin/bash

cd "$1";

file=$(yt-dlp --retries 100 --retry-sleep 3 --print after_move:filepath -x --audio-format mp3 --embed-thumbnail --add-metadata -o "%(title)s.%(ext)s" "$2")
chmod 777 "$file"
sleep 1
