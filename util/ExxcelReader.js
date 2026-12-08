import XLSX from 'xlsx'

export function excelReader(filePath){
    const workbook= XLSX.readFile(filePath)
    const sheet = workbook.Sheets["Sheet1"]
    const data = XLSX.utils.sheet_to_json(sheet)
    //console.log(data)
    return data //array of objects
}