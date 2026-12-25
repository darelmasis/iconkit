import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { CoinsIcon } from "iconkit/icons/CoinsIcon";
import { ColonIcon } from "iconkit/icons/ColonIcon";
import { ColonSignIcon } from "iconkit/icons/ColonSignIcon";
import { Columns3Icon } from "iconkit/icons/Columns3Icon";
import { ColumnsIcon } from "iconkit/icons/ColumnsIcon";
import { CometIcon } from "iconkit/icons/CometIcon";
import { CommaIcon } from "iconkit/icons/CommaIcon";
import { CommandIcon } from "iconkit/icons/CommandIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "CoinsIcon": CoinsIcon,
  "ColonIcon": ColonIcon,
  "ColonSignIcon": ColonSignIcon,
  "Columns3Icon": Columns3Icon,
  "ColumnsIcon": ColumnsIcon,
  "CometIcon": CometIcon,
  "CommaIcon": CommaIcon,
  "CommandIcon": CommandIcon,
};
