import { expect, test } from "@playwright/test";

test("la fiche et les résultats restent côte à côte sur ordinateur", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/atelier");
  await expect(
    page.getByRole("heading", { name: "Product Designer" }),
  ).toBeVisible();
  await page.getByRole("combobox", { name: "Contrat" }).selectOption("CDD");
  await expect(page.getByRole("status")).toHaveText("2 offres");
  await expect(
    page.getByRole("heading", { name: "Chargé de marketing digital" }),
  ).toBeVisible();
});

test("le poste de travail filtre, ouvre une offre et affiche les favoris sur smartphone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/atelier");
  await page.getByRole("textbox", { name: "Rechercher" }).fill("Bouaké");
  await expect(page.getByRole("status")).toHaveText("2 offres");
  await page
    .getByRole("button", {
      name: /Technicien support informatique/,
      exact: false,
    })
    .filter({ hasText: "Orbite Services" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Technicien support informatique" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Retour aux résultats/ }).click();
  await page
    .getByRole("button", { name: "Favori : Technicien support informatique" })
    .click();
  await page.getByRole("button", { name: /Favoris/ }).click();
  await expect(page.getByRole("status")).toHaveText("1 offre");
});
