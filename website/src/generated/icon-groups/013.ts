import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { ArrowAltSquareDownIcon } from "iconkit/icons/ArrowAltSquareDownIcon";
import { ArrowAltSquareLeftIcon } from "iconkit/icons/ArrowAltSquareLeftIcon";
import { ArrowAltSquareRightIcon } from "iconkit/icons/ArrowAltSquareRightIcon";
import { ArrowAltSquareUpIcon } from "iconkit/icons/ArrowAltSquareUpIcon";
import { ArrowAltToBottomIcon } from "iconkit/icons/ArrowAltToBottomIcon";
import { ArrowAltToLeftIcon } from "iconkit/icons/ArrowAltToLeftIcon";
import { ArrowAltToRightIcon } from "iconkit/icons/ArrowAltToRightIcon";
import { ArrowAltToTopIcon } from "iconkit/icons/ArrowAltToTopIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "ArrowAltSquareDownIcon": ArrowAltSquareDownIcon,
  "ArrowAltSquareLeftIcon": ArrowAltSquareLeftIcon,
  "ArrowAltSquareRightIcon": ArrowAltSquareRightIcon,
  "ArrowAltSquareUpIcon": ArrowAltSquareUpIcon,
  "ArrowAltToBottomIcon": ArrowAltToBottomIcon,
  "ArrowAltToLeftIcon": ArrowAltToLeftIcon,
  "ArrowAltToRightIcon": ArrowAltToRightIcon,
  "ArrowAltToTopIcon": ArrowAltToTopIcon,
};
