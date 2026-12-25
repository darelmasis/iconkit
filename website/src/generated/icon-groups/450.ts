import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { SquareMicrophoneIcon } from "iconkit/icons/SquareMicrophoneIcon";
import { SquareMillIcon } from "iconkit/icons/SquareMillIcon";
import { SquareNIcon } from "iconkit/icons/SquareNIcon";
import { SquareNairaIcon } from "iconkit/icons/SquareNairaIcon";
import { SquareNfiIcon } from "iconkit/icons/SquareNfiIcon";
import { SquareNorwegianKroneIcon } from "iconkit/icons/SquareNorwegianKroneIcon";
import { SquareOIcon } from "iconkit/icons/SquareOIcon";
import { SquarePIcon } from "iconkit/icons/SquarePIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "SquareMicrophoneIcon": SquareMicrophoneIcon,
  "SquareMillIcon": SquareMillIcon,
  "SquareNIcon": SquareNIcon,
  "SquareNairaIcon": SquareNairaIcon,
  "SquareNfiIcon": SquareNfiIcon,
  "SquareNorwegianKroneIcon": SquareNorwegianKroneIcon,
  "SquareOIcon": SquareOIcon,
  "SquarePIcon": SquarePIcon,
};
