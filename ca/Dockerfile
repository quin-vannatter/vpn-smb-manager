FROM debian:bookworm-slim

RUN apt update && \
    apt-get -y install easy-rsa

WORKDIR /usr/share/easy-rsa

RUN ./easyrsa init-pki

WORKDIR /src