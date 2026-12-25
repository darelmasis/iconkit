import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CandyCaneIconLight as CandyCaneIconLightClassic, CandyCaneIconRegular as CandyCaneIconRegularClassic, CandyCaneIconSolid as CandyCaneIconSolidClassic, CandyCaneIconThin as CandyCaneIconThinClassic } from "../static/classic/c.js";
import { CandyCaneIconDefault as CandyCaneIconDefaultDuotone, CandyCaneIconLight as CandyCaneIconLightDuotone, CandyCaneIconRegular as CandyCaneIconRegularDuotone, CandyCaneIconThin as CandyCaneIconThinDuotone } from "../static/duotone/c.js";
import { CandyCaneIconLight as CandyCaneIconLightSharp, CandyCaneIconRegular as CandyCaneIconRegularSharp, CandyCaneIconSolid as CandyCaneIconSolidSharp, CandyCaneIconThin as CandyCaneIconThinSharp } from "../static/sharp/c.js";
import { CandyCaneIconLight as CandyCaneIconLightSharpDuotone, CandyCaneIconRegular as CandyCaneIconRegularSharpDuotone, CandyCaneIconSolid as CandyCaneIconSolidSharpDuotone, CandyCaneIconThin as CandyCaneIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CandyCaneIconLightClassic,
    "regular": CandyCaneIconRegularClassic,
    "solid": CandyCaneIconSolidClassic,
    "thin": CandyCaneIconThinClassic,
  },
  "duotone": {
    "default": CandyCaneIconDefaultDuotone,
    "light": CandyCaneIconLightDuotone,
    "regular": CandyCaneIconRegularDuotone,
    "thin": CandyCaneIconThinDuotone,
  },
  "sharp": {
    "light": CandyCaneIconLightSharp,
    "regular": CandyCaneIconRegularSharp,
    "solid": CandyCaneIconSolidSharp,
    "thin": CandyCaneIconThinSharp,
  },
  "sharp-duotone": {
    "light": CandyCaneIconLightSharpDuotone,
    "regular": CandyCaneIconRegularSharpDuotone,
    "solid": CandyCaneIconSolidSharpDuotone,
    "thin": CandyCaneIconThinSharpDuotone,
  },
};

export const CandyCaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
