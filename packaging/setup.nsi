Unicode true
RequestExecutionLevel user
Name "YaMusic v1.0"
OutFile "../YaMusic-v1.0-Windows-x64-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\YaMusic-Island"
SetCompressor /SOLID lzma
SetCompressorDictSize 32
SetDatablockOptimize on
VIProductVersion "1.0.0.0"
VIAddVersionKey "ProductName" "YaMusic"
VIAddVersionKey "FileDescription" "YaMusic v1.0 (5.86.0) x64"
VIAddVersionKey "FileVersion" "1.0.0.0"
VIAddVersionKey "LegalCopyright" "YaMusic community build"
!include "MUI2.nsh"
!include "x64.nsh"
!define MUI_ICON "YaMusic-Windows-x64\resources\assets\icon.ico"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Russian"
Function .onInit
  IfFileExists "$WINDIR\SysWOW64\kernel32.dll" ready
  MessageBox MB_ICONSTOP "Нужна 64-разрядная Windows." /SD IDOK
  Abort
  ready:
FunctionEnd
Section
  SetShellVarContext current
  SetOutPath "$INSTDIR"
  File /r "YaMusic-Windows-x64\*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\YaMusic v1.0.lnk" "$INSTDIR\YaMusic.exe" "" "$INSTDIR\resources\assets\icon.ico"
  CreateShortcut "$DESKTOP\YaMusic v1.0.lnk" "$INSTDIR\YaMusic.exe" "" "$INSTDIR\resources\assets\icon.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\YaMusic-Island" "DisplayName" "YaMusic v1.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\YaMusic-Island" "DisplayVersion" "1.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\YaMusic-Island" "DisplayIcon" "$INSTDIR\resources\assets\icon.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\YaMusic-Island" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
  SetShellVarContext current
  Delete "$SMPROGRAMS\YaMusic v1.0.lnk"
  Delete "$DESKTOP\YaMusic v1.0.lnk"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\YaMusic-Island"
  !include "files.nsh"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir "$INSTDIR"
SectionEnd
