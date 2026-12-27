// Set kofiUrl to the creator's full Ko-fi URL to display the support link.
const siteConfig = { kofiUrl: "" };
if (siteConfig.kofiUrl) {
  const link = document.getElementById("kofi");
  link.href = siteConfig.kofiUrl;
  link.hidden = false;
}
