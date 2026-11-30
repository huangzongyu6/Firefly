@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo [1/4] 同步远程最新内容（防与网页后台冲突）...
git pull --rebase origin master
if errorlevel 1 (
    echo 同步失败，请检查是否有未提交的冲突！
    pause
    exit /b 1
)

echo [2/4] 暂存文章、动态与上传图片...
git add src/content/ public/assets/images/uploads/

git diff --cached --quiet
if %errorlevel%==0 (
    echo 没有检测到新文章或内容变动，无需发布。
    pause
    exit /b 0
)

set /p MSG=请输入本次提交说明（直接回车使用默认时间）: 
if "%MSG%"=="" set MSG=chore: publish content %date% %time:~0,5%

echo [3/4] 提交更改...
git commit -m "%MSG%"

echo [4/4] 推送到 GitHub（将自动构建并部署到 VPS）...
git push origin master
if errorlevel 1 (
    echo 推送失败，请检查网络连接！
    pause
    exit /b 1
)

echo.
echo 发布成功！约 30-60 秒后站点自动更新生效。
pause
