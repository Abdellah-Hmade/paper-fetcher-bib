@echo off
if "%~1"=="" (
    echo Usage: run.bat ^<path_to_bibtex_file^>
    exit /b 1
)

node src\index.js "%~1"