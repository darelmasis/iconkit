import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatChefIconLight as HatChefIconLightClassic, HatChefIconRegular as HatChefIconRegularClassic, HatChefIconSolid as HatChefIconSolidClassic, HatChefIconThin as HatChefIconThinClassic } from "../static/classic/h.js";
import { HatChefIconDefault as HatChefIconDefaultDuotone, HatChefIconLight as HatChefIconLightDuotone, HatChefIconRegular as HatChefIconRegularDuotone, HatChefIconThin as HatChefIconThinDuotone } from "../static/duotone/h.js";
import { HatChefIconLight as HatChefIconLightSharp, HatChefIconRegular as HatChefIconRegularSharp, HatChefIconSolid as HatChefIconSolidSharp, HatChefIconThin as HatChefIconThinSharp } from "../static/sharp/h.js";
import { HatChefIconLight as HatChefIconLightSharpDuotone, HatChefIconRegular as HatChefIconRegularSharpDuotone, HatChefIconSolid as HatChefIconSolidSharpDuotone, HatChefIconThin as HatChefIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatChefIconLightClassic,
    "regular": HatChefIconRegularClassic,
    "solid": HatChefIconSolidClassic,
    "thin": HatChefIconThinClassic,
  },
  "duotone": {
    "default": HatChefIconDefaultDuotone,
    "light": HatChefIconLightDuotone,
    "regular": HatChefIconRegularDuotone,
    "thin": HatChefIconThinDuotone,
  },
  "sharp": {
    "light": HatChefIconLightSharp,
    "regular": HatChefIconRegularSharp,
    "solid": HatChefIconSolidSharp,
    "thin": HatChefIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatChefIconLightSharpDuotone,
    "regular": HatChefIconRegularSharpDuotone,
    "solid": HatChefIconSolidSharpDuotone,
    "thin": HatChefIconThinSharpDuotone,
  },
};

export const HatChefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
