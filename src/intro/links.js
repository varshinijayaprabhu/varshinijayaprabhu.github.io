// links.js: the resume, and the earlier version of the site.
import { personalInfo } from "../data";

// The resume is a file of this site: public/VARSHINI_RESUME.pdf. To update it, replace that file and the two page pictures.
export const resumeFile = personalInfo.resume;
export const resumePages = ["/world/resume-1.webp", "/world/resume-2.webp"];
// "#simple" keeps the earlier design on screen even after the new site is published.
export const EARLIER_SITE = "https://varshinijayaprabhu.github.io/#simple";

export function downloadResume() {
  const link = document.createElement("a");
  link.href = resumeFile;
  link.download = "Varshini_J_Resume.pdf";
  document.body.append(link);
  link.click();
  link.remove();
}
