@echo off
chcp 65001 >nul
title Serveur de compilation VAUBLOCKS (essai sur ce PC)
rem  VAUBLOCKS - serveur de compilation lance sur CE PC, pour essayer le bouton « Televerser » avant
rem  l'installation sur le serveur du lycee. Il faut : l'IDE Arduino 2 (deja utilise) et Python 3.
rem  Ensuite, dans VAUBLOCKS > Pour le professeur, adresse du serveur : http://localhost:8080
cd /d "%~dp0"

rem 1. arduino-cli fourni avec l'IDE Arduino 2 (memes cartes et memes bibliotheques que l'IDE)
set "CLI="
for %%D in ("%LOCALAPPDATA%\Programs\Arduino IDE" "%ProgramFiles%\Arduino IDE" "%ProgramFiles(x86)%\Arduino IDE") do (
  if exist "%%~D\resources\app\lib\backend\resources\arduino-cli.exe" set "CLI=%%~D\resources\app\lib\backend\resources\arduino-cli.exe"
)
where arduino-cli >nul 2>nul && if not defined CLI set "CLI=arduino-cli"
if not defined CLI (
  echo [!] arduino-cli introuvable : installe l'IDE Arduino 2 ^(https://www.arduino.cc/en/software^) puis relance.
  pause & exit /b 1
)
echo arduino-cli : %CLI%

rem 2. Python 3
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY where python >nul 2>nul && set "PY=python"
if not defined PY (
  echo [!] Python 3 introuvable : installe-le ^(Microsoft Store « Python 3.12 » ou https://www.python.org^) puis relance.
  pause & exit /b 1
)

rem 3. programme du serveur (telecharge depuis le site s'il n'est pas a cote de ce fichier)
if not exist serveur.py (
  echo Telechargement de serveur.py...
  powershell -NoProfile -Command "Invoke-WebRequest -UseBasicParsing https://mzv2026.github.io/Site-Internet-Technologie-Vauban/vaublocks/serveur-compilation/serveur.py -OutFile serveur.py"
)
if not exist serveur.py ( echo [!] serveur.py introuvable. & pause & exit /b 1 )

rem 4. carte Arduino AVR et bibliotheques Grove (sans effet si elles sont deja installees)
"%CLI%" core install arduino:avr
for %%L in ("Servo" "Grove Ultrasonic Ranger" "Grove 4-Digit Display" "Grove - Motor Driver TB6612FNG" "Grove - LCD RGB Backlight" "Grove Temperature And Humidity Sensor" "Adafruit NeoPixel") do "%CLI%" lib install %%L

rem 5. lancement (laisser cette fenetre ouverte pendant les essais ; la fermer arrete le serveur)
set "VB_ARDUINO_CLI=%CLI%"
set "VB_ORIGINES=https://mzv2026.github.io,http://localhost,http://127.0.0.1"
echo.
echo  Serveur pret. Dans VAUBLOCKS ^> Pour le professeur : http://localhost:8080
echo  Laisse cette fenetre ouverte pendant les essais.
echo.
%PY% serveur.py
pause
