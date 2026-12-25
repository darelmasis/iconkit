import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HIconLight as HIconLightClassic, HIconRegular as HIconRegularClassic, HIconSolid as HIconSolidClassic, HIconThin as HIconThinClassic } from "../static/classic/h.js";
import { HIconLight as HIconLightDuotone, HIconRegular as HIconRegularDuotone, HIconThin as HIconThinDuotone } from "../static/duotone/h.js";
import { HIconLight as HIconLightSharp, HIconRegular as HIconRegularSharp, HIconSolid as HIconSolidSharp, HIconThin as HIconThinSharp } from "../static/sharp/h.js";
import { HIconLight as HIconLightSharpDuotone, HIconRegular as HIconRegularSharpDuotone, HIconThin as HIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HIconLightClassic,
    "regular": HIconRegularClassic,
    "solid": HIconSolidClassic,
    "thin": HIconThinClassic,
  },
  "duotone": {
    "light": HIconLightDuotone,
    "regular": HIconRegularDuotone,
    "thin": HIconThinDuotone,
  },
  "sharp": {
    "light": HIconLightSharp,
    "regular": HIconRegularSharp,
    "solid": HIconSolidSharp,
    "thin": HIconThinSharp,
  },
  "sharp-duotone": {
    "light": HIconLightSharpDuotone,
    "regular": HIconRegularSharpDuotone,
    "thin": HIconThinSharpDuotone,
  },
};

export const HIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
