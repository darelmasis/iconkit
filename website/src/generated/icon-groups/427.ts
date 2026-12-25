import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { Signal3Icon } from "iconkit/icons/Signal3Icon";
import { Signal4Icon } from "iconkit/icons/Signal4Icon";
import { SignalAlt1Icon } from "iconkit/icons/SignalAlt1Icon";
import { SignalAlt2Icon } from "iconkit/icons/SignalAlt2Icon";
import { SignalAlt3Icon } from "iconkit/icons/SignalAlt3Icon";
import { SignalAltIcon } from "iconkit/icons/SignalAltIcon";
import { SignalAltSlashIcon } from "iconkit/icons/SignalAltSlashIcon";
import { SignalIcon } from "iconkit/icons/SignalIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "Signal3Icon": Signal3Icon,
  "Signal4Icon": Signal4Icon,
  "SignalAlt1Icon": SignalAlt1Icon,
  "SignalAlt2Icon": SignalAlt2Icon,
  "SignalAlt3Icon": SignalAlt3Icon,
  "SignalAltIcon": SignalAltIcon,
  "SignalAltSlashIcon": SignalAltSlashIcon,
  "SignalIcon": SignalIcon,
};
