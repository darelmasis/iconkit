import type { ComponentType } from "react";
import type { IconProps } from "iconkit";
import { JsIcon } from "iconkit/icons/JsIcon";
import { JsSquareIcon } from "iconkit/icons/JsSquareIcon";
import { JsfiddleIcon } from "iconkit/icons/JsfiddleIcon";
import { JugBottleIcon } from "iconkit/icons/JugBottleIcon";
import { JugDetergentIcon } from "iconkit/icons/JugDetergentIcon";
import { JugIcon } from "iconkit/icons/JugIcon";
import { JuliaIcon } from "iconkit/icons/JuliaIcon";
import { JxlIcon } from "iconkit/icons/JxlIcon";

export const ICON_GROUP: Record<string, ComponentType<IconProps>> = {
  "JsIcon": JsIcon,
  "JsSquareIcon": JsSquareIcon,
  "JsfiddleIcon": JsfiddleIcon,
  "JugBottleIcon": JugBottleIcon,
  "JugDetergentIcon": JugDetergentIcon,
  "JugIcon": JugIcon,
  "JuliaIcon": JuliaIcon,
  "JxlIcon": JxlIcon,
};
