import * as allure from "allure-js-commons";

export default class AllureHelper {
  static async setup({
    epic,
    feature,
    story,
    owner,
    severity = "normal",
    tags = [],
  }) {
    if (epic) await allure.epic(epic);
    if (feature) await allure.feature(feature);
    if (story) await allure.story(story);
    if (owner) await allure.owner(owner);
    if (severity) await allure.severity(severity);

    for (const tag of tags) {
      await allure.tag(tag);
    }
  }

  static async step(name, callback) {
    await allure.step(name, callback);
  }

  static async attachScreenshot(page, name = "Screenshot") {
    await allure.attachment(name, await page.screenshot(), "image/png");
  }

  static async attachJson(name, object) {
    await allure.attachment(
      name,
      JSON.stringify(object, null, 2),
      "application/json",
    );
  }

  static async attachText(name, text) {
    await allure.attachment(name, text, "text/plain");
  }
}
