import { ruTranslation } from "../ruTranslation";

import { profile } from "./charsheet_profile";
import { attributes } from "./charsheet_attributes";
import { abilities } from "./charsheet_abilities";
import { advantages } from "./charsheet_advantages";
import { status } from "./charsheet_status";
import { checklist } from "./checklist";
import { freebiePoints } from "./freebiePoints";
import { actionMenu } from "./actionMenu";
import { about } from "./about";
import { instruction } from "./instruction";

type TranslationInfo = typeof ruTranslation;

export const enTranslation: TranslationInfo = {
  about,
  checklist,
  freebiePoints,
  actionMenu,
  instruction,
  buttons: {
    "hide-panel": "Hide panel",
    "show-panel": "Show panel",
  },
  errors: {
    "error-on-file-loading": "Error on file loading",
    invalidFile:
      "Choose a JSON file exported from this app. Your current sheet is unchanged.",
    unreadable:
      "The saved sheet could not be read. Autosave is off to protect the original data. Download your sheet before leaving.",
    unsaved:
      "Changes could not be saved in the browser. Download your sheet before leaving.",
    invalidImage: "Could not open the image. Choose a different file.",
    fullscreen: "Full screen is unavailable.",
  },
  "visual-settings": {
    header: "Visual Settings",
    "background-color": "Background color",
    "charsheet-background-mode": "Character sheet background",
    "charsheet-background-color": "Character sheet background color",
    "charsheet-background-image": "Character sheet background image",
    "to-default-background-image": "Image by default",

    "charsheet-image": "Image",
    "charsheet-none": "No background",
    "charsheet-color": "Color",
  },
  charsheet: {
    emptyName: "Nameless character",
    charsheet: "Character Sheet",
    "type-select": "Character sheet type",
    preset: {
      vampire_v20: "Vampire: The Masquerade. V20",
      vampire_da_v20: "Vampire: The Dark Ages. V20",
      changeling_v20: "Changeling: The Dreaming. V20",
      hunter_v20: "The Hunters Hunted II. V20",
      vampire_v3_revised: "Vampire: The Masquerade. V3 Revised",
      mage_v20: "Mage: The Ascension. V20",
    },
    profile,
    attributes,
    abilities,
    advantages,
    status,
    notes: "Notes",
    goals: "Goals",
    charHistory: "History",
    appearanceDescription: "Appearance Description",
    characterImage: "Character Image",
    uploadCharacterImage: "Upload Character Image",
    alliesAndContacts: "Allies and Contacts",
    possessions: "Possessions",
  },
  common: {
    yes: "Yes",
    no: "No",
    close: "Close",
    to: "to",
    ok: "OK",
    cancel: "Cancel",
    confirm: "Confirm",
    add: "Add",
    create: "Create",
    rename: "Rename",
    remove: "Remove",
    replace: "Replace",
    on: "on",
    "set-item-before": "Before '{0}'",
    "set-item-as-last": "To end",
  },
  // "overview": {
  //   'consistency-problem-detected': "Detected base corruption during consistency check. Please contact developer to fix problems.",
  //   'consistency-is-ok': 'Base consistency is ok.',
  // },
  // "instruction-tab": {
  //   'actions-n-possibilities': 'Actions and possibilities',
  //   'video': 'Video',
  // },
  // "utils": {
  //   "close-page-warning": "Be sure you save your data. After page closing all unsaved data will be lost.",
  //   "new-base-warning": "Are you sure about creating new database? All unsaved changes in current database will be lost.",
  //   "base-file-loading-error": "Base file loading error."
  // },
  // "log-viewer": {
  //   "page": "Page",
  //   "date": "Date",
  //   "user": "User",
  //   "action": "Action",
  //   "params": "Parameters",
  // },
};
