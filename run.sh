#!/bin/bash
# Make sure to run `chmod +x run.sh` to make this script executable

if [ -z "$1" ]; then
  echo "Usage: ./run.sh <path_to_bibtex_file>"
  exit 1
fi

node src/index.js "$1"