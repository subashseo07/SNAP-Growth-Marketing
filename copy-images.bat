@echo off
echo ============================================
echo  SNAP Growth Marketing - Image Copy Script
echo ============================================
echo.

set "SRC=C:\Users\NFBD1\.gemini\antigravity\brain\c476238a-fcb2-4b00-a449-ea1200e8a841"
set "DST=d:\NFBD Website Data's\SNAP Growth Marketing\images"

echo Creating folders...
if not exist "%DST%\services" mkdir "%DST%\services"
if not exist "%DST%\blog" mkdir "%DST%\blog"
echo [OK] Folders created.
echo.

echo Copying SERVICE images...
for %%F in (
    "service_web_design_1776860387000.png|service-web-design.png"
    "service_web_development_1776860404300.png|service-web-development.png"
    "service_web_apps_1776860423078.png|service-web-apps.png"
    "service_cms_1776860474858.png|service-cms.png"
    "service_ecommerce_1776860492764.png|service-ecommerce.png"
    "service_seo_1776860508017.png|service-seo.png"
    "service_social_media_1776860529959.png|service-social-media.png"
    "service_lead_generation_1776860547065.png|service-lead-generation.png"
    "service_logo_design_1776860565960.png|service-logo-design.png"
    "service_branding_1776860693611.png|service-branding.png"
    "service_web_hosting_1776860709747.png|service-web-hosting.png"
    "service_mobile_app_1776860727970.png|service-mobile-app.png"
    "service_maintenance_1776860753587.png|service-maintenance.png"
) do (
    for /f "tokens=1,2 delims=|" %%A in (%%F) do (
        if exist "%SRC%\%%A" (
            copy /Y "%SRC%\%%A" "%DST%\services\%%B" >nul
            echo   [OK] %%B
        ) else (
            echo   [MISSING] %%A
        )
    )
)

echo.
echo Copying BLOG images...
for %%F in (
    "blog_seo_strategies_1776860767857.png|blog_seo_strategies_2025.png"
    "blog_performance_audit_1776860780545.png|blog_performance_audit.png"
    "blog_b2b_lead_gen_1776860807384.png|blog_b2b_lead_generation.png"
) do (
    for /f "tokens=1,2 delims=|" %%A in (%%F) do (
        if exist "%SRC%\%%A" (
            copy /Y "%SRC%\%%A" "%DST%\blog\%%B" >nul
            echo   [OK] %%B
        ) else (
            echo   [MISSING] %%A
        )
    )
)

echo.
echo ============================================
echo  COPY COMPLETE!
echo ============================================
echo.
echo Next step: Upload these folders to Hostinger:
echo   images/services/  (13 files)
echo   images/blog/      (3 files)
echo.
echo Use Hostinger File Manager to upload the
echo "services" and "blog" folders into:
echo   public_html/images/
echo.
pause
