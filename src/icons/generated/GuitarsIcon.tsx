import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GuitarsIconLight as GuitarsIconLightClassic, GuitarsIconRegular as GuitarsIconRegularClassic, GuitarsIconSolid as GuitarsIconSolidClassic, GuitarsIconThin as GuitarsIconThinClassic } from "../static/classic/g.js";
import { GuitarsIconDefault as GuitarsIconDefaultDuotone, GuitarsIconLight as GuitarsIconLightDuotone, GuitarsIconRegular as GuitarsIconRegularDuotone, GuitarsIconThin as GuitarsIconThinDuotone } from "../static/duotone/g.js";
import { GuitarsIconLight as GuitarsIconLightSharp, GuitarsIconRegular as GuitarsIconRegularSharp, GuitarsIconSolid as GuitarsIconSolidSharp, GuitarsIconThin as GuitarsIconThinSharp } from "../static/sharp/g.js";
import { GuitarsIconLight as GuitarsIconLightSharpDuotone, GuitarsIconRegular as GuitarsIconRegularSharpDuotone, GuitarsIconSolid as GuitarsIconSolidSharpDuotone, GuitarsIconThin as GuitarsIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GuitarsIconLightClassic,
    "regular": GuitarsIconRegularClassic,
    "solid": GuitarsIconSolidClassic,
    "thin": GuitarsIconThinClassic,
  },
  "duotone": {
    "default": GuitarsIconDefaultDuotone,
    "light": GuitarsIconLightDuotone,
    "regular": GuitarsIconRegularDuotone,
    "thin": GuitarsIconThinDuotone,
  },
  "sharp": {
    "light": GuitarsIconLightSharp,
    "regular": GuitarsIconRegularSharp,
    "solid": GuitarsIconSolidSharp,
    "thin": GuitarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": GuitarsIconLightSharpDuotone,
    "regular": GuitarsIconRegularSharpDuotone,
    "solid": GuitarsIconSolidSharpDuotone,
    "thin": GuitarsIconThinSharpDuotone,
  },
};

export const GuitarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
