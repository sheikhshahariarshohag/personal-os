// ============================================================
// ADD THIS TO YOUR Code.gs — REPLACE the existing doGet()
// with this version, and add the handleAPI() function below it.
// Everything else in Code.gs stays exactly the same.
// ============================================================

function doGet(e) {
  // API mode — called from GitHub Pages frontend
  if (e && e.parameter && e.parameter.action) {
    return handleAPI(e);
  }
  // Legacy mode — serves the old GAS HTML (backup, still works)
  return HtmlService.createHtmlOutputFromFile("Index")
    .setTitle("Personal OS")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function handleAPI(e) {
  const p = e.parameter;
  const action = p.action;
  let result = { success: false, error: "Unknown action" };

  try {
    switch (action) {
      case "login":
        result = login(p.email, p.password);
        break;
      case "dashboard":
        result = getDashboardStats();
        break;
      case "insights":
        result = getInsights();
        break;
      case "sheetData":
        result = getSheetData(p.sheet);
        break;
      case "foodItems":
        result = getFoodItems();
        break;
      case "addMoney":
        result = addMoney(p.amount, p.category, p.type, p.worth, p.note);
        break;
      case "addDaily":
        result = addDaily(p.task1, p.task2, p.task3, p.completed, p.energy);
        break;
      case "addHealth":
        result = addHealth(p.workout, p.sleepHours, p.weight);
        break;
      case "addDecision":
        result = addDecision(p.type, p.title, p.reason, p.outcome, p.status);
        break;
      case "addIdea":
        result = addIdea(p.idea, p.type, p.status);
        break;
      case "addFood":
        result = addFood(p.item, p.mealTime, p.isCustom === "true");
        break;
      case "addRegression":
        result = addRegression(
          p.cigarette === "true",
          p.teaCoffee === "true",
          p.junkFood === "true",
          p.socialMedia === "true",
          p.skippedWorkout === "true",
          p.custom || ""
        );
        break;
      case "addFoodItem":
        result = addFoodItem(p.item);
        break;
      case "setup":
        result = setupSheets();
        break;
    }
  } catch (err) {
    result = { success: false, error: err.message };
  }

  const json = JSON.stringify(result);
  const callback = p.callback;

  // JSONP response (needed for cross-origin calls from GitHub Pages)
  if (callback) {
    return ContentService.createTextOutput(callback + "(" + json + ")")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
