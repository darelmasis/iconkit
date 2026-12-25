import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WindTurbineIcon } from "iconkit/icons/WindTurbineIcon";
import { WindowAltIcon } from "iconkit/icons/WindowAltIcon";
import { WindowFrameIcon } from "iconkit/icons/WindowFrameIcon";
import { WindowFrameOpenIcon } from "iconkit/icons/WindowFrameOpenIcon";
import { WindowIcon } from "iconkit/icons/WindowIcon";
import { WindowMaximizeIcon } from "iconkit/icons/WindowMaximizeIcon";
import { WindowMinimizeIcon } from "iconkit/icons/WindowMinimizeIcon";
import { WindowRestoreIcon } from "iconkit/icons/WindowRestoreIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WindTurbineIcon": WindTurbineIcon,
  "WindowAltIcon": WindowAltIcon,
  "WindowFrameIcon": WindowFrameIcon,
  "WindowFrameOpenIcon": WindowFrameOpenIcon,
  "WindowIcon": WindowIcon,
  "WindowMaximizeIcon": WindowMaximizeIcon,
  "WindowMinimizeIcon": WindowMinimizeIcon,
  "WindowRestoreIcon": WindowRestoreIcon,
};
