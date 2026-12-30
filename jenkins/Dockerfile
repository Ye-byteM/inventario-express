FROM jenkins/jenkins:lts-jdk21
USER root
RUN apt-get update && apt-get install -y libatomic1 && rm -rf /var/lib/apt/lists/*
COPY --from=node:24-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:24-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm
COPY --from=docker:cli /usr/local/bin/docker /usr/local/bin/docker
# Se ejecuta como root para usar el socket de Docker: solo para laboratorio local
