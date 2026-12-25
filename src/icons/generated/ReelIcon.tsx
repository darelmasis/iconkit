import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ReelIconLight as ReelIconLightClassic, ReelIconRegular as ReelIconRegularClassic, ReelIconSolid as ReelIconSolidClassic, ReelIconThin as ReelIconThinClassic } from "../static/classic/r.js";
import { ReelIconDefault as ReelIconDefaultDuotone, ReelIconLight as ReelIconLightDuotone, ReelIconRegular as ReelIconRegularDuotone, ReelIconThin as ReelIconThinDuotone } from "../static/duotone/r.js";
import { ReelIconLight as ReelIconLightSharp, ReelIconRegular as ReelIconRegularSharp, ReelIconSolid as ReelIconSolidSharp, ReelIconThin as ReelIconThinSharp } from "../static/sharp/r.js";
import { ReelIconLight as ReelIconLightSharpDuotone, ReelIconRegular as ReelIconRegularSharpDuotone, ReelIconSolid as ReelIconSolidSharpDuotone, ReelIconThin as ReelIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ReelIconLightClassic,
    "regular": ReelIconRegularClassic,
    "solid": ReelIconSolidClassic,
    "thin": ReelIconThinClassic,
  },
  "duotone": {
    "default": ReelIconDefaultDuotone,
    "light": ReelIconLightDuotone,
    "regular": ReelIconRegularDuotone,
    "thin": ReelIconThinDuotone,
  },
  "sharp": {
    "light": ReelIconLightSharp,
    "regular": ReelIconRegularSharp,
    "solid": ReelIconSolidSharp,
    "thin": ReelIconThinSharp,
  },
  "sharp-duotone": {
    "light": ReelIconLightSharpDuotone,
    "regular": ReelIconRegularSharpDuotone,
    "solid": ReelIconSolidSharpDuotone,
    "thin": ReelIconThinSharpDuotone,
  },
};

export const ReelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
