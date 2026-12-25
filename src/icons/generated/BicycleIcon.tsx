import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BicycleIconLight as BicycleIconLightClassic, BicycleIconRegular as BicycleIconRegularClassic, BicycleIconSolid as BicycleIconSolidClassic, BicycleIconThin as BicycleIconThinClassic } from "../static/classic/b.js";
import { BicycleIconDefault as BicycleIconDefaultDuotone, BicycleIconLight as BicycleIconLightDuotone, BicycleIconRegular as BicycleIconRegularDuotone, BicycleIconThin as BicycleIconThinDuotone } from "../static/duotone/b.js";
import { BicycleIconLight as BicycleIconLightSharp, BicycleIconRegular as BicycleIconRegularSharp, BicycleIconSolid as BicycleIconSolidSharp, BicycleIconThin as BicycleIconThinSharp } from "../static/sharp/b.js";
import { BicycleIconLight as BicycleIconLightSharpDuotone, BicycleIconRegular as BicycleIconRegularSharpDuotone, BicycleIconSolid as BicycleIconSolidSharpDuotone, BicycleIconThin as BicycleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BicycleIconLightClassic,
    "regular": BicycleIconRegularClassic,
    "solid": BicycleIconSolidClassic,
    "thin": BicycleIconThinClassic,
  },
  "duotone": {
    "default": BicycleIconDefaultDuotone,
    "light": BicycleIconLightDuotone,
    "regular": BicycleIconRegularDuotone,
    "thin": BicycleIconThinDuotone,
  },
  "sharp": {
    "light": BicycleIconLightSharp,
    "regular": BicycleIconRegularSharp,
    "solid": BicycleIconSolidSharp,
    "thin": BicycleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BicycleIconLightSharpDuotone,
    "regular": BicycleIconRegularSharpDuotone,
    "solid": BicycleIconSolidSharpDuotone,
    "thin": BicycleIconThinSharpDuotone,
  },
};

export const BicycleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
