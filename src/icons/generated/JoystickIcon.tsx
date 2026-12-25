import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JoystickIconLight as JoystickIconLightClassic, JoystickIconRegular as JoystickIconRegularClassic, JoystickIconSolid as JoystickIconSolidClassic, JoystickIconThin as JoystickIconThinClassic } from "../static/classic/j.js";
import { JoystickIconDefault as JoystickIconDefaultDuotone, JoystickIconLight as JoystickIconLightDuotone, JoystickIconRegular as JoystickIconRegularDuotone, JoystickIconThin as JoystickIconThinDuotone } from "../static/duotone/j.js";
import { JoystickIconRegular as JoystickIconRegularPixel } from "../static/pixel/j.js";
import { JoystickIconLight as JoystickIconLightSharp, JoystickIconRegular as JoystickIconRegularSharp, JoystickIconSolid as JoystickIconSolidSharp, JoystickIconThin as JoystickIconThinSharp } from "../static/sharp/j.js";
import { JoystickIconLight as JoystickIconLightSharpDuotone, JoystickIconRegular as JoystickIconRegularSharpDuotone, JoystickIconSolid as JoystickIconSolidSharpDuotone, JoystickIconThin as JoystickIconThinSharpDuotone } from "../static/sharp-duotone/j.js";
import { JoystickIconDuoSemibold as JoystickIconDuoSemiboldUtility, JoystickIconFillSemibold as JoystickIconFillSemiboldUtility, JoystickIconSemibold as JoystickIconSemiboldUtility } from "../static/utility/j.js";
import { JoystickIconSemibold as JoystickIconSemiboldWhiteboard } from "../static/whiteboard/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JoystickIconLightClassic,
    "regular": JoystickIconRegularClassic,
    "solid": JoystickIconSolidClassic,
    "thin": JoystickIconThinClassic,
  },
  "duotone": {
    "default": JoystickIconDefaultDuotone,
    "light": JoystickIconLightDuotone,
    "regular": JoystickIconRegularDuotone,
    "thin": JoystickIconThinDuotone,
  },
  "pixel": {
    "regular": JoystickIconRegularPixel,
  },
  "sharp": {
    "light": JoystickIconLightSharp,
    "regular": JoystickIconRegularSharp,
    "solid": JoystickIconSolidSharp,
    "thin": JoystickIconThinSharp,
  },
  "sharp-duotone": {
    "light": JoystickIconLightSharpDuotone,
    "regular": JoystickIconRegularSharpDuotone,
    "solid": JoystickIconSolidSharpDuotone,
    "thin": JoystickIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": JoystickIconDuoSemiboldUtility,
    "fill-semibold": JoystickIconFillSemiboldUtility,
    "semibold": JoystickIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": JoystickIconSemiboldWhiteboard,
  },
};

export const JoystickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
