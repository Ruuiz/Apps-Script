var url = "url";

function doGet(e) 
{
  return loadForm();
}

function loadForm()
{
  var tmp = HtmlService.createTemplateFromFile("form");

  return tmp.evaluate()
  .addMetaTag('viewport', 'width=device-width, initial-scale=1')
  .setTitle("Loja de Compras")
  .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getOption(range)
{
  var ss = SpreadsheetApp.openById(ID);
  var sheet = ss.getSheetByName("nomeAba");
  var data = sheet.getRange(range).getValues().filter(d=> d[0] !== "");

  var newArr = data.map(d => d[0]);
  var uniqueList = [];
  newArr.map(r => {
    if(uniqueList.indexOf(r)===-1)
    {
      uniqueList.push(r);
    }
  });
  //Logger.log(uniqueList)
  return uniqueList.sort();
}

let optionsIcone = getOption("A2:A").map(d=> "<option>"+ d + "</option>").join("");
let optionsNegocio = getOption("B2:B").map(d=> "<option>"+ d + "</option>").join("");
let optionsLocal = getOption("C2:C").map(d=> "<option>"+ d + "</option>").join("");


//Logger.log(getOption())