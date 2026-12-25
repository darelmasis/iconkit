import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UserPoliceTieIcon } from "iconkit/icons/UserPoliceTieIcon";
import { UserQuestionIcon } from "iconkit/icons/UserQuestionIcon";
import { UserRobotIcon } from "iconkit/icons/UserRobotIcon";
import { UserRobotXmarksIcon } from "iconkit/icons/UserRobotXmarksIcon";
import { UserSecretIcon } from "iconkit/icons/UserSecretIcon";
import { UserShakespeareIcon } from "iconkit/icons/UserShakespeareIcon";
import { UserShieldIcon } from "iconkit/icons/UserShieldIcon";
import { UserSithIcon } from "iconkit/icons/UserSithIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UserPoliceTieIcon": UserPoliceTieIcon,
  "UserQuestionIcon": UserQuestionIcon,
  "UserRobotIcon": UserRobotIcon,
  "UserRobotXmarksIcon": UserRobotXmarksIcon,
  "UserSecretIcon": UserSecretIcon,
  "UserShakespeareIcon": UserShakespeareIcon,
  "UserShieldIcon": UserShieldIcon,
  "UserSithIcon": UserSithIcon,
};
