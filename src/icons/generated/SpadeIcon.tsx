import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpadeIconLight as SpadeIconLightClassic, SpadeIconRegular as SpadeIconRegularClassic, SpadeIconSolid as SpadeIconSolidClassic, SpadeIconThin as SpadeIconThinClassic } from "../static/classic/s.js";
import { SpadeIconDefault as SpadeIconDefaultDuotone, SpadeIconLight as SpadeIconLightDuotone, SpadeIconRegular as SpadeIconRegularDuotone, SpadeIconThin as SpadeIconThinDuotone } from "../static/duotone/s.js";
import { SpadeIconLight as SpadeIconLightSharp, SpadeIconRegular as SpadeIconRegularSharp, SpadeIconSolid as SpadeIconSolidSharp, SpadeIconThin as SpadeIconThinSharp } from "../static/sharp/s.js";
import { SpadeIconLight as SpadeIconLightSharpDuotone, SpadeIconRegular as SpadeIconRegularSharpDuotone, SpadeIconSolid as SpadeIconSolidSharpDuotone, SpadeIconThin as SpadeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpadeIconLightClassic,
    "regular": SpadeIconRegularClassic,
    "solid": SpadeIconSolidClassic,
    "thin": SpadeIconThinClassic,
  },
  "duotone": {
    "default": SpadeIconDefaultDuotone,
    "light": SpadeIconLightDuotone,
    "regular": SpadeIconRegularDuotone,
    "thin": SpadeIconThinDuotone,
  },
  "sharp": {
    "light": SpadeIconLightSharp,
    "regular": SpadeIconRegularSharp,
    "solid": SpadeIconSolidSharp,
    "thin": SpadeIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpadeIconLightSharpDuotone,
    "regular": SpadeIconRegularSharpDuotone,
    "solid": SpadeIconSolidSharpDuotone,
    "thin": SpadeIconThinSharpDuotone,
  },
};

export const SpadeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
