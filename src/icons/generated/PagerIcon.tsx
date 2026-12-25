import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PagerIconLight as PagerIconLightClassic, PagerIconRegular as PagerIconRegularClassic, PagerIconSolid as PagerIconSolidClassic, PagerIconThin as PagerIconThinClassic } from "../static/classic/p.js";
import { PagerIconDefault as PagerIconDefaultDuotone, PagerIconLight as PagerIconLightDuotone, PagerIconRegular as PagerIconRegularDuotone, PagerIconThin as PagerIconThinDuotone } from "../static/duotone/p.js";
import { PagerIconLight as PagerIconLightSharp, PagerIconRegular as PagerIconRegularSharp, PagerIconSolid as PagerIconSolidSharp, PagerIconThin as PagerIconThinSharp } from "../static/sharp/p.js";
import { PagerIconLight as PagerIconLightSharpDuotone, PagerIconRegular as PagerIconRegularSharpDuotone, PagerIconSolid as PagerIconSolidSharpDuotone, PagerIconThin as PagerIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PagerIconLightClassic,
    "regular": PagerIconRegularClassic,
    "solid": PagerIconSolidClassic,
    "thin": PagerIconThinClassic,
  },
  "duotone": {
    "default": PagerIconDefaultDuotone,
    "light": PagerIconLightDuotone,
    "regular": PagerIconRegularDuotone,
    "thin": PagerIconThinDuotone,
  },
  "sharp": {
    "light": PagerIconLightSharp,
    "regular": PagerIconRegularSharp,
    "solid": PagerIconSolidSharp,
    "thin": PagerIconThinSharp,
  },
  "sharp-duotone": {
    "light": PagerIconLightSharpDuotone,
    "regular": PagerIconRegularSharpDuotone,
    "solid": PagerIconSolidSharpDuotone,
    "thin": PagerIconThinSharpDuotone,
  },
};

export const PagerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
