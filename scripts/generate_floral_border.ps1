Add-Type -AssemblyName System.Drawing

$srcPath = "C:\Users\LENOVO\.gemini\antigravity\brain\3b31566e-2e5a-4cef-bca0-6d821b3b838b\.user_uploaded\media_1794236469570_8aa0eb38.png"
$bmp = [System.Drawing.Bitmap]::FromFile($srcPath)

# Bottom floral embroidery banner: y = 675 to 740, width = 446
$borderRect = New-Object System.Drawing.Rectangle 0, 675, 446, 65
$borderBmp = $bmp.Clone($borderRect, $bmp.PixelFormat)

if (-not (Test-Path "public/assets")) {
    New-Item -ItemType Directory -Path "public/assets" | Out-Null
}
if (-not (Test-Path "src/assets")) {
    New-Item -ItemType Directory -Path "src/assets" | Out-Null
}

$borderBmp.Save("public/assets/floral-border.png", [System.Drawing.Imaging.ImageFormat]::Png)
$borderBmp.Save("src/assets/floral-border.png", [System.Drawing.Imaging.ImageFormat]::Png)

$borderBmp.Dispose()
$bmp.Dispose()
Write-Host "Created public/assets/floral-border.png and src/assets/floral-border.png"
