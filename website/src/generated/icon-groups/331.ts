import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MicrowaveIcon } from "iconkit/icons/MicrowaveIcon";
import { MidiIcon } from "iconkit/icons/MidiIcon";
import { MillSignIcon } from "iconkit/icons/MillSignIcon";
import { MintbitIcon } from "iconkit/icons/MintbitIcon";
import { MinusIcon } from "iconkit/icons/MinusIcon";
import { MinusOctagonIcon } from "iconkit/icons/MinusOctagonIcon";
import { MinusSquareIcon } from "iconkit/icons/MinusSquareIcon";
import { MistletoeIcon } from "iconkit/icons/MistletoeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MicrowaveIcon": MicrowaveIcon,
  "MidiIcon": MidiIcon,
  "MillSignIcon": MillSignIcon,
  "MintbitIcon": MintbitIcon,
  "MinusIcon": MinusIcon,
  "MinusOctagonIcon": MinusOctagonIcon,
  "MinusSquareIcon": MinusSquareIcon,
  "MistletoeIcon": MistletoeIcon,
};
