// Keep the second Deem option ready to upload without renaming its landing page.
export function templateArchivePath(templateId, file) {
  if (templateId !== "deem-2") return file;
  if (file === "index.html" || file === "style.css") return null;
  return file === "index-2.html" ? "index.html" : file;
}