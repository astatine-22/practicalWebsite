$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Open("d:\SQA\website\Jmetr.docx")
$doc.SaveAs([ref]"d:\SQA\website\Jmetr.pdf", [ref]17)
$doc.Close()
$word.Quit()
Write-Host "Conversion complete"
