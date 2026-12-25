import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { TelegramIcon } from "iconkit/icons/TelegramIcon";
import { TelescopeIcon } from "iconkit/icons/TelescopeIcon";
import { TeletypeAnswerIcon } from "iconkit/icons/TeletypeAnswerIcon";
import { TeletypeIcon } from "iconkit/icons/TeletypeIcon";
import { TelevisionIcon } from "iconkit/icons/TelevisionIcon";
import { Temperature0Icon } from "iconkit/icons/Temperature0Icon";
import { Temperature1Icon } from "iconkit/icons/Temperature1Icon";
import { Temperature2Icon } from "iconkit/icons/Temperature2Icon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "TelegramIcon": TelegramIcon,
  "TelescopeIcon": TelescopeIcon,
  "TeletypeAnswerIcon": TeletypeAnswerIcon,
  "TeletypeIcon": TeletypeIcon,
  "TelevisionIcon": TelevisionIcon,
  "Temperature0Icon": Temperature0Icon,
  "Temperature1Icon": Temperature1Icon,
  "Temperature2Icon": Temperature2Icon,
};
