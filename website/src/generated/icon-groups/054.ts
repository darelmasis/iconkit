import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { BlindsOpenIcon } from "iconkit/icons/BlindsOpenIcon";
import { BlindsRaisedIcon } from "iconkit/icons/BlindsRaisedIcon";
import { BlockBrickFireIcon } from "iconkit/icons/BlockBrickFireIcon";
import { BlockBrickIcon } from "iconkit/icons/BlockBrickIcon";
import { BlockIcon } from "iconkit/icons/BlockIcon";
import { BlockQuestionIcon } from "iconkit/icons/BlockQuestionIcon";
import { BlockQuoteIcon } from "iconkit/icons/BlockQuoteIcon";
import { BlogIcon } from "iconkit/icons/BlogIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "BlindsOpenIcon": BlindsOpenIcon,
  "BlindsRaisedIcon": BlindsRaisedIcon,
  "BlockBrickFireIcon": BlockBrickFireIcon,
  "BlockBrickIcon": BlockBrickIcon,
  "BlockIcon": BlockIcon,
  "BlockQuestionIcon": BlockQuestionIcon,
  "BlockQuoteIcon": BlockQuoteIcon,
  "BlogIcon": BlogIcon,
};
