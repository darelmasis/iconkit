import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { UsersLineIcon } from "iconkit/icons/UsersLineIcon";
import { UsersMedicalIcon } from "iconkit/icons/UsersMedicalIcon";
import { UsersRaysIcon } from "iconkit/icons/UsersRaysIcon";
import { UsersRectangleIcon } from "iconkit/icons/UsersRectangleIcon";
import { UsersSlashIcon } from "iconkit/icons/UsersSlashIcon";
import { UsersViewfinderIcon } from "iconkit/icons/UsersViewfinderIcon";
import { UspsIcon } from "iconkit/icons/UspsIcon";
import { UssunnahIcon } from "iconkit/icons/UssunnahIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "UsersLineIcon": UsersLineIcon,
  "UsersMedicalIcon": UsersMedicalIcon,
  "UsersRaysIcon": UsersRaysIcon,
  "UsersRectangleIcon": UsersRectangleIcon,
  "UsersSlashIcon": UsersSlashIcon,
  "UsersViewfinderIcon": UsersViewfinderIcon,
  "UspsIcon": UspsIcon,
  "UssunnahIcon": UssunnahIcon,
};
