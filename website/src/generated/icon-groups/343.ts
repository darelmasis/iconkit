import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { NextcloudIcon } from "iconkit/icons/NextcloudIcon";
import { NfcDirectionalIcon } from "iconkit/icons/NfcDirectionalIcon";
import { NfcIcon } from "iconkit/icons/NfcIcon";
import { NfcLockIcon } from "iconkit/icons/NfcLockIcon";
import { NfcMagnifyingGlassIcon } from "iconkit/icons/NfcMagnifyingGlassIcon";
import { NfcPenIcon } from "iconkit/icons/NfcPenIcon";
import { NfcSignalIcon } from "iconkit/icons/NfcSignalIcon";
import { NfcSlashIcon } from "iconkit/icons/NfcSlashIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "NextcloudIcon": NextcloudIcon,
  "NfcDirectionalIcon": NfcDirectionalIcon,
  "NfcIcon": NfcIcon,
  "NfcLockIcon": NfcLockIcon,
  "NfcMagnifyingGlassIcon": NfcMagnifyingGlassIcon,
  "NfcPenIcon": NfcPenIcon,
  "NfcSignalIcon": NfcSignalIcon,
  "NfcSlashIcon": NfcSlashIcon,
};
