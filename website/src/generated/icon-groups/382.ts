import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PixivIcon } from "iconkit/icons/PixivIcon";
import { PizzaIcon } from "iconkit/icons/PizzaIcon";
import { PizzaSliceIcon } from "iconkit/icons/PizzaSliceIcon";
import { PlaceOfWorshipIcon } from "iconkit/icons/PlaceOfWorshipIcon";
import { PlaneAltIcon } from "iconkit/icons/PlaneAltIcon";
import { PlaneArrivalIcon } from "iconkit/icons/PlaneArrivalIcon";
import { PlaneCircleCheckIcon } from "iconkit/icons/PlaneCircleCheckIcon";
import { PlaneCircleExclamationIcon } from "iconkit/icons/PlaneCircleExclamationIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PixivIcon": PixivIcon,
  "PizzaIcon": PizzaIcon,
  "PizzaSliceIcon": PizzaSliceIcon,
  "PlaceOfWorshipIcon": PlaceOfWorshipIcon,
  "PlaneAltIcon": PlaneAltIcon,
  "PlaneArrivalIcon": PlaneArrivalIcon,
  "PlaneCircleCheckIcon": PlaneCircleCheckIcon,
  "PlaneCircleExclamationIcon": PlaneCircleExclamationIcon,
};
