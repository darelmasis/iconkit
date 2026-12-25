import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ConveyorBeltEmptyIcon } from "iconkit/icons/ConveyorBeltEmptyIcon";
import { ConveyorBeltIcon } from "iconkit/icons/ConveyorBeltIcon";
import { CookieBiteIcon } from "iconkit/icons/CookieBiteIcon";
import { CookieIcon } from "iconkit/icons/CookieIcon";
import { CopilotIcon } from "iconkit/icons/CopilotIcon";
import { CopyIcon } from "iconkit/icons/CopyIcon";
import { CopyrightIcon } from "iconkit/icons/CopyrightIcon";
import { CornIcon } from "iconkit/icons/CornIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ConveyorBeltEmptyIcon": ConveyorBeltEmptyIcon,
  "ConveyorBeltIcon": ConveyorBeltIcon,
  "CookieBiteIcon": CookieBiteIcon,
  "CookieIcon": CookieIcon,
  "CopilotIcon": CopilotIcon,
  "CopyIcon": CopyIcon,
  "CopyrightIcon": CopyrightIcon,
  "CornIcon": CornIcon,
};
