import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { List12IconLight as List12IconLightClassic, List12IconRegular as List12IconRegularClassic, List12IconSolid as List12IconSolidClassic, List12IconThin as List12IconThinClassic } from "../static/classic/l.js";
import { List12IconDefault as List12IconDefaultDuotone, List12IconLight as List12IconLightDuotone, List12IconRegular as List12IconRegularDuotone, List12IconThin as List12IconThinDuotone } from "../static/duotone/l.js";
import { List12IconDuoRegular as List12IconDuoRegularJelly, List12IconFillRegular as List12IconFillRegularJelly, List12IconRegular as List12IconRegularJelly } from "../static/jelly/l.js";
import { List12IconLight as List12IconLightSharp, List12IconRegular as List12IconRegularSharp, List12IconSolid as List12IconSolidSharp, List12IconThin as List12IconThinSharp } from "../static/sharp/l.js";
import { List12IconLight as List12IconLightSharpDuotone, List12IconRegular as List12IconRegularSharpDuotone, List12IconSolid as List12IconSolidSharpDuotone, List12IconThin as List12IconThinSharpDuotone } from "../static/sharp-duotone/l.js";
import { List12IconDuoSemibold as List12IconDuoSemiboldUtility, List12IconFillSemibold as List12IconFillSemiboldUtility, List12IconSemibold as List12IconSemiboldUtility } from "../static/utility/l.js";
import { List12IconSemibold as List12IconSemiboldWhiteboard } from "../static/whiteboard/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": List12IconLightClassic,
    "regular": List12IconRegularClassic,
    "solid": List12IconSolidClassic,
    "thin": List12IconThinClassic,
  },
  "duotone": {
    "default": List12IconDefaultDuotone,
    "light": List12IconLightDuotone,
    "regular": List12IconRegularDuotone,
    "thin": List12IconThinDuotone,
  },
  "jelly": {
    "duo-regular": List12IconDuoRegularJelly,
    "fill-regular": List12IconFillRegularJelly,
    "regular": List12IconRegularJelly,
  },
  "sharp": {
    "light": List12IconLightSharp,
    "regular": List12IconRegularSharp,
    "solid": List12IconSolidSharp,
    "thin": List12IconThinSharp,
  },
  "sharp-duotone": {
    "light": List12IconLightSharpDuotone,
    "regular": List12IconRegularSharpDuotone,
    "solid": List12IconSolidSharpDuotone,
    "thin": List12IconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": List12IconDuoSemiboldUtility,
    "fill-semibold": List12IconFillSemiboldUtility,
    "semibold": List12IconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": List12IconSemiboldWhiteboard,
  },
};

export const List12Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
