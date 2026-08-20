@echo off
echo Starting Notes App Backend...

REM Set JAVA_HOME correctly for your system
set "JAVA_HOME=C:\Program Files\Java\jdk-25"

REM Start the backend in a new window
cd backend
start cmd /k ".\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run"

echo Waiting for backend to start (15 seconds)...
timeout /t 15 /nobreak

echo Opening Frontend...
cd ..\frontend
start index.html

echo Done! The app is now running.
