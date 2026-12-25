import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HoseReelIconLight as HoseReelIconLightClassic, HoseReelIconRegular as HoseReelIconRegularClassic, HoseReelIconSolid as HoseReelIconSolidClassic, HoseReelIconThin as HoseReelIconThinClassic } from "../static/classic/h.js";
import { HoseReelIconDefault as HoseReelIconDefaultDuotone, HoseReelIconLight as HoseReelIconLightDuotone, HoseReelIconRegular as HoseReelIconRegularDuotone, HoseReelIconThin as HoseReelIconThinDuotone } from "../static/duotone/h.js";
import { HoseReelIconLight as HoseReelIconLightSharp, HoseReelIconRegular as HoseReelIconRegularSharp, HoseReelIconSolid as HoseReelIconSolidSharp, HoseReelIconThin as HoseReelIconThinSharp } from "../static/sharp/h.js";
import { HoseReelIconLight as HoseReelIconLightSharpDuotone, HoseReelIconRegular as HoseReelIconRegularSharpDuotone, HoseReelIconSolid as HoseReelIconSolidSharpDuotone, HoseReelIconThin as HoseReelIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HoseReelIconLightClassic,
    "regular": HoseReelIconRegularClassic,
    "solid": HoseReelIconSolidClassic,
    "thin": HoseReelIconThinClassic,
  },
  "duotone": {
    "default": HoseReelIconDefaultDuotone,
    "light": HoseReelIconLightDuotone,
    "regular": HoseReelIconRegularDuotone,
    "thin": HoseReelIconThinDuotone,
  },
  "sharp": {
    "light": HoseReelIconLightSharp,
    "regular": HoseReelIconRegularSharp,
    "solid": HoseReelIconSolidSharp,
    "thin": HoseReelIconThinSharp,
  },
  "sharp-duotone": {
    "light": HoseReelIconLightSharpDuotone,
    "regular": HoseReelIconRegularSharpDuotone,
    "solid": HoseReelIconSolidSharpDuotone,
    "thin": HoseReelIconThinSharpDuotone,
  },
};

export const HoseReelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
