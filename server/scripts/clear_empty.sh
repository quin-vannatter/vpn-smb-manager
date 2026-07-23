#!/bin/bash

sudo find "$1" -empty -type d -delete

sudo find "$1" \
  ! -type l ! -type d ! -lname '*' \
  \( ! \( \
      -iname "*.mp4"   -o -iname "*.mkv"   -o -iname "*.avi"   -o -iname "*.mov" \
   -o -iname "*.m4v"   -o -iname "*.webm"  -o -iname "*.flv"   -o -iname "*.wmv" \
   -o -iname "*.mpg"   -o -iname "*.mpeg"  -o -iname "*.3gp"   -o -iname "*.mts" \
   -o -iname "*.m2ts" \
      \
   -o -iname "*.srt"   -o -iname "*.idx"   -o -iname "*.sub"   -o -iname "*.smi" \
      \
   -o -iname "*.mp3"   -o -iname "*.flac"  -o -iname "*.aac"   -o -iname "*.m4a" \
   -o -iname "*.wav"   -o -iname "*.aiff"  -o -iname "*.alac"  -o -iname "*.ogg" \
   -o -iname "*.opus"  -o -iname "*.wma"   -o -iname "*.ape"   -o -iname "*.wv" \
      \
   -o -iname "*.m3u"   -o -iname "*.m3u8"  -o -iname "*.pls"   -o -iname "*.cue" \
      \
   -o -iname "*.webp"   -o -iname "*.part"
    \) -o -iname "*sample*" \
  \) \
  -delete
