# Builds the upstream GCS proxy (the backend/gcs-proxy submodule) on a
# supported Debian release. The upstream Dockerfile uses Debian bullseye,
# whose security packages are no longer served by deb.debian.org, so its
# apt-get step fails. Apart from the base images, this file matches the
# upstream Dockerfile at 2bee0b.
#
# Build context: the submodule directory, e.g.
#   docker build -f backend/gcs-proxy.Dockerfile backend/gcs-proxy

FROM golang:1.27-trixie@sha256:430985542100b871e108ccc00e8dcc5eef08ca14ee5825e98ebf563d8ffec4ee AS builder

WORKDIR /app

# Download the dependencies first so Docker can cache them.
COPY go.mod go.sum ./
RUN go mod download

COPY . .

RUN go build -mod=readonly -v -o /bin/server cmd/gcs-proxy/main.go

FROM debian:trixie-slim@sha256:8aa5a7bf5a1955bddbe7d74fcdd0b91ab30e74362a8b73af672b0481b35b44a0
RUN set -x && apt-get update && DEBIAN_FRONTEND=noninteractive apt-get install -y \
    ca-certificates && \
    rm -rf /var/lib/apt/lists/*

COPY --from=builder /bin/server /server

CMD ["/server"]
