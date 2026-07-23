#!/bin/bash

# Re-add routes
ip route replace 10.7.0.0/24 dev tun0
ip route replace 10.8.0.0/24 dev br0

# Re-add forwarding rules
iptables -C FORWARD -s 10.7.0.0/24 -d 10.8.0.0/24 -j ACCEPT 2>/dev/null \
  || iptables -A FORWARD -s 10.7.0.0/24 -d 10.8.0.0/24 -j ACCEPT

iptables -C FORWARD -s 10.8.0.0/24 -d 10.7.0.0/24 -j ACCEPT 2>/dev/null \
  || iptables -A FORWARD -s 10.8.0.0/24 -d 10.7.0.0/24 -j ACCEPT

ip link set "$dev" txqueuelen 5000
