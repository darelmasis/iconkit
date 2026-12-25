import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { InfoIcon } from "iconkit/icons/InfoIcon";
import { InfoSquareIcon } from "iconkit/icons/InfoSquareIcon";
import { InhalerIcon } from "iconkit/icons/InhalerIcon";
import { InputNumericIcon } from "iconkit/icons/InputNumericIcon";
import { InputPasswordIcon } from "iconkit/icons/InputPasswordIcon";
import { InputPipeIcon } from "iconkit/icons/InputPipeIcon";
import { InputTextIcon } from "iconkit/icons/InputTextIcon";
import { InstagramIcon } from "iconkit/icons/InstagramIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "InfoIcon": InfoIcon,
  "InfoSquareIcon": InfoSquareIcon,
  "InhalerIcon": InhalerIcon,
  "InputNumericIcon": InputNumericIcon,
  "InputPasswordIcon": InputPasswordIcon,
  "InputPipeIcon": InputPipeIcon,
  "InputTextIcon": InputTextIcon,
  "InstagramIcon": InstagramIcon,
};
