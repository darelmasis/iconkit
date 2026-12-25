import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PersonWalkingDashedLineArrowRightIcon } from "iconkit/icons/PersonWalkingDashedLineArrowRightIcon";
import { PersonWalkingIcon } from "iconkit/icons/PersonWalkingIcon";
import { PersonWalkingLuggageIcon } from "iconkit/icons/PersonWalkingLuggageIcon";
import { PersonWaterArmsRaisedIcon } from "iconkit/icons/PersonWaterArmsRaisedIcon";
import { PersonWavingIcon } from "iconkit/icons/PersonWavingIcon";
import { PeruvianSolesSignIcon } from "iconkit/icons/PeruvianSolesSignIcon";
import { PesetaSignIcon } from "iconkit/icons/PesetaSignIcon";
import { PesoSignIcon } from "iconkit/icons/PesoSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PersonWalkingDashedLineArrowRightIcon": PersonWalkingDashedLineArrowRightIcon,
  "PersonWalkingIcon": PersonWalkingIcon,
  "PersonWalkingLuggageIcon": PersonWalkingLuggageIcon,
  "PersonWaterArmsRaisedIcon": PersonWaterArmsRaisedIcon,
  "PersonWavingIcon": PersonWavingIcon,
  "PeruvianSolesSignIcon": PeruvianSolesSignIcon,
  "PesetaSignIcon": PesetaSignIcon,
  "PesoSignIcon": PesoSignIcon,
};
