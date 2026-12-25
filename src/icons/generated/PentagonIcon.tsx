import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PentagonIconLight as PentagonIconLightClassic, PentagonIconRegular as PentagonIconRegularClassic, PentagonIconSolid as PentagonIconSolidClassic, PentagonIconThin as PentagonIconThinClassic } from "../static/classic/p.js";
import { PentagonIconLight as PentagonIconLightDuotone, PentagonIconRegular as PentagonIconRegularDuotone, PentagonIconThin as PentagonIconThinDuotone } from "../static/duotone/p.js";
import { PentagonIconLight as PentagonIconLightSharp, PentagonIconRegular as PentagonIconRegularSharp, PentagonIconSolid as PentagonIconSolidSharp, PentagonIconThin as PentagonIconThinSharp } from "../static/sharp/p.js";
import { PentagonIconLight as PentagonIconLightSharpDuotone, PentagonIconRegular as PentagonIconRegularSharpDuotone, PentagonIconThin as PentagonIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PentagonIconLightClassic,
    "regular": PentagonIconRegularClassic,
    "solid": PentagonIconSolidClassic,
    "thin": PentagonIconThinClassic,
  },
  "duotone": {
    "light": PentagonIconLightDuotone,
    "regular": PentagonIconRegularDuotone,
    "thin": PentagonIconThinDuotone,
  },
  "sharp": {
    "light": PentagonIconLightSharp,
    "regular": PentagonIconRegularSharp,
    "solid": PentagonIconSolidSharp,
    "thin": PentagonIconThinSharp,
  },
  "sharp-duotone": {
    "light": PentagonIconLightSharpDuotone,
    "regular": PentagonIconRegularSharpDuotone,
    "thin": PentagonIconThinSharpDuotone,
  },
};

export const PentagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
