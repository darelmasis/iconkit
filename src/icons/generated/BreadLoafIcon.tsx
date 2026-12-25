import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BreadLoafIconLight as BreadLoafIconLightClassic, BreadLoafIconRegular as BreadLoafIconRegularClassic, BreadLoafIconSolid as BreadLoafIconSolidClassic, BreadLoafIconThin as BreadLoafIconThinClassic } from "../static/classic/b.js";
import { BreadLoafIconDefault as BreadLoafIconDefaultDuotone, BreadLoafIconLight as BreadLoafIconLightDuotone, BreadLoafIconRegular as BreadLoafIconRegularDuotone, BreadLoafIconThin as BreadLoafIconThinDuotone } from "../static/duotone/b.js";
import { BreadLoafIconLight as BreadLoafIconLightSharp, BreadLoafIconRegular as BreadLoafIconRegularSharp, BreadLoafIconSolid as BreadLoafIconSolidSharp, BreadLoafIconThin as BreadLoafIconThinSharp } from "../static/sharp/b.js";
import { BreadLoafIconLight as BreadLoafIconLightSharpDuotone, BreadLoafIconRegular as BreadLoafIconRegularSharpDuotone, BreadLoafIconSolid as BreadLoafIconSolidSharpDuotone, BreadLoafIconThin as BreadLoafIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BreadLoafIconLightClassic,
    "regular": BreadLoafIconRegularClassic,
    "solid": BreadLoafIconSolidClassic,
    "thin": BreadLoafIconThinClassic,
  },
  "duotone": {
    "default": BreadLoafIconDefaultDuotone,
    "light": BreadLoafIconLightDuotone,
    "regular": BreadLoafIconRegularDuotone,
    "thin": BreadLoafIconThinDuotone,
  },
  "sharp": {
    "light": BreadLoafIconLightSharp,
    "regular": BreadLoafIconRegularSharp,
    "solid": BreadLoafIconSolidSharp,
    "thin": BreadLoafIconThinSharp,
  },
  "sharp-duotone": {
    "light": BreadLoafIconLightSharpDuotone,
    "regular": BreadLoafIconRegularSharpDuotone,
    "solid": BreadLoafIconSolidSharpDuotone,
    "thin": BreadLoafIconThinSharpDuotone,
  },
};

export const BreadLoafIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
