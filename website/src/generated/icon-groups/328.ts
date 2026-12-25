import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MessageHeartIcon } from "iconkit/icons/MessageHeartIcon";
import { MessageQuestionIcon } from "iconkit/icons/MessageQuestionIcon";
import { MessageSmsIcon } from "iconkit/icons/MessageSmsIcon";
import { MessageWaveformIcon } from "iconkit/icons/MessageWaveformIcon";
import { MessagesQuestionIcon } from "iconkit/icons/MessagesQuestionIcon";
import { MetaIcon } from "iconkit/icons/MetaIcon";
import { MeteorIcon } from "iconkit/icons/MeteorIcon";
import { MeterBoltIcon } from "iconkit/icons/MeterBoltIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MessageHeartIcon": MessageHeartIcon,
  "MessageQuestionIcon": MessageQuestionIcon,
  "MessageSmsIcon": MessageSmsIcon,
  "MessageWaveformIcon": MessageWaveformIcon,
  "MessagesQuestionIcon": MessagesQuestionIcon,
  "MetaIcon": MetaIcon,
  "MeteorIcon": MeteorIcon,
  "MeterBoltIcon": MeterBoltIcon,
};
