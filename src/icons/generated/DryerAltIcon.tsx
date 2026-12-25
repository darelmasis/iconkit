import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DryerAltIconLight as DryerAltIconLightClassic, DryerAltIconRegular as DryerAltIconRegularClassic, DryerAltIconSolid as DryerAltIconSolidClassic, DryerAltIconThin as DryerAltIconThinClassic } from "../static/classic/d.js";
import { DryerAltIconDefault as DryerAltIconDefaultDuotone, DryerAltIconLight as DryerAltIconLightDuotone, DryerAltIconRegular as DryerAltIconRegularDuotone, DryerAltIconThin as DryerAltIconThinDuotone } from "../static/duotone/d.js";
import { DryerAltIconLight as DryerAltIconLightSharp, DryerAltIconRegular as DryerAltIconRegularSharp, DryerAltIconSolid as DryerAltIconSolidSharp, DryerAltIconThin as DryerAltIconThinSharp } from "../static/sharp/d.js";
import { DryerAltIconLight as DryerAltIconLightSharpDuotone, DryerAltIconRegular as DryerAltIconRegularSharpDuotone, DryerAltIconSolid as DryerAltIconSolidSharpDuotone, DryerAltIconThin as DryerAltIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DryerAltIconLightClassic,
    "regular": DryerAltIconRegularClassic,
    "solid": DryerAltIconSolidClassic,
    "thin": DryerAltIconThinClassic,
  },
  "duotone": {
    "default": DryerAltIconDefaultDuotone,
    "light": DryerAltIconLightDuotone,
    "regular": DryerAltIconRegularDuotone,
    "thin": DryerAltIconThinDuotone,
  },
  "sharp": {
    "light": DryerAltIconLightSharp,
    "regular": DryerAltIconRegularSharp,
    "solid": DryerAltIconSolidSharp,
    "thin": DryerAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": DryerAltIconLightSharpDuotone,
    "regular": DryerAltIconRegularSharpDuotone,
    "solid": DryerAltIconSolidSharpDuotone,
    "thin": DryerAltIconThinSharpDuotone,
  },
};

export const DryerAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
