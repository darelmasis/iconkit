import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GrapesIconLight as GrapesIconLightClassic, GrapesIconRegular as GrapesIconRegularClassic, GrapesIconSolid as GrapesIconSolidClassic, GrapesIconThin as GrapesIconThinClassic } from "../static/classic/g.js";
import { GrapesIconDefault as GrapesIconDefaultDuotone, GrapesIconLight as GrapesIconLightDuotone, GrapesIconRegular as GrapesIconRegularDuotone, GrapesIconThin as GrapesIconThinDuotone } from "../static/duotone/g.js";
import { GrapesIconLight as GrapesIconLightSharp, GrapesIconRegular as GrapesIconRegularSharp, GrapesIconSolid as GrapesIconSolidSharp, GrapesIconThin as GrapesIconThinSharp } from "../static/sharp/g.js";
import { GrapesIconLight as GrapesIconLightSharpDuotone, GrapesIconRegular as GrapesIconRegularSharpDuotone, GrapesIconSolid as GrapesIconSolidSharpDuotone, GrapesIconThin as GrapesIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GrapesIconLightClassic,
    "regular": GrapesIconRegularClassic,
    "solid": GrapesIconSolidClassic,
    "thin": GrapesIconThinClassic,
  },
  "duotone": {
    "default": GrapesIconDefaultDuotone,
    "light": GrapesIconLightDuotone,
    "regular": GrapesIconRegularDuotone,
    "thin": GrapesIconThinDuotone,
  },
  "sharp": {
    "light": GrapesIconLightSharp,
    "regular": GrapesIconRegularSharp,
    "solid": GrapesIconSolidSharp,
    "thin": GrapesIconThinSharp,
  },
  "sharp-duotone": {
    "light": GrapesIconLightSharpDuotone,
    "regular": GrapesIconRegularSharpDuotone,
    "solid": GrapesIconSolidSharpDuotone,
    "thin": GrapesIconThinSharpDuotone,
  },
};

export const GrapesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
