import { expect, test } from "@playwright/test";

test("changes a parameter and updates the shared state URL", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("slider", { name: "Left bound" }).fill("0.5");
  await expect(page).toHaveURL(/left/);
  await expect(page.getByText("√2 ≈")).toBeVisible();
});
test("switches to Bayes and exposes a keyboard-operable slider", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Bayesian update" }).click();
  const slider = page.getByRole("slider", { name: "Prior" });
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("posterior =")).toBeVisible();
});
test("copies an embed code from an interactive card", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy embed code" }).click();
  await expect(page.getByText("Embed code copied")).toBeVisible();
});
