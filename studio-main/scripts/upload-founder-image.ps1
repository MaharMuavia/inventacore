param(
  [Parameter(Mandatory = $true)]
  [string]$ImagePath
)

$supabaseUrl = $env:NEXT_PUBLIC_SUPABASE_URL
$anonKey = $env:NEXT_PUBLIC_SUPABASE_ANON_KEY

if ([string]::IsNullOrWhiteSpace($supabaseUrl)) {
  throw "Missing environment variable: NEXT_PUBLIC_SUPABASE_URL"
}

if ([string]::IsNullOrWhiteSpace($anonKey)) {
  throw "Missing environment variable: NEXT_PUBLIC_SUPABASE_ANON_KEY"
}

if (-not (Test-Path $ImagePath)) {
  throw "Image file not found: $ImagePath"
}

$objectPath = "team/muhammad-muavia.jpg"
$uploadUrl = "$supabaseUrl/storage/v1/object/uploads/$objectPath"
$publicUrl = "$supabaseUrl/storage/v1/object/public/uploads/$objectPath"

$headers = @{
  "apikey" = $anonKey
  "Authorization" = "Bearer $anonKey"
  "x-upsert" = "true"
}

Invoke-RestMethod `
  -Uri $uploadUrl `
  -Method Post `
  -Headers $headers `
  -InFile $ImagePath `
  -ContentType "image/jpeg"

Write-Output "Uploaded founder image successfully."
Write-Output "Public URL: $publicUrl"
