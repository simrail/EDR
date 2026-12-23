FROM ghcr.io/project-osrm/osrm-backend:26.11-debian

RUN apt-get update && apt-get upgrade -y
RUN apt-get install wget make osmium-tool -y

WORKDIR /opt/host

COPY . /opt/host
RUN make all

EXPOSE 5000

CMD ["make", "serve"]
