import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PearIconLight as PearIconLightClassic, PearIconRegular as PearIconRegularClassic, PearIconSolid as PearIconSolidClassic, PearIconThin as PearIconThinClassic } from "../static/classic/p.js";
import { PearIconDefault as PearIconDefaultDuotone, PearIconLight as PearIconLightDuotone, PearIconRegular as PearIconRegularDuotone, PearIconThin as PearIconThinDuotone } from "../static/duotone/p.js";
import { PearIconLight as PearIconLightSharp, PearIconRegular as PearIconRegularSharp, PearIconSolid as PearIconSolidSharp, PearIconThin as PearIconThinSharp } from "../static/sharp/p.js";
import { PearIconLight as PearIconLightSharpDuotone, PearIconRegular as PearIconRegularSharpDuotone, PearIconSolid as PearIconSolidSharpDuotone, PearIconThin as PearIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PearIconLightClassic,
    "regular": PearIconRegularClassic,
    "solid": PearIconSolidClassic,
    "thin": PearIconThinClassic,
  },
  "duotone": {
    "default": PearIconDefaultDuotone,
    "light": PearIconLightDuotone,
    "regular": PearIconRegularDuotone,
    "thin": PearIconThinDuotone,
  },
  "sharp": {
    "light": PearIconLightSharp,
    "regular": PearIconRegularSharp,
    "solid": PearIconSolidSharp,
    "thin": PearIconThinSharp,
  },
  "sharp-duotone": {
    "light": PearIconLightSharpDuotone,
    "regular": PearIconRegularSharpDuotone,
    "solid": PearIconSolidSharpDuotone,
    "thin": PearIconThinSharpDuotone,
  },
};

export const PearIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
