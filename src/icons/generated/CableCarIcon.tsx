import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CableCarIconLight as CableCarIconLightClassic, CableCarIconRegular as CableCarIconRegularClassic, CableCarIconSolid as CableCarIconSolidClassic, CableCarIconThin as CableCarIconThinClassic } from "../static/classic/c.js";
import { CableCarIconDefault as CableCarIconDefaultDuotone, CableCarIconLight as CableCarIconLightDuotone, CableCarIconRegular as CableCarIconRegularDuotone, CableCarIconThin as CableCarIconThinDuotone } from "../static/duotone/c.js";
import { CableCarIconLight as CableCarIconLightSharp, CableCarIconRegular as CableCarIconRegularSharp, CableCarIconSolid as CableCarIconSolidSharp, CableCarIconThin as CableCarIconThinSharp } from "../static/sharp/c.js";
import { CableCarIconLight as CableCarIconLightSharpDuotone, CableCarIconRegular as CableCarIconRegularSharpDuotone, CableCarIconSolid as CableCarIconSolidSharpDuotone, CableCarIconThin as CableCarIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CableCarIconLightClassic,
    "regular": CableCarIconRegularClassic,
    "solid": CableCarIconSolidClassic,
    "thin": CableCarIconThinClassic,
  },
  "duotone": {
    "default": CableCarIconDefaultDuotone,
    "light": CableCarIconLightDuotone,
    "regular": CableCarIconRegularDuotone,
    "thin": CableCarIconThinDuotone,
  },
  "sharp": {
    "light": CableCarIconLightSharp,
    "regular": CableCarIconRegularSharp,
    "solid": CableCarIconSolidSharp,
    "thin": CableCarIconThinSharp,
  },
  "sharp-duotone": {
    "light": CableCarIconLightSharpDuotone,
    "regular": CableCarIconRegularSharpDuotone,
    "solid": CableCarIconSolidSharpDuotone,
    "thin": CableCarIconThinSharpDuotone,
  },
};

export const CableCarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
