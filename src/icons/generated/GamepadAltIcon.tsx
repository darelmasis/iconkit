import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GamepadAltIconLight as GamepadAltIconLightClassic, GamepadAltIconRegular as GamepadAltIconRegularClassic, GamepadAltIconSolid as GamepadAltIconSolidClassic, GamepadAltIconThin as GamepadAltIconThinClassic } from "../static/classic/g.js";
import { GamepadAltIconDefault as GamepadAltIconDefaultDuotone, GamepadAltIconLight as GamepadAltIconLightDuotone, GamepadAltIconRegular as GamepadAltIconRegularDuotone, GamepadAltIconThin as GamepadAltIconThinDuotone } from "../static/duotone/g.js";
import { GamepadAltIconLight as GamepadAltIconLightSharp, GamepadAltIconRegular as GamepadAltIconRegularSharp, GamepadAltIconSolid as GamepadAltIconSolidSharp, GamepadAltIconThin as GamepadAltIconThinSharp } from "../static/sharp/g.js";
import { GamepadAltIconLight as GamepadAltIconLightSharpDuotone, GamepadAltIconRegular as GamepadAltIconRegularSharpDuotone, GamepadAltIconSolid as GamepadAltIconSolidSharpDuotone, GamepadAltIconThin as GamepadAltIconThinSharpDuotone } from "../static/sharp-duotone/g.js";
import { GamepadAltIconDuoSemibold as GamepadAltIconDuoSemiboldUtility, GamepadAltIconFillSemibold as GamepadAltIconFillSemiboldUtility, GamepadAltIconSemibold as GamepadAltIconSemiboldUtility } from "../static/utility/g.js";
import { GamepadAltIconSemibold as GamepadAltIconSemiboldWhiteboard } from "../static/whiteboard/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GamepadAltIconLightClassic,
    "regular": GamepadAltIconRegularClassic,
    "solid": GamepadAltIconSolidClassic,
    "thin": GamepadAltIconThinClassic,
  },
  "duotone": {
    "default": GamepadAltIconDefaultDuotone,
    "light": GamepadAltIconLightDuotone,
    "regular": GamepadAltIconRegularDuotone,
    "thin": GamepadAltIconThinDuotone,
  },
  "sharp": {
    "light": GamepadAltIconLightSharp,
    "regular": GamepadAltIconRegularSharp,
    "solid": GamepadAltIconSolidSharp,
    "thin": GamepadAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": GamepadAltIconLightSharpDuotone,
    "regular": GamepadAltIconRegularSharpDuotone,
    "solid": GamepadAltIconSolidSharpDuotone,
    "thin": GamepadAltIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": GamepadAltIconDuoSemiboldUtility,
    "fill-semibold": GamepadAltIconFillSemiboldUtility,
    "semibold": GamepadAltIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": GamepadAltIconSemiboldWhiteboard,
  },
};

export const GamepadAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
