import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonCarryIcon } from "iconkit/icons/PersonCarryIcon";
import { PersonChalkboardIcon } from "iconkit/icons/PersonChalkboardIcon";
import { PersonCircleCheckIcon } from "iconkit/icons/PersonCircleCheckIcon";
import { PersonCircleExclamationIcon } from "iconkit/icons/PersonCircleExclamationIcon";
import { PersonCircleMinusIcon } from "iconkit/icons/PersonCircleMinusIcon";
import { PersonCirclePlusIcon } from "iconkit/icons/PersonCirclePlusIcon";
import { PersonCircleQuestionIcon } from "iconkit/icons/PersonCircleQuestionIcon";
import { PersonCircleXmarkIcon } from "iconkit/icons/PersonCircleXmarkIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonCarryIcon": PersonCarryIcon,
  "PersonChalkboardIcon": PersonChalkboardIcon,
  "PersonCircleCheckIcon": PersonCircleCheckIcon,
  "PersonCircleExclamationIcon": PersonCircleExclamationIcon,
  "PersonCircleMinusIcon": PersonCircleMinusIcon,
  "PersonCirclePlusIcon": PersonCirclePlusIcon,
  "PersonCircleQuestionIcon": PersonCircleQuestionIcon,
  "PersonCircleXmarkIcon": PersonCircleXmarkIcon,
};
