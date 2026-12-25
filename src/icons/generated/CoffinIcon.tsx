import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffinIconLight as CoffinIconLightClassic, CoffinIconRegular as CoffinIconRegularClassic, CoffinIconSolid as CoffinIconSolidClassic, CoffinIconThin as CoffinIconThinClassic } from "../static/classic/c.js";
import { CoffinIconLight as CoffinIconLightDuotone, CoffinIconRegular as CoffinIconRegularDuotone, CoffinIconThin as CoffinIconThinDuotone } from "../static/duotone/c.js";
import { CoffinIconLight as CoffinIconLightSharp, CoffinIconRegular as CoffinIconRegularSharp, CoffinIconSolid as CoffinIconSolidSharp, CoffinIconThin as CoffinIconThinSharp } from "../static/sharp/c.js";
import { CoffinIconLight as CoffinIconLightSharpDuotone, CoffinIconRegular as CoffinIconRegularSharpDuotone, CoffinIconThin as CoffinIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffinIconLightClassic,
    "regular": CoffinIconRegularClassic,
    "solid": CoffinIconSolidClassic,
    "thin": CoffinIconThinClassic,
  },
  "duotone": {
    "light": CoffinIconLightDuotone,
    "regular": CoffinIconRegularDuotone,
    "thin": CoffinIconThinDuotone,
  },
  "sharp": {
    "light": CoffinIconLightSharp,
    "regular": CoffinIconRegularSharp,
    "solid": CoffinIconSolidSharp,
    "thin": CoffinIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffinIconLightSharpDuotone,
    "regular": CoffinIconRegularSharpDuotone,
    "thin": CoffinIconThinSharpDuotone,
  },
};

export const CoffinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
