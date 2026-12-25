import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RingDiamondIconLight as RingDiamondIconLightClassic, RingDiamondIconRegular as RingDiamondIconRegularClassic, RingDiamondIconSolid as RingDiamondIconSolidClassic, RingDiamondIconThin as RingDiamondIconThinClassic } from "../static/classic/r.js";
import { RingDiamondIconDefault as RingDiamondIconDefaultDuotone, RingDiamondIconLight as RingDiamondIconLightDuotone, RingDiamondIconRegular as RingDiamondIconRegularDuotone, RingDiamondIconThin as RingDiamondIconThinDuotone } from "../static/duotone/r.js";
import { RingDiamondIconLight as RingDiamondIconLightSharp, RingDiamondIconRegular as RingDiamondIconRegularSharp, RingDiamondIconSolid as RingDiamondIconSolidSharp, RingDiamondIconThin as RingDiamondIconThinSharp } from "../static/sharp/r.js";
import { RingDiamondIconLight as RingDiamondIconLightSharpDuotone, RingDiamondIconRegular as RingDiamondIconRegularSharpDuotone, RingDiamondIconSolid as RingDiamondIconSolidSharpDuotone, RingDiamondIconThin as RingDiamondIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RingDiamondIconLightClassic,
    "regular": RingDiamondIconRegularClassic,
    "solid": RingDiamondIconSolidClassic,
    "thin": RingDiamondIconThinClassic,
  },
  "duotone": {
    "default": RingDiamondIconDefaultDuotone,
    "light": RingDiamondIconLightDuotone,
    "regular": RingDiamondIconRegularDuotone,
    "thin": RingDiamondIconThinDuotone,
  },
  "sharp": {
    "light": RingDiamondIconLightSharp,
    "regular": RingDiamondIconRegularSharp,
    "solid": RingDiamondIconSolidSharp,
    "thin": RingDiamondIconThinSharp,
  },
  "sharp-duotone": {
    "light": RingDiamondIconLightSharpDuotone,
    "regular": RingDiamondIconRegularSharpDuotone,
    "solid": RingDiamondIconSolidSharpDuotone,
    "thin": RingDiamondIconThinSharpDuotone,
  },
};

export const RingDiamondIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
