Add-Type -AssemblyName System.Drawing

function Create-EarIcon([int]$size, [string]$filePath) {
    $bmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $g.Clear([System.Drawing.Color]::Transparent)

    $scale = [float]$size / 128.0

    # Draw rounded gradient circle
    $c1 = [System.Drawing.ColorTranslator]::FromHtml("#24476B")
    $c2 = [System.Drawing.ColorTranslator]::FromHtml("#20A39E")
    $pt1 = New-Object System.Drawing.PointF 0.0, 0.0
    $pt2 = New-Object System.Drawing.PointF ([float]$size), ([float]$size)
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $pt1, $pt2, $c1, $c2

    $pad = [float](2.0 * $scale)
    $diam = [float]($size - (4.0 * $scale))
    $g.FillEllipse($bgBrush, $pad, $pad, $diam, $diam)

    # Pen for Outer Ear
    $thick = [float][Math]::Max(1.5, (7.0 * $scale))
    $penWhite = New-Object System.Drawing.Pen ([System.Drawing.Color]::White), $thick
    $penWhite.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $penWhite.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

    # Outer ear curve points
    $p = [System.Drawing.PointF[]]@(
        (New-Object System.Drawing.PointF ([float](42.0 * $scale)), ([float](80.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](34.0 * $scale)), ([float](48.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](52.0 * $scale)), ([float](24.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](80.0 * $scale)), ([float](28.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](92.0 * $scale)), ([float](52.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](80.0 * $scale)), ([float](78.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](64.0 * $scale)), ([float](98.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](50.0 * $scale)), ([float](104.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](42.0 * $scale)), ([float](92.0 * $scale)))
    )

    $outerPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $outerPath.AddCurve($p, 0.5)
    $g.DrawPath($penWhite, $outerPath)

    # Inner ear concha
    $penInner = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml("#EAF4FA")), ([float][Math]::Max(1.0, (5.0 * $scale)))
    $penInner.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $penInner.EndCap = [System.Drawing.Drawing2D.LineCap]::Round

    $ip = [System.Drawing.PointF[]]@(
        (New-Object System.Drawing.PointF ([float](56.0 * $scale)), ([float](44.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](68.0 * $scale)), ([float](48.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](68.0 * $scale)), ([float](66.0 * $scale))),
        (New-Object System.Drawing.PointF ([float](54.0 * $scale)), ([float](72.0 * $scale)))
    )
    $innerPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $innerPath.AddCurve($ip, 0.5)
    $g.DrawPath($penInner, $innerPath)

    # Sound wave arc
    if ($size -ge 32) {
        $penWave = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml("#EAF4FA")), ([float][Math]::Max(1.0, (3.5 * $scale)))
        $penWave.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
        $penWave.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
        $g.DrawArc($penWave, [float](86.0 * $scale), [float](42.0 * $scale), [float](22.0 * $scale), [float](40.0 * $scale), -50.0, 100.0)
    }

    $bmp.Save($filePath, [System.Drawing.Imaging.ImageFormat]::Png)
    $penWhite.Dispose()
    $penInner.Dispose()
    $bgBrush.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

$baseDir = "d:\laragon\www\AINt foundation\hearing-health-guide\icons"
Create-EarIcon 16 "$baseDir\icon16.png"
Create-EarIcon 48 "$baseDir\icon48.png"
Create-EarIcon 128 "$baseDir\icon128.png"

Write-Host "Icons generated successfully!"
