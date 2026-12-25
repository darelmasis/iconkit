import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScalpelIconLight as ScalpelIconLightClassic, ScalpelIconRegular as ScalpelIconRegularClassic, ScalpelIconSolid as ScalpelIconSolidClassic, ScalpelIconThin as ScalpelIconThinClassic } from "../static/classic/s.js";
import { ScalpelIconDefault as ScalpelIconDefaultDuotone, ScalpelIconLight as ScalpelIconLightDuotone, ScalpelIconRegular as ScalpelIconRegularDuotone, ScalpelIconThin as ScalpelIconThinDuotone } from "../static/duotone/s.js";
import { ScalpelIconLight as ScalpelIconLightSharp, ScalpelIconRegular as ScalpelIconRegularSharp, ScalpelIconSolid as ScalpelIconSolidSharp, ScalpelIconThin as ScalpelIconThinSharp } from "../static/sharp/s.js";
import { ScalpelIconLight as ScalpelIconLightSharpDuotone, ScalpelIconRegular as ScalpelIconRegularSharpDuotone, ScalpelIconSolid as ScalpelIconSolidSharpDuotone, ScalpelIconThin as ScalpelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScalpelIconLightClassic,
    "regular": ScalpelIconRegularClassic,
    "solid": ScalpelIconSolidClassic,
    "thin": ScalpelIconThinClassic,
  },
  "duotone": {
    "default": ScalpelIconDefaultDuotone,
    "light": ScalpelIconLightDuotone,
    "regular": ScalpelIconRegularDuotone,
    "thin": ScalpelIconThinDuotone,
  },
  "sharp": {
    "light": ScalpelIconLightSharp,
    "regular": ScalpelIconRegularSharp,
    "solid": ScalpelIconSolidSharp,
    "thin": ScalpelIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScalpelIconLightSharpDuotone,
    "regular": ScalpelIconRegularSharpDuotone,
    "solid": ScalpelIconSolidSharpDuotone,
    "thin": ScalpelIconThinSharpDuotone,
  },
};

export const ScalpelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
