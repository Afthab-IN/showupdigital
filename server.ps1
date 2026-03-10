$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:8084/')
$listener.Start()
Write-Host 'Server running at http://localhost:8084'

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $url = $context.Request.Url.LocalPath
    if ($url -eq '/') { $url = '/index.html' }
    
    $basePath = 'C:\Users\syed2\.gemini\antigravity\scratch\showupdigital-agency-v2'
    $filePath = Join-Path $basePath $url.TrimStart('/')
    
    if (Test-Path $filePath) {
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
        $ct = 'application/octet-stream'
        if ($ext -eq '.html') { $ct = 'text/html' }
        elseif ($ext -eq '.css') { $ct = 'text/css' }
        elseif ($ext -eq '.js') { $ct = 'application/javascript' }
        elseif ($ext -eq '.png') { $ct = 'image/png' }
        elseif ($ext -eq '.jpg') { $ct = 'image/jpeg' }
        elseif ($ext -eq '.svg') { $ct = 'image/svg+xml' }
        
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $context.Response.ContentType = $ct
        $context.Response.ContentLength64 = $bytes.Length
        $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    else {
        $context.Response.StatusCode = 404
        $bytes = [System.Text.Encoding]::UTF8.GetBytes('Not Found')
        $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    $context.Response.Close()
}
