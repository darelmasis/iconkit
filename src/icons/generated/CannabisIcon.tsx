import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CannabisIconLight as CannabisIconLightClassic, CannabisIconRegular as CannabisIconRegularClassic, CannabisIconSolid as CannabisIconSolidClassic, CannabisIconThin as CannabisIconThinClassic } from "../static/classic/c.js";
import { CannabisIconDefault as CannabisIconDefaultDuotone, CannabisIconLight as CannabisIconLightDuotone, CannabisIconRegular as CannabisIconRegularDuotone, CannabisIconThin as CannabisIconThinDuotone } from "../static/duotone/c.js";
import { CannabisIconLight as CannabisIconLightSharp, CannabisIconRegular as CannabisIconRegularSharp, CannabisIconSolid as CannabisIconSolidSharp, CannabisIconThin as CannabisIconThinSharp } from "../static/sharp/c.js";
import { CannabisIconLight as CannabisIconLightSharpDuotone, CannabisIconRegular as CannabisIconRegularSharpDuotone, CannabisIconSolid as CannabisIconSolidSharpDuotone, CannabisIconThin as CannabisIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CannabisIconLightClassic,
    "regular": CannabisIconRegularClassic,
    "solid": CannabisIconSolidClassic,
    "thin": CannabisIconThinClassic,
  },
  "duotone": {
    "default": CannabisIconDefaultDuotone,
    "light": CannabisIconLightDuotone,
    "regular": CannabisIconRegularDuotone,
    "thin": CannabisIconThinDuotone,
  },
  "sharp": {
    "light": CannabisIconLightSharp,
    "regular": CannabisIconRegularSharp,
    "solid": CannabisIconSolidSharp,
    "thin": CannabisIconThinSharp,
  },
  "sharp-duotone": {
    "light": CannabisIconLightSharpDuotone,
    "regular": CannabisIconRegularSharpDuotone,
    "solid": CannabisIconSolidSharpDuotone,
    "thin": CannabisIconThinSharpDuotone,
  },
};

export const CannabisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
