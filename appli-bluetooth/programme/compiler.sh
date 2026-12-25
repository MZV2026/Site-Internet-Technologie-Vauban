#!/bin/bash
# Refait programme-compile.js (programme déjà compilé, envoyé à la carte par la page). À relancer après chaque changement du .ino.
# Debian / Ubuntu : apt-get install gcc-avr avr-libc arduino-core-avr
set -e
ici=$(cd "$(dirname "$0")" && pwd); tmp=$(mktemp -d); C=/usr/share/arduino/hardware/arduino/avr; W=$C/libraries/Wire/src
F="-mmcu=atmega328p -DF_CPU=16000000L -DARDUINO=10819 -DARDUINO_AVR_UNO -DARDUINO_ARCH_AVR -Os -w -ffunction-sections -fdata-sections -flto -I$C/cores/arduino -I$C/variants/standard -I$W -I$W/utility"
(echo '#include <Arduino.h>'; cat "$ici/vauban_bluetooth.ino") > "$tmp/prog.cpp"
cd "$tmp"
for f in $C/cores/arduino/*.c $W/utility/*.c; do avr-gcc $F -std=gnu11 -ffat-lto-objects -c "$f" -o "$(basename "$f").o"; done
for f in $C/cores/arduino/*.cpp $W/*.cpp prog.cpp; do avr-g++ $F -std=gnu++11 -fno-exceptions -fno-threadsafe-statics -c "$f" -o "$(basename "$f").o"; done
for f in $C/cores/arduino/*.S; do avr-gcc $F -x assembler-with-cpp -c "$f" -o "$(basename "$f").o"; done
avr-gcc -Os -flto -fuse-linker-plugin -Wl,--gc-sections -mmcu=atmega328p *.o -o prog.elf -lm
avr-objcopy -O ihex -R .eeprom prog.elf prog.hex; avr-size prog.elf
{ echo "// Programme de l'appli Bluetooth déjà compilé pour ATmega328P (Uno). Fabriqué par programme/compiler.sh : ne pas modifier à la main."
  echo "// Source : programme/vauban_bluetooth.ino — sha256 $(sha256sum "$ici/vauban_bluetooth.ino" | cut -d' ' -f1)"
  echo 'window.BT_HEX=`'"$(tr -d '\r' < prog.hex)"'`;'; } > "$ici/../programme-compile.js"
cp prog.elf /tmp/appli-bt.elf; rm -rf "$tmp"
