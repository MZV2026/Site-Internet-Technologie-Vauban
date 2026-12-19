#!/bin/sh
# faux arduino-cli : compile --fqbn F --output-dir OUT DIR
OUT="$5"; DIR="$6"
if grep -q "ERREUR" "$DIR/programme.ino"; then echo "$DIR/programme.ino:3:1: error: 'foo' was not declared in this scope" >&2; exit 1; fi
mkdir -p "$OUT"; printf ':100000000C945C000C946E000C946E000C946E00CA\n:00000001FF\n' > "$OUT/programme.ino.hex"
echo "Sketch uses 924 bytes (2%) of program storage space. Maximum is 32256 bytes."
