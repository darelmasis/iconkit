import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FerrisWheelIconLight as FerrisWheelIconLightClassic, FerrisWheelIconRegular as FerrisWheelIconRegularClassic, FerrisWheelIconSolid as FerrisWheelIconSolidClassic, FerrisWheelIconThin as FerrisWheelIconThinClassic } from "../static/classic/f.js";
import { FerrisWheelIconDefault as FerrisWheelIconDefaultDuotone, FerrisWheelIconLight as FerrisWheelIconLightDuotone, FerrisWheelIconRegular as FerrisWheelIconRegularDuotone, FerrisWheelIconThin as FerrisWheelIconThinDuotone } from "../static/duotone/f.js";
import { FerrisWheelIconLight as FerrisWheelIconLightSharp, FerrisWheelIconRegular as FerrisWheelIconRegularSharp, FerrisWheelIconSolid as FerrisWheelIconSolidSharp, FerrisWheelIconThin as FerrisWheelIconThinSharp } from "../static/sharp/f.js";
import { FerrisWheelIconLight as FerrisWheelIconLightSharpDuotone, FerrisWheelIconRegular as FerrisWheelIconRegularSharpDuotone, FerrisWheelIconSolid as FerrisWheelIconSolidSharpDuotone, FerrisWheelIconThin as FerrisWheelIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FerrisWheelIconLightClassic,
    "regular": FerrisWheelIconRegularClassic,
    "solid": FerrisWheelIconSolidClassic,
    "thin": FerrisWheelIconThinClassic,
  },
  "duotone": {
    "default": FerrisWheelIconDefaultDuotone,
    "light": FerrisWheelIconLightDuotone,
    "regular": FerrisWheelIconRegularDuotone,
    "thin": FerrisWheelIconThinDuotone,
  },
  "sharp": {
    "light": FerrisWheelIconLightSharp,
    "regular": FerrisWheelIconRegularSharp,
    "solid": FerrisWheelIconSolidSharp,
    "thin": FerrisWheelIconThinSharp,
  },
  "sharp-duotone": {
    "light": FerrisWheelIconLightSharpDuotone,
    "regular": FerrisWheelIconRegularSharpDuotone,
    "solid": FerrisWheelIconSolidSharpDuotone,
    "thin": FerrisWheelIconThinSharpDuotone,
  },
};

export const FerrisWheelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
