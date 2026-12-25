import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { JediOrderIcon } from "iconkit/icons/JediOrderIcon";
import { JenkinsIcon } from "iconkit/icons/JenkinsIcon";
import { JetFighterUpIcon } from "iconkit/icons/JetFighterUpIcon";
import { JiraIcon } from "iconkit/icons/JiraIcon";
import { JogetIcon } from "iconkit/icons/JogetIcon";
import { JointIcon } from "iconkit/icons/JointIcon";
import { JoomlaIcon } from "iconkit/icons/JoomlaIcon";
import { JoystickIcon } from "iconkit/icons/JoystickIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "JediOrderIcon": JediOrderIcon,
  "JenkinsIcon": JenkinsIcon,
  "JetFighterUpIcon": JetFighterUpIcon,
  "JiraIcon": JiraIcon,
  "JogetIcon": JogetIcon,
  "JointIcon": JointIcon,
  "JoomlaIcon": JoomlaIcon,
  "JoystickIcon": JoystickIcon,
};
