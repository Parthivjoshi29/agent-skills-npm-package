@echo off
set "SOURCE=d:\important skills\skills"
set "TARGET=%~1\.agent\skills"

if "%~1"=="" (
    echo Usage: copy_skills_to.bat [Target Project Path]
    echo Example: copy_skills_to.bat "c:\projects\my-new-app"
    exit /b 1
)

echo Copying skills from %SOURCE% to %TARGET%...
xcopy "%SOURCE%" "%TARGET%" /E /I /Y

if %ERRORLEVEL% equ 0 (
    echo.
    echo Skills installed successfully!
) else (
    echo.
    echo Error copying skills.
)
