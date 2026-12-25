import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MendeleyIcon } from "iconkit/icons/MendeleyIcon";
import { MenorahIcon } from "iconkit/icons/MenorahIcon";
import { MercuryIcon } from "iconkit/icons/MercuryIcon";
import { MergeIcon } from "iconkit/icons/MergeIcon";
import { MessageArrowUpRightIcon } from "iconkit/icons/MessageArrowUpRightIcon";
import { MessageBotIcon } from "iconkit/icons/MessageBotIcon";
import { MessageCodeIcon } from "iconkit/icons/MessageCodeIcon";
import { MessageDotIcon } from "iconkit/icons/MessageDotIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MendeleyIcon": MendeleyIcon,
  "MenorahIcon": MenorahIcon,
  "MercuryIcon": MercuryIcon,
  "MergeIcon": MergeIcon,
  "MessageArrowUpRightIcon": MessageArrowUpRightIcon,
  "MessageBotIcon": MessageBotIcon,
  "MessageCodeIcon": MessageCodeIcon,
  "MessageDotIcon": MessageDotIcon,
};
