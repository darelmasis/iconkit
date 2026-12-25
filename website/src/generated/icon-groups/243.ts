import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { GeminiIcon } from "iconkit/icons/GeminiIcon";
import { GenderlessIcon } from "iconkit/icons/GenderlessIcon";
import { GetPocketIcon } from "iconkit/icons/GetPocketIcon";
import { GgCircleIcon } from "iconkit/icons/GgCircleIcon";
import { GgIcon } from "iconkit/icons/GgIcon";
import { GhostIcon } from "iconkit/icons/GhostIcon";
import { GifIcon } from "iconkit/icons/GifIcon";
import { GiftCardIcon } from "iconkit/icons/GiftCardIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "GeminiIcon": GeminiIcon,
  "GenderlessIcon": GenderlessIcon,
  "GetPocketIcon": GetPocketIcon,
  "GgCircleIcon": GgCircleIcon,
  "GgIcon": GgIcon,
  "GhostIcon": GhostIcon,
  "GifIcon": GifIcon,
  "GiftCardIcon": GiftCardIcon,
};
