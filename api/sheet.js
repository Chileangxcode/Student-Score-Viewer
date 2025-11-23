// api/sheet.js
export default async function handler(req, res) {
  // Your Google Sheet CSV Link
  const GOOGLE_SHEET_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vR8lkVSt5UHWQRPAu-FSy3smonb7m9wG-fzrRZeluJsV-0YLB-rpCd-8NzNhqAEeozO9bntK78ppG_3/pubhtml";

  try {
    const response = await fetch(GOOGLE_SHEET_URL);
    if (!response.ok) throw new Error("Failed to fetch from Google");

    const csvText = await response.text();

    // Send the CSV data back to your HTML
    res.status(200).send(csvText);
  } catch (error) {
    res.status(500).json({ error: "Failed to load data" });
  }
}
