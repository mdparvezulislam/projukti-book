import type { ChapterBundle } from "./index.js";
import { applyEnglishUpgrades, type EnglishUpgrade } from "./english-5-upgrade-model.js";
import { ENGLISH_5_UPGRADE_U01 } from "./english-5-upgrade-u01.js";
import { ENGLISH_5_UPGRADE_U02 } from "./english-5-upgrade-u02.js";
import { ENGLISH_5_UPGRADE_U03 } from "./english-5-upgrade-u03.js";
import { ENGLISH_5_UPGRADE_U04 } from "./english-5-upgrade-u04.js";
import { ENGLISH_5_UPGRADE_U05 } from "./english-5-upgrade-u05.js";
import { ENGLISH_5_UPGRADE_U06 } from "./english-5-upgrade-u06.js";
import { ENGLISH_5_UPGRADE_U07 } from "./english-5-upgrade-u07.js";
import { ENGLISH_5_UPGRADE_U08 } from "./english-5-upgrade-u08.js";
import { ENGLISH_5_UPGRADE_U09 } from "./english-5-upgrade-u09.js";
import { ENGLISH_5_UPGRADE_U10 } from "./english-5-upgrade-u10.js";
import { ENGLISH_5_UPGRADE_U11 } from "./english-5-upgrade-u11.js";
import { ENGLISH_5_UPGRADE_U12 } from "./english-5-upgrade-u12.js";
import { ENGLISH_5_UPGRADE_U13 } from "./english-5-upgrade-u13.js";
import { ENGLISH_5_UPGRADE_U14 } from "./english-5-upgrade-u14.js";
import { ENGLISH_5_UPGRADE_U15 } from "./english-5-upgrade-u15.js";
import { ENGLISH_5_UPGRADE_U16 } from "./english-5-upgrade-u16.js";
import { ENGLISH_5_UPGRADE_U17 } from "./english-5-upgrade-u17.js";
import { ENGLISH_5_UPGRADE_U18 } from "./english-5-upgrade-u18.js";
import { ENGLISH_5_UPGRADE_U19 } from "./english-5-upgrade-u19.js";
import { ENGLISH_5_UPGRADE_U20 } from "./english-5-upgrade-u20.js";

/** Final, verified additions for all 20 Class 5 English units. */
export const ENGLISH_5_UPGRADES: Record<string, EnglishUpgrade> = {
  ...ENGLISH_5_UPGRADE_U01,
  ...ENGLISH_5_UPGRADE_U02,
  ...ENGLISH_5_UPGRADE_U03,
  ...ENGLISH_5_UPGRADE_U04,
  ...ENGLISH_5_UPGRADE_U05,
  ...ENGLISH_5_UPGRADE_U06,
  ...ENGLISH_5_UPGRADE_U07,
  ...ENGLISH_5_UPGRADE_U08,
  ...ENGLISH_5_UPGRADE_U09,
  ...ENGLISH_5_UPGRADE_U10,
  ...ENGLISH_5_UPGRADE_U11,
  ...ENGLISH_5_UPGRADE_U12,
  ...ENGLISH_5_UPGRADE_U13,
  ...ENGLISH_5_UPGRADE_U14,
  ...ENGLISH_5_UPGRADE_U15,
  ...ENGLISH_5_UPGRADE_U16,
  ...ENGLISH_5_UPGRADE_U17,
  ...ENGLISH_5_UPGRADE_U18,
  ...ENGLISH_5_UPGRADE_U19,
  ...ENGLISH_5_UPGRADE_U20,
};

export function enrichEnglishChapters(chapters: Record<string, ChapterBundle>) {
  return applyEnglishUpgrades(chapters, ENGLISH_5_UPGRADES);
}
