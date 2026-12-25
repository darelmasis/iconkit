import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CruzeiroSignIconLight as CruzeiroSignIconLightClassic, CruzeiroSignIconRegular as CruzeiroSignIconRegularClassic, CruzeiroSignIconSolid as CruzeiroSignIconSolidClassic, CruzeiroSignIconThin as CruzeiroSignIconThinClassic } from "../static/classic/c.js";
import { CruzeiroSignIconDefault as CruzeiroSignIconDefaultDuotone, CruzeiroSignIconLight as CruzeiroSignIconLightDuotone, CruzeiroSignIconRegular as CruzeiroSignIconRegularDuotone, CruzeiroSignIconThin as CruzeiroSignIconThinDuotone } from "../static/duotone/c.js";
import { CruzeiroSignIconLight as CruzeiroSignIconLightSharp, CruzeiroSignIconRegular as CruzeiroSignIconRegularSharp, CruzeiroSignIconSolid as CruzeiroSignIconSolidSharp, CruzeiroSignIconThin as CruzeiroSignIconThinSharp } from "../static/sharp/c.js";
import { CruzeiroSignIconLight as CruzeiroSignIconLightSharpDuotone, CruzeiroSignIconRegular as CruzeiroSignIconRegularSharpDuotone, CruzeiroSignIconSolid as CruzeiroSignIconSolidSharpDuotone, CruzeiroSignIconThin as CruzeiroSignIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CruzeiroSignIconLightClassic,
    "regular": CruzeiroSignIconRegularClassic,
    "solid": CruzeiroSignIconSolidClassic,
    "thin": CruzeiroSignIconThinClassic,
  },
  "duotone": {
    "default": CruzeiroSignIconDefaultDuotone,
    "light": CruzeiroSignIconLightDuotone,
    "regular": CruzeiroSignIconRegularDuotone,
    "thin": CruzeiroSignIconThinDuotone,
  },
  "sharp": {
    "light": CruzeiroSignIconLightSharp,
    "regular": CruzeiroSignIconRegularSharp,
    "solid": CruzeiroSignIconSolidSharp,
    "thin": CruzeiroSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": CruzeiroSignIconLightSharpDuotone,
    "regular": CruzeiroSignIconRegularSharpDuotone,
    "solid": CruzeiroSignIconSolidSharpDuotone,
    "thin": CruzeiroSignIconThinSharpDuotone,
  },
};

export const CruzeiroSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
