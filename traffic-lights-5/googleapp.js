const Id_table = "1rkMbQo28exRKdwP_rtlwvSNLZzZ6COOECC4A9CHFxhk";

function getSheet() {
    return SpreadsheetApp
        .openById(Id_table)
        .getSheetByName("LAba8");
}

function doGet(e) {
    try {
        var sheet = getSheet();
        var rows = sheet.getDataRange().getValues();
        var lights = [];

        for (var i = 1; i < rows.length; i++) {
            lights.push({
                id: rows[i][0].toString(),
                color: rows[i][1],
                description: rows[i][2],
                type: rows[i][3],
                count: Number(rows[i][4]) || 0
            });
        }

        return ContentService.createTextOutput(JSON.stringify(lights))
            .setMimeType(ContentService.MimeType.JSON);
    } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({error: error.message}))
            .setMimeType(ContentService.MimeType.JSON);
    }
}

function doPost(e) {
    try {
        var sheet = getSheet();
        var data = sheet.getDataRange().getValues();
        var params = JSON.parse(e.postData.contents);

        var id = params.id;
        var action = params.action;

        if (action === "updateCount") {
            for (var i = 1; i < data.length; i++) {
                if (data[i][0].toString() === id.toString()) {
                    var newCount = Number(data[i][4]) + 1;

                    sheet.getRange(i + 1, 5).setValue(newCount);

                    return ContentService.createTextOutput(JSON.stringify({
                        status: "success",
                        id: id,
                        newCount: newCount
                    })).setMimeType(ContentService.MimeType.JSON);
                }
            }
        }

        return ContentService.createTextOutput(JSON.stringify({ status: "error", message: "ID NOT found" }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.message }))
            .setMimeType(ContentService.MimeType.JSON);
    }
}












