import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowsUpToLineIcon } from "iconkit/icons/ArrowsUpToLineIcon";
import { ArtstationIcon } from "iconkit/icons/ArtstationIcon";
import { AssistiveListeningSystemsIcon } from "iconkit/icons/AssistiveListeningSystemsIcon";
import { AsteriskIcon } from "iconkit/icons/AsteriskIcon";
import { AsymmetrikIcon } from "iconkit/icons/AsymmetrikIcon";
import { AtIcon } from "iconkit/icons/AtIcon";
import { AtlasIcon } from "iconkit/icons/AtlasIcon";
import { AtlassianIcon } from "iconkit/icons/AtlassianIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowsUpToLineIcon": ArrowsUpToLineIcon,
  "ArtstationIcon": ArtstationIcon,
  "AssistiveListeningSystemsIcon": AssistiveListeningSystemsIcon,
  "AsteriskIcon": AsteriskIcon,
  "AsymmetrikIcon": AsymmetrikIcon,
  "AtIcon": AtIcon,
  "AtlasIcon": AtlasIcon,
  "AtlassianIcon": AtlassianIcon,
};
