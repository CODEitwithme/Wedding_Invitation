Add-Type -AssemblyName System.Drawing
$fullPath = (Get-Item "public/royal-frame.png").FullName
$bmp = [System.Drawing.Bitmap]::FromFile($fullPath)

Write-Host "Inspecting rows 350, 380, 400, 420, 450:"
foreach ($y in @(350, 380, 400, 420, 450)) {
    $cLeft = $bmp.GetPixel(15, $y)
    $cCenter = $bmp.GetPixel(223, $y)
    $cRight = $bmp.GetPixel(430, $y)
    Write-Host "y=$y : Left=($($cLeft.R),$($cLeft.G),$($cLeft.B)) Center=($($cCenter.R),$($cCenter.G),$($cCenter.B)) Right=($($cRight.R),$($cRight.G),$($cRight.B))"
}
$bmp.Dispose()

