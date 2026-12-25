import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GuitarIconLight as GuitarIconLightClassic, GuitarIconRegular as GuitarIconRegularClassic, GuitarIconSolid as GuitarIconSolidClassic, GuitarIconThin as GuitarIconThinClassic } from "../static/classic/g.js";
import { GuitarIconDefault as GuitarIconDefaultDuotone, GuitarIconLight as GuitarIconLightDuotone, GuitarIconRegular as GuitarIconRegularDuotone, GuitarIconThin as GuitarIconThinDuotone } from "../static/duotone/g.js";
import { GuitarIconLight as GuitarIconLightSharp, GuitarIconRegular as GuitarIconRegularSharp, GuitarIconSolid as GuitarIconSolidSharp, GuitarIconThin as GuitarIconThinSharp } from "../static/sharp/g.js";
import { GuitarIconLight as GuitarIconLightSharpDuotone, GuitarIconRegular as GuitarIconRegularSharpDuotone, GuitarIconSolid as GuitarIconSolidSharpDuotone, GuitarIconThin as GuitarIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GuitarIconLightClassic,
    "regular": GuitarIconRegularClassic,
    "solid": GuitarIconSolidClassic,
    "thin": GuitarIconThinClassic,
  },
  "duotone": {
    "default": GuitarIconDefaultDuotone,
    "light": GuitarIconLightDuotone,
    "regular": GuitarIconRegularDuotone,
    "thin": GuitarIconThinDuotone,
  },
  "sharp": {
    "light": GuitarIconLightSharp,
    "regular": GuitarIconRegularSharp,
    "solid": GuitarIconSolidSharp,
    "thin": GuitarIconThinSharp,
  },
  "sharp-duotone": {
    "light": GuitarIconLightSharpDuotone,
    "regular": GuitarIconRegularSharpDuotone,
    "solid": GuitarIconSolidSharpDuotone,
    "thin": GuitarIconThinSharpDuotone,
  },
};

export const GuitarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
