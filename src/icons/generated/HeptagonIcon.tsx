import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HeptagonIconLight as HeptagonIconLightClassic, HeptagonIconRegular as HeptagonIconRegularClassic, HeptagonIconSolid as HeptagonIconSolidClassic, HeptagonIconThin as HeptagonIconThinClassic } from "../static/classic/h.js";
import { HeptagonIconLight as HeptagonIconLightDuotone, HeptagonIconRegular as HeptagonIconRegularDuotone, HeptagonIconThin as HeptagonIconThinDuotone } from "../static/duotone/h.js";
import { HeptagonIconLight as HeptagonIconLightSharp, HeptagonIconRegular as HeptagonIconRegularSharp, HeptagonIconSolid as HeptagonIconSolidSharp, HeptagonIconThin as HeptagonIconThinSharp } from "../static/sharp/h.js";
import { HeptagonIconLight as HeptagonIconLightSharpDuotone, HeptagonIconRegular as HeptagonIconRegularSharpDuotone, HeptagonIconThin as HeptagonIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HeptagonIconLightClassic,
    "regular": HeptagonIconRegularClassic,
    "solid": HeptagonIconSolidClassic,
    "thin": HeptagonIconThinClassic,
  },
  "duotone": {
    "light": HeptagonIconLightDuotone,
    "regular": HeptagonIconRegularDuotone,
    "thin": HeptagonIconThinDuotone,
  },
  "sharp": {
    "light": HeptagonIconLightSharp,
    "regular": HeptagonIconRegularSharp,
    "solid": HeptagonIconSolidSharp,
    "thin": HeptagonIconThinSharp,
  },
  "sharp-duotone": {
    "light": HeptagonIconLightSharpDuotone,
    "regular": HeptagonIconRegularSharpDuotone,
    "thin": HeptagonIconThinSharpDuotone,
  },
};

export const HeptagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
