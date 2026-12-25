import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PanelFireIcon } from "iconkit/icons/PanelFireIcon";
import { PanoramaIcon } from "iconkit/icons/PanoramaIcon";
import { PantiesIcon } from "iconkit/icons/PantiesIcon";
import { PantsIcon } from "iconkit/icons/PantsIcon";
import { PantsStraightIcon } from "iconkit/icons/PantsStraightIcon";
import { PaperPlaneAltIcon } from "iconkit/icons/PaperPlaneAltIcon";
import { PaperPlaneIcon } from "iconkit/icons/PaperPlaneIcon";
import { PaperclipIcon } from "iconkit/icons/PaperclipIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PanelFireIcon": PanelFireIcon,
  "PanoramaIcon": PanoramaIcon,
  "PantiesIcon": PantiesIcon,
  "PantsIcon": PantsIcon,
  "PantsStraightIcon": PantsStraightIcon,
  "PaperPlaneAltIcon": PaperPlaneAltIcon,
  "PaperPlaneIcon": PaperPlaneIcon,
  "PaperclipIcon": PaperclipIcon,
};
