import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { RefrigeratorIcon } from "iconkit/icons/RefrigeratorIcon";
import { RegisteredIcon } from "iconkit/icons/RegisteredIcon";
import { RemoteIcon } from "iconkit/icons/RemoteIcon";
import { RemoveFormatIcon } from "iconkit/icons/RemoveFormatIcon";
import { RendactIcon } from "iconkit/icons/RendactIcon";
import { RenminbiSignIcon } from "iconkit/icons/RenminbiSignIcon";
import { RenrenIcon } from "iconkit/icons/RenrenIcon";
import { Repeat1Icon } from "iconkit/icons/Repeat1Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "RefrigeratorIcon": RefrigeratorIcon,
  "RegisteredIcon": RegisteredIcon,
  "RemoteIcon": RemoteIcon,
  "RemoveFormatIcon": RemoveFormatIcon,
  "RendactIcon": RendactIcon,
  "RenminbiSignIcon": RenminbiSignIcon,
  "RenrenIcon": RenrenIcon,
  "Repeat1Icon": Repeat1Icon,
};
