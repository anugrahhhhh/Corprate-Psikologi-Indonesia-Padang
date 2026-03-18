@echo off
cd /d "c:\Users\ASUS\Tugas Akhir\backend"
echo Current directory:
cd
echo.
echo Initializing Flask-Migrate...
flask db init
echo.
echo Creating initial migration...
flask db migrate -m "Initial migration"
echo.
echo Upgrading database...
flask db upgrade
echo.
echo Done!
pause
