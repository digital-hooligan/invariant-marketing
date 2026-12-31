// Imported, not read from disk: every page renders the header and footer, and
// files read by path are not bundled with pages rendered on demand (/contact).
import settingsJson from "../../content/site/settings.json";
import { SiteSettingsSchema } from "./schema";

export type SiteSettings = ReturnType<typeof SiteSettingsSchema.parse>;

export function getSiteSettings(): SiteSettings {
  return SiteSettingsSchema.parse(settingsJson);
}
