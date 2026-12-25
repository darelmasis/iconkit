import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BacteriaIconLight as BacteriaIconLightClassic, BacteriaIconRegular as BacteriaIconRegularClassic, BacteriaIconSolid as BacteriaIconSolidClassic, BacteriaIconThin as BacteriaIconThinClassic } from "../static/classic/b.js";
import { BacteriaIconDefault as BacteriaIconDefaultDuotone, BacteriaIconLight as BacteriaIconLightDuotone, BacteriaIconRegular as BacteriaIconRegularDuotone, BacteriaIconThin as BacteriaIconThinDuotone } from "../static/duotone/b.js";
import { BacteriaIconLight as BacteriaIconLightSharp, BacteriaIconRegular as BacteriaIconRegularSharp, BacteriaIconSolid as BacteriaIconSolidSharp, BacteriaIconThin as BacteriaIconThinSharp } from "../static/sharp/b.js";
import { BacteriaIconLight as BacteriaIconLightSharpDuotone, BacteriaIconRegular as BacteriaIconRegularSharpDuotone, BacteriaIconSolid as BacteriaIconSolidSharpDuotone, BacteriaIconThin as BacteriaIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BacteriaIconLightClassic,
    "regular": BacteriaIconRegularClassic,
    "solid": BacteriaIconSolidClassic,
    "thin": BacteriaIconThinClassic,
  },
  "duotone": {
    "default": BacteriaIconDefaultDuotone,
    "light": BacteriaIconLightDuotone,
    "regular": BacteriaIconRegularDuotone,
    "thin": BacteriaIconThinDuotone,
  },
  "sharp": {
    "light": BacteriaIconLightSharp,
    "regular": BacteriaIconRegularSharp,
    "solid": BacteriaIconSolidSharp,
    "thin": BacteriaIconThinSharp,
  },
  "sharp-duotone": {
    "light": BacteriaIconLightSharpDuotone,
    "regular": BacteriaIconRegularSharpDuotone,
    "solid": BacteriaIconSolidSharpDuotone,
    "thin": BacteriaIconThinSharpDuotone,
  },
};

export const BacteriaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
