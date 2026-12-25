import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { MailReplyIcon } from "iconkit/icons/MailReplyIcon";
import { MailboxFlagUpIcon } from "iconkit/icons/MailboxFlagUpIcon";
import { MailboxIcon } from "iconkit/icons/MailboxIcon";
import { MailboxOpenEmptyIcon } from "iconkit/icons/MailboxOpenEmptyIcon";
import { MailboxOpenLetterIcon } from "iconkit/icons/MailboxOpenLetterIcon";
import { MailchimpIcon } from "iconkit/icons/MailchimpIcon";
import { MakiRollIcon } from "iconkit/icons/MakiRollIcon";
import { MalaysianRinggitSignIcon } from "iconkit/icons/MalaysianRinggitSignIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "MailReplyIcon": MailReplyIcon,
  "MailboxFlagUpIcon": MailboxFlagUpIcon,
  "MailboxIcon": MailboxIcon,
  "MailboxOpenEmptyIcon": MailboxOpenEmptyIcon,
  "MailboxOpenLetterIcon": MailboxOpenLetterIcon,
  "MailchimpIcon": MailchimpIcon,
  "MakiRollIcon": MakiRollIcon,
  "MalaysianRinggitSignIcon": MalaysianRinggitSignIcon,
};
