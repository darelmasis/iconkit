import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DollyEmptyIconLight as DollyEmptyIconLightClassic, DollyEmptyIconRegular as DollyEmptyIconRegularClassic, DollyEmptyIconSolid as DollyEmptyIconSolidClassic, DollyEmptyIconThin as DollyEmptyIconThinClassic } from "../static/classic/d.js";
import { DollyEmptyIconDefault as DollyEmptyIconDefaultDuotone, DollyEmptyIconLight as DollyEmptyIconLightDuotone, DollyEmptyIconRegular as DollyEmptyIconRegularDuotone, DollyEmptyIconThin as DollyEmptyIconThinDuotone } from "../static/duotone/d.js";
import { DollyEmptyIconLight as DollyEmptyIconLightSharp, DollyEmptyIconRegular as DollyEmptyIconRegularSharp, DollyEmptyIconSolid as DollyEmptyIconSolidSharp, DollyEmptyIconThin as DollyEmptyIconThinSharp } from "../static/sharp/d.js";
import { DollyEmptyIconLight as DollyEmptyIconLightSharpDuotone, DollyEmptyIconRegular as DollyEmptyIconRegularSharpDuotone, DollyEmptyIconSolid as DollyEmptyIconSolidSharpDuotone, DollyEmptyIconThin as DollyEmptyIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DollyEmptyIconLightClassic,
    "regular": DollyEmptyIconRegularClassic,
    "solid": DollyEmptyIconSolidClassic,
    "thin": DollyEmptyIconThinClassic,
  },
  "duotone": {
    "default": DollyEmptyIconDefaultDuotone,
    "light": DollyEmptyIconLightDuotone,
    "regular": DollyEmptyIconRegularDuotone,
    "thin": DollyEmptyIconThinDuotone,
  },
  "sharp": {
    "light": DollyEmptyIconLightSharp,
    "regular": DollyEmptyIconRegularSharp,
    "solid": DollyEmptyIconSolidSharp,
    "thin": DollyEmptyIconThinSharp,
  },
  "sharp-duotone": {
    "light": DollyEmptyIconLightSharpDuotone,
    "regular": DollyEmptyIconRegularSharpDuotone,
    "solid": DollyEmptyIconSolidSharpDuotone,
    "thin": DollyEmptyIconThinSharpDuotone,
  },
};

export const DollyEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
