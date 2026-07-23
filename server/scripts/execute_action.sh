#!/bin/bash

cd "$1";
cd "$2";

case "$3" in
    subtitles)
        for file in *; do
            sudo subtitles-downloader -f "$file" -l eng,ru;
        done
    ;;
esac
