import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HatWinterIconLight as HatWinterIconLightClassic, HatWinterIconRegular as HatWinterIconRegularClassic, HatWinterIconSolid as HatWinterIconSolidClassic, HatWinterIconThin as HatWinterIconThinClassic } from "../static/classic/h.js";
import { HatWinterIconDefault as HatWinterIconDefaultDuotone, HatWinterIconLight as HatWinterIconLightDuotone, HatWinterIconRegular as HatWinterIconRegularDuotone, HatWinterIconThin as HatWinterIconThinDuotone } from "../static/duotone/h.js";
import { HatWinterIconLight as HatWinterIconLightSharp, HatWinterIconRegular as HatWinterIconRegularSharp, HatWinterIconSolid as HatWinterIconSolidSharp, HatWinterIconThin as HatWinterIconThinSharp } from "../static/sharp/h.js";
import { HatWinterIconLight as HatWinterIconLightSharpDuotone, HatWinterIconRegular as HatWinterIconRegularSharpDuotone, HatWinterIconSolid as HatWinterIconSolidSharpDuotone, HatWinterIconThin as HatWinterIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HatWinterIconLightClassic,
    "regular": HatWinterIconRegularClassic,
    "solid": HatWinterIconSolidClassic,
    "thin": HatWinterIconThinClassic,
  },
  "duotone": {
    "default": HatWinterIconDefaultDuotone,
    "light": HatWinterIconLightDuotone,
    "regular": HatWinterIconRegularDuotone,
    "thin": HatWinterIconThinDuotone,
  },
  "sharp": {
    "light": HatWinterIconLightSharp,
    "regular": HatWinterIconRegularSharp,
    "solid": HatWinterIconSolidSharp,
    "thin": HatWinterIconThinSharp,
  },
  "sharp-duotone": {
    "light": HatWinterIconLightSharpDuotone,
    "regular": HatWinterIconRegularSharpDuotone,
    "solid": HatWinterIconSolidSharpDuotone,
    "thin": HatWinterIconThinSharpDuotone,
  },
};

export const HatWinterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
