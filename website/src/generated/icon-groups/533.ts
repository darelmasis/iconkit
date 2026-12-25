import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { WeeblyIcon } from "iconkit/icons/WeeblyIcon";
import { WeiboIcon } from "iconkit/icons/WeiboIcon";
import { WeightHangingIcon } from "iconkit/icons/WeightHangingIcon";
import { WeightIcon } from "iconkit/icons/WeightIcon";
import { WeixinIcon } from "iconkit/icons/WeixinIcon";
import { WhaleIcon } from "iconkit/icons/WhaleIcon";
import { WhatsappIcon } from "iconkit/icons/WhatsappIcon";
import { WheatAltIcon } from "iconkit/icons/WheatAltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "WeeblyIcon": WeeblyIcon,
  "WeiboIcon": WeiboIcon,
  "WeightHangingIcon": WeightHangingIcon,
  "WeightIcon": WeightIcon,
  "WeixinIcon": WeixinIcon,
  "WhaleIcon": WhaleIcon,
  "WhatsappIcon": WhatsappIcon,
  "WheatAltIcon": WheatAltIcon,
};
