#!/bin/bash
# Refait vaublocks/vaublocks-pont-programme.js (programme pont déjà compilé, envoyé à la carte par le site).
# À relancer après CHAQUE changement de vaublocks_pont.ino, puis changer le « ?v= » dans vaublocks/index.html.
# Debian / Ubuntu : apt-get install gcc-avr avr-libc arduino-core-avr — puis : bash vaublocks/pont/compiler-pont.sh
set -e
ici=$(cd "$(dirname "$0")" && pwd); tmp=$(mktemp -d); C=/usr/share/arduino/hardware/arduino/avr
F="-mmcu=atmega328p -DF_CPU=16000000L -DARDUINO=10819 -DARDUINO_AVR_UNO -DARDUINO_ARCH_AVR -Os -w -ffunction-sections -fdata-sections -flto -I$C/cores/arduino -I$C/variants/standard"
(echo '#include <Arduino.h>'; echo 'void ordre(const char *s);'; cat "$ici/vaublocks_pont.ino") > "$tmp/pont.cpp"
cd "$tmp"
for f in $C/cores/arduino/*.c; do avr-gcc $F -std=gnu11 -ffat-lto-objects -c "$f" -o "$(basename "$f").o"; done
for f in $C/cores/arduino/*.cpp pont.cpp; do avr-g++ $F -std=gnu++11 -fno-exceptions -fno-threadsafe-statics -c "$f" -o "$(basename "$f").o"; done
for f in $C/cores/arduino/*.S; do avr-gcc $F -x assembler-with-cpp -c "$f" -o "$(basename "$f").o"; done
avr-gcc -Os -flto -fuse-linker-plugin -Wl,--gc-sections -mmcu=atmega328p *.o -o pont.elf -lm
avr-objcopy -O ihex -R .eeprom pont.elf pont.hex; avr-size pont.elf
{ echo "// VAUBLOCKS — programme pont déjà compilé pour ATmega328P (Uno, Nano). Fichier fabriqué par pont/compiler-pont.sh : ne pas modifier à la main."
  echo "// Source : pont/vaublocks_pont.ino — sha256 $(sha256sum "$ici/vaublocks_pont.ino" | cut -d' ' -f1)"
  echo 'window.VB_PONT_HEX=`'"$(tr -d '\r' < pont.hex)"'`;'; } > "$ici/../vaublocks-pont-programme.js"
cp pont.elf /tmp/pont-essai.elf; rm -rf "$tmp"
