import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { PythonIcon } from "iconkit/icons/PythonIcon";
import { QIcon } from "iconkit/icons/QIcon";
import { QqIcon } from "iconkit/icons/QqIcon";
import { QrcodeIcon } from "iconkit/icons/QrcodeIcon";
import { QrcodeReadIcon } from "iconkit/icons/QrcodeReadIcon";
import { QuestionIcon } from "iconkit/icons/QuestionIcon";
import { QuestionSquareIcon } from "iconkit/icons/QuestionSquareIcon";
import { QuinscapeIcon } from "iconkit/icons/QuinscapeIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "PythonIcon": PythonIcon,
  "QIcon": QIcon,
  "QqIcon": QqIcon,
  "QrcodeIcon": QrcodeIcon,
  "QrcodeReadIcon": QrcodeReadIcon,
  "QuestionIcon": QuestionIcon,
  "QuestionSquareIcon": QuestionSquareIcon,
  "QuinscapeIcon": QuinscapeIcon,
};
