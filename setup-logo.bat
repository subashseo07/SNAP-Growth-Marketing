@echo off
title SNAP Growth Marketing - Upload Preparation
color 0A
echo.
echo  =====================================================
echo    SNAP Growth Marketing - Preparing For Upload
echo  =====================================================
echo.

:: ── STEP 1: Create image folders ──────────────────
echo [1/5] Creating image folders...
if not exist "images" mkdir "images"
if not exist "images\blog" mkdir "images\blog"

:: ── STEP 2: Copy blog images ───────────────────────
echo [2/5] Copying blog post images...
set SRC=C:\Users\NFBD1\.gemini\antigravity\brain\f6420b95-69f0-4c16-ba6c-746543dacc5e

copy "%SRC%\blog_seo_strategies_2025_1775625211234.png"      "images\blog\blog_seo_strategies_2025.png"      /Y >nul 2>&1
copy "%SRC%\blog_performance_audit_1775625229097.png"         "images\blog\blog_performance_audit.png"         /Y >nul 2>&1
copy "%SRC%\blog_b2b_lead_generation_1775625245957.png"       "images\blog\blog_b2b_lead_generation.png"       /Y >nul 2>&1
copy "%SRC%\blog_shopify_vs_woocommerce_1775625261576.png"    "images\blog\blog_shopify_vs_woocommerce.png"    /Y >nul 2>&1
copy "%SRC%\blog_reels_vs_shorts_1775625278434.png"           "images\blog\blog_reels_vs_shorts.png"           /Y >nul 2>&1
copy "%SRC%\blog_brand_identity_revenue_1775625293796.png"    "images\blog\blog_brand_identity_revenue.png"    /Y >nul 2>&1
echo    Blog images: Done!

:: ── STEP 3: Copy logo ─────────────────────────────
echo [3/5] Copying logo...
copy "%SRC%\media__1775558041502.png" "images\logo.png" /Y >nul 2>&1
echo    Logo: Done!

:: ── STEP 4: Create ZIP for upload ─────────────────
echo [4/5] Creating upload ZIP file...
set ZIPFILE=%USERPROFILE%\Desktop\snap-website-upload.zip

:: Use PowerShell to create zip
powershell -command "Compress-Archive -Path 'D:\NFBD Website Data''s\SNAP Growth Marketing\*' -DestinationPath '%ZIPFILE%' -Force"

if exist "%ZIPFILE%" (
  echo    ZIP Created: %ZIPFILE%
) else (
  echo    ZIP creation skipped - create manually if needed
)

:: ── STEP 5: Open folder ────────────────────────────
echo [5/5] Opening project folder...
explorer "D:\NFBD Website Data's\SNAP Growth Marketing"

echo.
echo  =====================================================
echo    DONE! Files Ready For Upload
echo  =====================================================
echo.
echo    ZIP file saved to your DESKTOP:
echo    snap-website-upload.zip
echo.
echo    Upload steps:
echo    1. Login to Hostinger hPanel
echo    2. Go to Websites ^> snapgrowthmarketing.com ^> Tools
echo    3. Open File Manager ^> public_html
echo    4. Upload the ZIP file ^> Extract here
echo    5. Your site is live!
echo.
pause
