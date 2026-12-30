/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `generate` command */
  export type Generate = ExtensionPreferences & {
  /** Default Output - Choose which generated output is selected when reviewing results. Press Return to copy the selected output. */
  "defaultOutput": "vscode" | "kiro" | "claude" | "codex" | "kiroBadge"
}
}

declare namespace Arguments {
  /** Arguments passed to the `generate` command */
  export type Generate = {}
}

