import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ComputerClassicIconLight as ComputerClassicIconLightClassic, ComputerClassicIconRegular as ComputerClassicIconRegularClassic, ComputerClassicIconSolid as ComputerClassicIconSolidClassic, ComputerClassicIconThin as ComputerClassicIconThinClassic } from "../static/classic/c.js";
import { ComputerClassicIconDefault as ComputerClassicIconDefaultDuotone, ComputerClassicIconLight as ComputerClassicIconLightDuotone, ComputerClassicIconRegular as ComputerClassicIconRegularDuotone, ComputerClassicIconThin as ComputerClassicIconThinDuotone } from "../static/duotone/c.js";
import { ComputerClassicIconRegular as ComputerClassicIconRegularPixel } from "../static/pixel/c.js";
import { ComputerClassicIconLight as ComputerClassicIconLightSharp, ComputerClassicIconRegular as ComputerClassicIconRegularSharp, ComputerClassicIconSolid as ComputerClassicIconSolidSharp, ComputerClassicIconThin as ComputerClassicIconThinSharp } from "../static/sharp/c.js";
import { ComputerClassicIconLight as ComputerClassicIconLightSharpDuotone, ComputerClassicIconRegular as ComputerClassicIconRegularSharpDuotone, ComputerClassicIconSolid as ComputerClassicIconSolidSharpDuotone, ComputerClassicIconThin as ComputerClassicIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { ComputerClassicIconDuoSemibold as ComputerClassicIconDuoSemiboldUtility, ComputerClassicIconFillSemibold as ComputerClassicIconFillSemiboldUtility, ComputerClassicIconSemibold as ComputerClassicIconSemiboldUtility } from "../static/utility/c.js";
import { ComputerClassicIconSemibold as ComputerClassicIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ComputerClassicIconLightClassic,
    "regular": ComputerClassicIconRegularClassic,
    "solid": ComputerClassicIconSolidClassic,
    "thin": ComputerClassicIconThinClassic,
  },
  "duotone": {
    "default": ComputerClassicIconDefaultDuotone,
    "light": ComputerClassicIconLightDuotone,
    "regular": ComputerClassicIconRegularDuotone,
    "thin": ComputerClassicIconThinDuotone,
  },
  "pixel": {
    "regular": ComputerClassicIconRegularPixel,
  },
  "sharp": {
    "light": ComputerClassicIconLightSharp,
    "regular": ComputerClassicIconRegularSharp,
    "solid": ComputerClassicIconSolidSharp,
    "thin": ComputerClassicIconThinSharp,
  },
  "sharp-duotone": {
    "light": ComputerClassicIconLightSharpDuotone,
    "regular": ComputerClassicIconRegularSharpDuotone,
    "solid": ComputerClassicIconSolidSharpDuotone,
    "thin": ComputerClassicIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": ComputerClassicIconDuoSemiboldUtility,
    "fill-semibold": ComputerClassicIconFillSemiboldUtility,
    "semibold": ComputerClassicIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": ComputerClassicIconSemiboldWhiteboard,
  },
};

export const ComputerClassicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
