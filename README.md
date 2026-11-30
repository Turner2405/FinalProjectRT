# Final Year Project - L00183767

## Student Details
Name: Ryan Turner

Student Number: L00183767

Email: L00183767@atu.ie

## Project Details
Project Name: Intelligent Food Waste Management Application

## How to run the project
### Backend - PowerShell (from project root)
cd FWABackEnd

Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process

.\.venv\Scripts\Activate.ps1

python -m uvicorn main:app --reload

### Frontend - separate terminal (from project root)
cd FWAFrontEnd

npm run dev

### First-time backend setup (if .venv does not exist)
cd FWABackEnd

python -m venv .venv

Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process

.\.venv\Scripts\Activate.ps1

python -m pip install -r requirements.txt

### First-time frontend setup (from project root)
cd FWAFrontEnd

npm install

### MySQL service (check service name first)
Get-Service *mysql*
### Start-Service MySQL80

### Stop frontend/backend
 Ctrl+C

### Exit virtual environment
deactivate
