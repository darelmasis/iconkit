import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BagelIconLight as BagelIconLightClassic, BagelIconRegular as BagelIconRegularClassic, BagelIconSolid as BagelIconSolidClassic, BagelIconThin as BagelIconThinClassic } from "../static/classic/b.js";
import { BagelIconDefault as BagelIconDefaultDuotone, BagelIconLight as BagelIconLightDuotone, BagelIconRegular as BagelIconRegularDuotone, BagelIconThin as BagelIconThinDuotone } from "../static/duotone/b.js";
import { BagelIconLight as BagelIconLightSharp, BagelIconRegular as BagelIconRegularSharp, BagelIconSolid as BagelIconSolidSharp, BagelIconThin as BagelIconThinSharp } from "../static/sharp/b.js";
import { BagelIconLight as BagelIconLightSharpDuotone, BagelIconRegular as BagelIconRegularSharpDuotone, BagelIconSolid as BagelIconSolidSharpDuotone, BagelIconThin as BagelIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BagelIconLightClassic,
    "regular": BagelIconRegularClassic,
    "solid": BagelIconSolidClassic,
    "thin": BagelIconThinClassic,
  },
  "duotone": {
    "default": BagelIconDefaultDuotone,
    "light": BagelIconLightDuotone,
    "regular": BagelIconRegularDuotone,
    "thin": BagelIconThinDuotone,
  },
  "sharp": {
    "light": BagelIconLightSharp,
    "regular": BagelIconRegularSharp,
    "solid": BagelIconSolidSharp,
    "thin": BagelIconThinSharp,
  },
  "sharp-duotone": {
    "light": BagelIconLightSharpDuotone,
    "regular": BagelIconRegularSharpDuotone,
    "solid": BagelIconSolidSharpDuotone,
    "thin": BagelIconThinSharpDuotone,
  },
};

export const BagelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
