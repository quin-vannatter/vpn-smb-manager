#!/bin/bash

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
awk '/case/, /esac/ { if ($1 ~ /^[^\*]*\)$/) print $1 }' $DIR/execute_action.sh | grep -Eo "[^\)]+"