param(
    [Parameter()]
    [string]$RepositoryRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$firstTerm = [char[]](67, 104, 97, 116, 71, 80, 84) -join ''
$secondTerm = [char[]](67, 111, 100, 101, 120) -join ''
$prohibitedPattern = "$firstTerm|$secondTerm"
$violationFound = $false

$matches = & git -C $RepositoryRoot grep -n -I -i $prohibitedPattern -- . ':(exclude)archive/**' ':(exclude)*.xlsx'
if ($LASTEXITCODE -eq 0) {
    $matches | Write-Output
    $violationFound = $true
}
elseif ($LASTEXITCODE -ne 1) {
    throw 'The repository text scan could not be completed.'
}
$global:LASTEXITCODE = 0

$workbooks = Get-ChildItem -LiteralPath $RepositoryRoot -Filter '*.xlsx' -File -Recurse |
    Where-Object {
        $_.FullName -notmatch '[\\/]\.git[\\/]' -and
        $_.FullName -notmatch '[\\/]archive[\\/]' -and
        $_.FullName -notmatch '[\\/]node_modules[\\/]'
    }

foreach ($workbook in $workbooks) {
    $temporaryRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("repository-policy-" + [guid]::NewGuid().ToString('N'))
    $archivePath = Join-Path $temporaryRoot 'workbook.zip'
    $extractedPath = Join-Path $temporaryRoot 'workbook'

    try {
        New-Item -ItemType Directory -Path $temporaryRoot | Out-Null
        Copy-Item -LiteralPath $workbook.FullName -Destination $archivePath
        Expand-Archive -LiteralPath $archivePath -DestinationPath $extractedPath

        $workbookMatches = Get-ChildItem -LiteralPath $extractedPath -Recurse -File |
            ForEach-Object {
                Select-String -LiteralPath $_.FullName -Pattern $prohibitedPattern -CaseSensitive:$false
            }

        if ($workbookMatches) {
            $workbookMatches | Write-Output
            Write-Error "A prohibited terminology occurrence exists inside workbook: $($workbook.FullName)"
            $violationFound = $true
        }
    }
    finally {
        if (Test-Path -LiteralPath $temporaryRoot) {
            Remove-Item -LiteralPath $temporaryRoot -Recurse -Force
        }
    }
}

if ($violationFound) {
    Write-Error 'Repository terminology policy check failed.'
    exit 1
}

Write-Output 'Repository terminology policy check passed.'

