import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CentSignIconLight as CentSignIconLightClassic, CentSignIconRegular as CentSignIconRegularClassic, CentSignIconSolid as CentSignIconSolidClassic, CentSignIconThin as CentSignIconThinClassic } from "../static/classic/c.js";
import { CentSignIconDefault as CentSignIconDefaultDuotone, CentSignIconLight as CentSignIconLightDuotone, CentSignIconRegular as CentSignIconRegularDuotone, CentSignIconThin as CentSignIconThinDuotone } from "../static/duotone/c.js";
import { CentSignIconLight as CentSignIconLightSharp, CentSignIconRegular as CentSignIconRegularSharp, CentSignIconSolid as CentSignIconSolidSharp, CentSignIconThin as CentSignIconThinSharp } from "../static/sharp/c.js";
import { CentSignIconLight as CentSignIconLightSharpDuotone, CentSignIconRegular as CentSignIconRegularSharpDuotone, CentSignIconSolid as CentSignIconSolidSharpDuotone, CentSignIconThin as CentSignIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CentSignIconLightClassic,
    "regular": CentSignIconRegularClassic,
    "solid": CentSignIconSolidClassic,
    "thin": CentSignIconThinClassic,
  },
  "duotone": {
    "default": CentSignIconDefaultDuotone,
    "light": CentSignIconLightDuotone,
    "regular": CentSignIconRegularDuotone,
    "thin": CentSignIconThinDuotone,
  },
  "sharp": {
    "light": CentSignIconLightSharp,
    "regular": CentSignIconRegularSharp,
    "solid": CentSignIconSolidSharp,
    "thin": CentSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": CentSignIconLightSharpDuotone,
    "regular": CentSignIconRegularSharpDuotone,
    "solid": CentSignIconSolidSharpDuotone,
    "thin": CentSignIconThinSharpDuotone,
  },
};

export const CentSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
