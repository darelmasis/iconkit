import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { AtomAltIcon } from "iconkit/icons/AtomAltIcon";
import { AtomIcon } from "iconkit/icons/AtomIcon";
import { AudibleIcon } from "iconkit/icons/AudibleIcon";
import { AudioDescriptionIcon } from "iconkit/icons/AudioDescriptionIcon";
import { AudioDescriptionSlashIcon } from "iconkit/icons/AudioDescriptionSlashIcon";
import { AustralSignIcon } from "iconkit/icons/AustralSignIcon";
import { AustralianDollarSignIcon } from "iconkit/icons/AustralianDollarSignIcon";
import { AutomobileIcon } from "iconkit/icons/AutomobileIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "AtomAltIcon": AtomAltIcon,
  "AtomIcon": AtomIcon,
  "AudibleIcon": AudibleIcon,
  "AudioDescriptionIcon": AudioDescriptionIcon,
  "AudioDescriptionSlashIcon": AudioDescriptionSlashIcon,
  "AustralSignIcon": AustralSignIcon,
  "AustralianDollarSignIcon": AustralianDollarSignIcon,
  "AutomobileIcon": AutomobileIcon,
};
