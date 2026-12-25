import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { YIcon } from "iconkit/icons/YIcon";
import { YahooIcon } from "iconkit/icons/YahooIcon";
import { YammerIcon } from "iconkit/icons/YammerIcon";
import { YandexIcon } from "iconkit/icons/YandexIcon";
import { YandexInternationalIcon } from "iconkit/icons/YandexInternationalIcon";
import { YarnIcon } from "iconkit/icons/YarnIcon";
import { YelpIcon } from "iconkit/icons/YelpIcon";
import { YinYangIcon } from "iconkit/icons/YinYangIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "YIcon": YIcon,
  "YahooIcon": YahooIcon,
  "YammerIcon": YammerIcon,
  "YandexIcon": YandexIcon,
  "YandexInternationalIcon": YandexInternationalIcon,
  "YarnIcon": YarnIcon,
  "YelpIcon": YelpIcon,
  "YinYangIcon": YinYangIcon,
};
