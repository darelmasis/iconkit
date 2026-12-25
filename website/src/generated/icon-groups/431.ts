import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SkiBootSkiIcon } from "iconkit/icons/SkiBootSkiIcon";
import { SkullCowIcon } from "iconkit/icons/SkullCowIcon";
import { SkullCrossbonesIcon } from "iconkit/icons/SkullCrossbonesIcon";
import { SkullIcon } from "iconkit/icons/SkullIcon";
import { SkyatlasIcon } from "iconkit/icons/SkyatlasIcon";
import { SkypeIcon } from "iconkit/icons/SkypeIcon";
import { SlackIcon } from "iconkit/icons/SlackIcon";
import { SlashBackIcon } from "iconkit/icons/SlashBackIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SkiBootSkiIcon": SkiBootSkiIcon,
  "SkullCowIcon": SkullCowIcon,
  "SkullCrossbonesIcon": SkullCrossbonesIcon,
  "SkullIcon": SkullIcon,
  "SkyatlasIcon": SkyatlasIcon,
  "SkypeIcon": SkypeIcon,
  "SlackIcon": SlackIcon,
  "SlashBackIcon": SlashBackIcon,
};
