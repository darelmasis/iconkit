import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { HouseUnlockIcon } from "iconkit/icons/HouseUnlockIcon";
import { HouseWindowIcon } from "iconkit/icons/HouseWindowIcon";
import { HouzzIcon } from "iconkit/icons/HouzzIcon";
import { HryvniaIcon } from "iconkit/icons/HryvniaIcon";
import { Html5Icon } from "iconkit/icons/Html5Icon";
import { HubspotIcon } from "iconkit/icons/HubspotIcon";
import { HuggingFaceIcon } from "iconkit/icons/HuggingFaceIcon";
import { HurricaneIcon } from "iconkit/icons/HurricaneIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "HouseUnlockIcon": HouseUnlockIcon,
  "HouseWindowIcon": HouseWindowIcon,
  "HouzzIcon": HouzzIcon,
  "HryvniaIcon": HryvniaIcon,
  "Html5Icon": Html5Icon,
  "HubspotIcon": HubspotIcon,
  "HuggingFaceIcon": HuggingFaceIcon,
  "HurricaneIcon": HurricaneIcon,
};
