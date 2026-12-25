import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AdIconLight as AdIconLightClassic, AdIconRegular as AdIconRegularClassic, AdIconSolid as AdIconSolidClassic, AdIconThin as AdIconThinClassic } from "../static/classic/a.js";
import { AdIconDefault as AdIconDefaultDuotone, AdIconLight as AdIconLightDuotone, AdIconRegular as AdIconRegularDuotone, AdIconThin as AdIconThinDuotone } from "../static/duotone/a.js";
import { AdIconLight as AdIconLightSharp, AdIconRegular as AdIconRegularSharp, AdIconSolid as AdIconSolidSharp, AdIconThin as AdIconThinSharp } from "../static/sharp/a.js";
import { AdIconLight as AdIconLightSharpDuotone, AdIconRegular as AdIconRegularSharpDuotone, AdIconSolid as AdIconSolidSharpDuotone, AdIconThin as AdIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AdIconLightClassic,
    "regular": AdIconRegularClassic,
    "solid": AdIconSolidClassic,
    "thin": AdIconThinClassic,
  },
  "duotone": {
    "default": AdIconDefaultDuotone,
    "light": AdIconLightDuotone,
    "regular": AdIconRegularDuotone,
    "thin": AdIconThinDuotone,
  },
  "sharp": {
    "light": AdIconLightSharp,
    "regular": AdIconRegularSharp,
    "solid": AdIconSolidSharp,
    "thin": AdIconThinSharp,
  },
  "sharp-duotone": {
    "light": AdIconLightSharpDuotone,
    "regular": AdIconRegularSharpDuotone,
    "solid": AdIconSolidSharpDuotone,
    "thin": AdIconThinSharpDuotone,
  },
};

export const AdIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
