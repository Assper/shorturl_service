#!/bin/bash

docker run --rm -i \
  -e K6_PROMETHEUS_RW_SERVER_URL=http://host.docker.internal:9999/api/v1/metrics/write \
  -v $PWD/test/stress/get-url.stress.spec.js:/get-url.stress.spec.js \
  grafana/k6 run -o experimental-prometheus-rw /get-url.stress.spec.js
