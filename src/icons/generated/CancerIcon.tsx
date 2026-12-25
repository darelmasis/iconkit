import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CancerIconLight as CancerIconLightClassic, CancerIconRegular as CancerIconRegularClassic, CancerIconSolid as CancerIconSolidClassic, CancerIconThin as CancerIconThinClassic } from "../static/classic/c.js";
import { CancerIconLight as CancerIconLightDuotone, CancerIconRegular as CancerIconRegularDuotone, CancerIconThin as CancerIconThinDuotone } from "../static/duotone/c.js";
import { CancerIconLight as CancerIconLightSharp, CancerIconRegular as CancerIconRegularSharp, CancerIconSolid as CancerIconSolidSharp, CancerIconThin as CancerIconThinSharp } from "../static/sharp/c.js";
import { CancerIconLight as CancerIconLightSharpDuotone, CancerIconRegular as CancerIconRegularSharpDuotone, CancerIconThin as CancerIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CancerIconLightClassic,
    "regular": CancerIconRegularClassic,
    "solid": CancerIconSolidClassic,
    "thin": CancerIconThinClassic,
  },
  "duotone": {
    "light": CancerIconLightDuotone,
    "regular": CancerIconRegularDuotone,
    "thin": CancerIconThinDuotone,
  },
  "sharp": {
    "light": CancerIconLightSharp,
    "regular": CancerIconRegularSharp,
    "solid": CancerIconSolidSharp,
    "thin": CancerIconThinSharp,
  },
  "sharp-duotone": {
    "light": CancerIconLightSharpDuotone,
    "regular": CancerIconRegularSharpDuotone,
    "thin": CancerIconThinSharpDuotone,
  },
};

export const CancerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
