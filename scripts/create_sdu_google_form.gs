/**
 * CampusConnect at SDU — Student Discovery Survey
 *
 * Run createCampusConnectSduSurvey() once from https://script.google.com.
 * The script creates a bilingual English/Russian Google Form and a linked
 * response spreadsheet in the Google account that runs it.
 */

function createCampusConnectSduSurvey() {
  const props = PropertiesService.getScriptProperties();
  const savedFormId = props.getProperty("CAMPUSCONNECT_SDU_FORM_ID");

  // Prevent accidental duplicate forms when the function is run again.
  if (savedFormId) {
    try {
      const existingForm = FormApp.openById(savedFormId);
      Logger.log("The form has already been created.");
      Logger.log("RESPONDER URL: " + existingForm.getPublishedUrl());
      Logger.log("EDITOR URL: " + existingForm.getEditUrl());
      const savedSheetId = props.getProperty("CAMPUSCONNECT_SDU_SHEET_ID");
      if (savedSheetId) {
        Logger.log("RESPONSES SHEET: " + SpreadsheetApp.openById(savedSheetId).getUrl());
      }
      return;
    } catch (err) {
      // The previously saved form was deleted or is no longer accessible.
      props.deleteProperty("CAMPUSCONNECT_SDU_FORM_ID");
      props.deleteProperty("CAMPUSCONNECT_SDU_SHEET_ID");
    }
  }

  const title = "CampusConnect at SDU — Student Discovery Survey / Опрос студентов SDU";
  const description =
    "We are a student team exploring how SDU students currently find campus events, clubs, and useful community information. This survey takes about 3–5 minutes. Participation is voluntary. Please do not include your name, student ID, phone number, or other personal contact details. Answers will be summarized without identifying participants. This is research for a student project, not an official SDU university service.\n\n" +
    "Мы — студенческая команда, изучающая, как студенты SDU узнают о мероприятиях, клубах и полезной информации кампуса. Опрос займёт около 3–5 минут. Участие добровольное. Не указывайте имя, ID студента, номер телефона или другие личные контактные данные. Ответы будут обобщены без указания личности. Это исследование для студенческого проекта, а не официальный сервис SDU.";

  const form = FormApp.create(title, false);
  form.setDescription(description);
  form.setConfirmationMessage(
    "Thank you for helping with our student project! / Спасибо за участие в нашем студенческом проекте!"
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);

  function addMultipleChoice(titleText, choices, required) {
    const item = form.addMultipleChoiceItem();
    item.setTitle(titleText);
    item.setChoiceValues(choices);
    item.setRequired(required);
    return item;
  }

  function addCheckbox(titleText, choices, required) {
    const item = form.addCheckboxItem();
    item.setTitle(titleText);
    item.setChoiceValues(choices);
    item.setRequired(required);
    return item;
  }

  function addParagraph(titleText, required) {
    const item = form.addParagraphTextItem();
    item.setTitle(titleText);
    item.setRequired(required);
    return item;
  }

  addMultipleChoice(
    "1. Are you currently an SDU student? / Вы сейчас учитесь в SDU?",
    ["Yes / Да", "No / Нет"],
    true
  );

  addMultipleChoice(
    "2. What is your current study level? / На каком уровне вы учитесь?",
    [
      "Foundation / Подготовительная программа",
      "Bachelor's / Бакалавриат",
      "Master's / Магистратура",
      "PhD / Докторантура",
      "Prefer not to say / Не хочу отвечать"
    ],
    true
  );

  addCheckbox(
    "3. How do you usually learn about events happening at SDU? (Select all that apply.) / Откуда вы обычно узнаёте о мероприятиях в SDU? (Можно выбрать несколько вариантов.)",
    [
      "Friends / classmates / Друзья и одногруппники",
      "WhatsApp or Telegram groups / Группы WhatsApp или Telegram",
      "Instagram or other social media / Instagram или другие соцсети",
      "University website or official announcements / Сайт университета или официальные объявления",
      "Student clubs or organizations / Студенческие клубы и организации",
      "Posters or campus announcements / Афиши и объявления на кампусе",
      "I usually do not hear about events / Обычно я не узнаю о мероприятиях",
      "Other / Другое"
    ],
    true
  );

  addMultipleChoice(
    "4. In the last 30 days, how many SDU events did you hear about? / О скольких мероприятиях SDU вы узнали за последние 30 дней?",
    ["0", "1–2", "3–5", "6 or more / 6 и более"],
    true
  );

  addMultipleChoice(
    "5. Have you missed an SDU event or opportunity because you found out too late or could not find reliable information? / Пропускали ли вы мероприятие или возможность в SDU, потому что узнали слишком поздно или не смогли найти достоверную информацию?",
    ["Yes / Да", "No / Нет", "Not sure / Не уверен(а)"],
    true
  );

  addParagraph(
    "6. If yes or not sure, what happened? / Если да или не уверены, расскажите, что произошло.",
    false
  );

  addMultipleChoice(
    "7. How do you currently find student clubs at SDU? / Как вы сейчас находите студенческие клубы SDU?",
    [
      "Friends or classmates / Друзья или одногруппники",
      "Social media / Социальные сети",
      "Student organizations or club representatives / Студенческие организации или представители клубов",
      "University channels / Каналы университета",
      "I do not know where to find club information / Не знаю, где искать информацию о клубах",
      "I am not interested in joining a club / Мне неинтересно вступать в клуб",
      "Other / Другое"
    ],
    true
  );

  addMultipleChoice(
    "8. Have you tried to find or return a lost item on campus? / Пытались ли вы найти потерянную вещь или вернуть найденную вещь на кампусе?",
    [
      "Yes, in the last 30 days / Да, за последние 30 дней",
      "Yes, but more than 30 days ago / Да, но более 30 дней назад",
      "No / Нет",
      "Prefer not to say / Не хочу отвечать"
    ],
    true
  );

  const hardestInfo = addCheckbox(
    "9. Which information is hardest for you to find in one reliable place? (Choose up to two.) / Какую информацию сложнее всего найти в одном надёжном месте? (Выберите не более двух вариантов.)",
    [
      "Upcoming events / Предстоящие мероприятия",
      "Student clubs and how to join / Студенческие клубы и как вступить",
      "Student community announcements / Объявления студенческого сообщества",
      "Lost & Found / Потерянные и найденные вещи",
      "Volunteer, internship, or competition opportunities / Волонтёрство, стажировки или конкурсы",
      "None of these / Ничего из перечисленного",
      "Other / Другое"
    ],
    true
  );
  hardestInfo.setValidation(
    FormApp.createCheckboxValidation()
      .setHelpText("Please select no more than two options. / Выберите не более двух вариантов.")
      .requireSelectAtMost(2)
      .build()
  );

  addParagraph(
    "10. What do you currently use instead of a single campus platform? Please name the apps, groups, pages, or websites you actually use. / Чем вы сейчас пользуетесь вместо единой платформы кампуса? Назовите приложения, группы, страницы или сайты, которыми вы действительно пользуетесь.",
    true
  );

  addMultipleChoice(
    "11. If one SDU-focused website combined event discovery and registration, club information, and Lost & Found, how likely would you be to try it? / Насколько вероятно, что вы попробуете сайт для SDU, объединяющий поиск и регистрацию на мероприятия, информацию о клубах и раздел потерянных/найденных вещей?",
    [
      "Very likely / Очень вероятно",
      "Somewhat likely / Скорее вероятно",
      "Not sure / Не уверен(а)",
      "Somewhat unlikely / Скорее маловероятно",
      "Very unlikely / Совсем маловероятно"
    ],
    true
  );

  addParagraph(
    "12. What would make you trust or distrust such a platform? / Что заставило бы вас доверять такой платформе или, наоборот, не доверять ей?",
    true
  );

  addParagraph(
    "13. What is the one campus-information task you wish were easier? / Какую одну задачу, связанную с информацией о кампусе, вы хотели бы упростить?",
    true
  );

  // Store answers in a linked spreadsheet for easier analysis.
  const responseSheet = SpreadsheetApp.create("CampusConnect SDU Survey — Responses");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, responseSheet.getId());

  // Publish the form so students with the link can respond.
  form.setPublished(true);

  props.setProperty("CAMPUSCONNECT_SDU_FORM_ID", form.getId());
  props.setProperty("CAMPUSCONNECT_SDU_SHEET_ID", responseSheet.getId());

  Logger.log("FORM CREATED SUCCESSFULLY");
  Logger.log("RESPONDER URL: " + form.getPublishedUrl());
  Logger.log("EDITOR URL: " + form.getEditUrl());
  Logger.log("RESPONSES SHEET: " + responseSheet.getUrl());
}
