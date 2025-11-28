function userClicked(infoOrdem)
{
  var email = (Session.getActiveUser().getEmail());
  
  var sheets = [new Date(),infoOrdem.nome, infoOrdem.desc, infoOrdem.qtd,email];

  Logger.log("sheets" + sheets);

  var ss = SpreadsheetApp.openById(url);
  var ws = ss.getSheetByName("aba");

  ws.appendRow(sheets)

}

function userClickedSug(infoSug)
{
  var email = (Session.getActiveUser().getEmail());
  
  var sheets = [new Date(),infoSug.pilar,infoSug.negocio,infoSug.area,infoSug.aplicacao,infoSug.qtdInicial,infoSug.prazo,infoSug.almox,
  infoSug.matOrigin,infoSug.esforco,infoSug.temp,infoSug.precisao,infoSug.img,infoSug.link,email];

  Logger.log("sheets" + sheets)

  var ss = SpreadsheetApp.openById(url);
  var ws = ss.getSheetByName("aba");

  ws.appendRow(sheets)

}

function getLastRow(sheetName, range, ss) 
{
  //var ss =  SpreadsheetApp.openById(url);
  var sheet = ss.getSheetByName(sheetName);
  var values = range ? sheet.getRange(range + "2:" + range).getValues() : sheet.getRange("A2:A").getValues();
  return values.filter(String).length;
}

function include(filename)
{ 
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
} 



function getCards(){
  
  var ssCards = SpreadsheetApp.openById("ID");
  var alastCard = getLastRow("Catálogo","A",ssCards);
  console.log("foi 1");
  var valuesCards = ssCards.getSheetByName("aba").getRange("A3:M" + (alastCard+1)).getDisplayValues();
  //var valuesCards = ssCards.getSheetByName("Aba").getRange("A3:K9").getValues();
  var id = 1;
  var cards = [];
  console.log("de novo");
    

  for(var i = 0;i<valuesCards.length;i++){
    
    if(valuesCards[i][10] != ""){
      cards.push({id:(id),pilar: valuesCards[i][3], codAlmox: valuesCards[i][4], codLocal:valuesCards[i][5], nome: valuesCards[i][6],imagem: valuesCards[i][7],descricao: valuesCards[i][8],  valorAntes:valuesCards[i][9], valorAtual:valuesCards[i][10], material: valuesCards[i][11], tempo: valuesCards[i][12]})

      id += 1;
    }
  }
  console.log("Finalizou getCards")
  //emailPeca();
  return cards;
}

function emailPeca(email,nome, desc, qtd) {

  var message = {
    to: email,
    subject: "Nova solicitação de peças!",
    htmlBody: "Olá! <br><br>" +
              "Solicitação enviada: <br><br>"+
              "<b>Nome:</b> "+ nome+" <br>"+
              "<b>Descrição:</b> "+ desc+" <br>"+
              "Qualquer duvida estou a disposição! <br>"+
              "Att. Arthur Ruiz",
    attachments: []
  }

  MailApp.sendEmail(message);
}