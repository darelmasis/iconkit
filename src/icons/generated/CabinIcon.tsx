import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CabinIconLight as CabinIconLightClassic, CabinIconRegular as CabinIconRegularClassic, CabinIconSolid as CabinIconSolidClassic, CabinIconThin as CabinIconThinClassic } from "../static/classic/c.js";
import { CabinIconDefault as CabinIconDefaultDuotone, CabinIconLight as CabinIconLightDuotone, CabinIconRegular as CabinIconRegularDuotone, CabinIconThin as CabinIconThinDuotone } from "../static/duotone/c.js";
import { CabinIconLight as CabinIconLightSharp, CabinIconRegular as CabinIconRegularSharp, CabinIconSolid as CabinIconSolidSharp, CabinIconThin as CabinIconThinSharp } from "../static/sharp/c.js";
import { CabinIconLight as CabinIconLightSharpDuotone, CabinIconRegular as CabinIconRegularSharpDuotone, CabinIconSolid as CabinIconSolidSharpDuotone, CabinIconThin as CabinIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CabinIconLightClassic,
    "regular": CabinIconRegularClassic,
    "solid": CabinIconSolidClassic,
    "thin": CabinIconThinClassic,
  },
  "duotone": {
    "default": CabinIconDefaultDuotone,
    "light": CabinIconLightDuotone,
    "regular": CabinIconRegularDuotone,
    "thin": CabinIconThinDuotone,
  },
  "sharp": {
    "light": CabinIconLightSharp,
    "regular": CabinIconRegularSharp,
    "solid": CabinIconSolidSharp,
    "thin": CabinIconThinSharp,
  },
  "sharp-duotone": {
    "light": CabinIconLightSharpDuotone,
    "regular": CabinIconRegularSharpDuotone,
    "solid": CabinIconSolidSharpDuotone,
    "thin": CabinIconThinSharpDuotone,
  },
};

export const CabinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
