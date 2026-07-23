#!/bin/bash

echo $(df /share | tail -1 | awk '{print $2}') $(df /share | tail -1 | awk '{print $4}')