Add-Type -AssemblyName System.Drawing
$fullPath = (Get-Item "public/royal-frame.png").FullName
$bmp = [System.Drawing.Bitmap]::FromFile($fullPath)

# 1. Header: y = 0 to 340 (height 340)
$headerRect = New-Object System.Drawing.Rectangle(0, 0, 446, 340)
$headerBmp = $bmp.Clone($headerRect, $bmp.PixelFormat)

# Softly blend the center bottom of header (y=325..340, x=35..411) to exact parchment #EBDCCD (R=235, G=221, B=205)
# to guarantee 100% zero-line seamless transition
$parchment = [System.Drawing.Color]::FromArgb(255, 235, 221, 205)
for ($y = 325; $y -lt 340; $y++) {
    $alpha = ($y - 325) / 15.0 # 0.0 to 1.0
    for ($x = 40; $x -lt 406; $x++) {
        $orig = $headerBmp.GetPixel($x, $y)
        $r = [int]($orig.R * (1 - $alpha) + $parchment.R * $alpha)
        $g = [int]($orig.G * (1 - $alpha) + $parchment.G * $alpha)
        $b = [int]($orig.B * (1 - $alpha) + $parchment.B * $alpha)
        $headerBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $r, $g, $b))
    }
}

if (-not (Test-Path "public/assets")) {
    New-Item -ItemType Directory -Path "public/assets" | Out-Null
}
$headerBmp.Save("public/assets/invitation-arch-header.png", [System.Drawing.Imaging.ImageFormat]::Png)
$headerBmp.Dispose()
Write-Host "Created public/assets/invitation-arch-header.png"

# 2. Bottom: y = 520 to 742 (height 222)
$bottomRect = New-Object System.Drawing.Rectangle(0, 520, 446, 222)
$bottomBmp = $bmp.Clone($bottomRect, $bmp.PixelFormat)

# Softly blend top of bottom section (y=520..530, x=40..406) from #EBDCCD
for ($y = 0; $y -lt 10; $y++) {
    $alpha = (10 - $y) / 10.0 # 1.0 down to 0.0
    for ($x = 40; $x -lt 406; $x++) {
        $orig = $bottomBmp.GetPixel($x, $y)
        $r = [int]($orig.R * (1 - $alpha) + $parchment.R * $alpha)
        $g = [int]($orig.G * (1 - $alpha) + $parchment.G * $alpha)
        $b = [int]($orig.B * (1 - $alpha) + $parchment.B * $alpha)
        $bottomBmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $r, $g, $b))
    }
}
$bottomBmp.Save("public/assets/invitation-palace-bottom.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bottomBmp.Dispose()
Write-Host "Created public/assets/invitation-palace-bottom.png"

# 3. Left Pillar Tile: x = 0 to 35, y = 370 to 470
$leftPillarRect = New-Object System.Drawing.Rectangle(0, 370, 35, 100)
$leftPillarBmp = $bmp.Clone($leftPillarRect, $bmp.PixelFormat)
$leftPillarBmp.Save("public/assets/invitation-pillar-left.png", [System.Drawing.Imaging.ImageFormat]::Png)
$leftPillarBmp.Dispose()
Write-Host "Created public/assets/invitation-pillar-left.png"

# 4. Right Pillar Tile: x = 411 to 446 (width 35), y = 370 to 470
$rightPillarRect = New-Object System.Drawing.Rectangle(411, 370, 35, 100)
$rightPillarBmp = $bmp.Clone($rightPillarRect, $bmp.PixelFormat)
$rightPillarBmp.Save("public/assets/invitation-pillar-right.png", [System.Drawing.Imaging.ImageFormat]::Png)
$rightPillarBmp.Dispose()
Write-Host "Created public/assets/invitation-pillar-right.png"

$bmp.Dispose()
Write-Host "All assets prepared successfully."

