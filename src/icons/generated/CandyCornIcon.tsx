import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CandyCornIconLight as CandyCornIconLightClassic, CandyCornIconRegular as CandyCornIconRegularClassic, CandyCornIconSolid as CandyCornIconSolidClassic, CandyCornIconThin as CandyCornIconThinClassic } from "../static/classic/c.js";
import { CandyCornIconDefault as CandyCornIconDefaultDuotone, CandyCornIconLight as CandyCornIconLightDuotone, CandyCornIconRegular as CandyCornIconRegularDuotone, CandyCornIconThin as CandyCornIconThinDuotone } from "../static/duotone/c.js";
import { CandyCornIconLight as CandyCornIconLightSharp, CandyCornIconRegular as CandyCornIconRegularSharp, CandyCornIconSolid as CandyCornIconSolidSharp, CandyCornIconThin as CandyCornIconThinSharp } from "../static/sharp/c.js";
import { CandyCornIconLight as CandyCornIconLightSharpDuotone, CandyCornIconRegular as CandyCornIconRegularSharpDuotone, CandyCornIconSolid as CandyCornIconSolidSharpDuotone, CandyCornIconThin as CandyCornIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CandyCornIconLightClassic,
    "regular": CandyCornIconRegularClassic,
    "solid": CandyCornIconSolidClassic,
    "thin": CandyCornIconThinClassic,
  },
  "duotone": {
    "default": CandyCornIconDefaultDuotone,
    "light": CandyCornIconLightDuotone,
    "regular": CandyCornIconRegularDuotone,
    "thin": CandyCornIconThinDuotone,
  },
  "sharp": {
    "light": CandyCornIconLightSharp,
    "regular": CandyCornIconRegularSharp,
    "solid": CandyCornIconSolidSharp,
    "thin": CandyCornIconThinSharp,
  },
  "sharp-duotone": {
    "light": CandyCornIconLightSharpDuotone,
    "regular": CandyCornIconRegularSharpDuotone,
    "solid": CandyCornIconSolidSharpDuotone,
    "thin": CandyCornIconThinSharpDuotone,
  },
};

export const CandyCornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
