import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DollyIconLight as DollyIconLightClassic, DollyIconRegular as DollyIconRegularClassic, DollyIconSolid as DollyIconSolidClassic, DollyIconThin as DollyIconThinClassic } from "../static/classic/d.js";
import { DollyIconDefault as DollyIconDefaultDuotone, DollyIconLight as DollyIconLightDuotone, DollyIconRegular as DollyIconRegularDuotone, DollyIconThin as DollyIconThinDuotone } from "../static/duotone/d.js";
import { DollyIconLight as DollyIconLightSharp, DollyIconRegular as DollyIconRegularSharp, DollyIconSolid as DollyIconSolidSharp, DollyIconThin as DollyIconThinSharp } from "../static/sharp/d.js";
import { DollyIconLight as DollyIconLightSharpDuotone, DollyIconRegular as DollyIconRegularSharpDuotone, DollyIconSolid as DollyIconSolidSharpDuotone, DollyIconThin as DollyIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DollyIconLightClassic,
    "regular": DollyIconRegularClassic,
    "solid": DollyIconSolidClassic,
    "thin": DollyIconThinClassic,
  },
  "duotone": {
    "default": DollyIconDefaultDuotone,
    "light": DollyIconLightDuotone,
    "regular": DollyIconRegularDuotone,
    "thin": DollyIconThinDuotone,
  },
  "sharp": {
    "light": DollyIconLightSharp,
    "regular": DollyIconRegularSharp,
    "solid": DollyIconSolidSharp,
    "thin": DollyIconThinSharp,
  },
  "sharp-duotone": {
    "light": DollyIconLightSharpDuotone,
    "regular": DollyIconRegularSharpDuotone,
    "solid": DollyIconSolidSharpDuotone,
    "thin": DollyIconThinSharpDuotone,
  },
};

export const DollyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
