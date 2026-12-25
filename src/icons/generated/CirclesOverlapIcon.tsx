import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclesOverlapIconLight as CirclesOverlapIconLightClassic, CirclesOverlapIconRegular as CirclesOverlapIconRegularClassic, CirclesOverlapIconSolid as CirclesOverlapIconSolidClassic, CirclesOverlapIconThin as CirclesOverlapIconThinClassic } from "../static/classic/c.js";
import { CirclesOverlapIconDefault as CirclesOverlapIconDefaultDuotone, CirclesOverlapIconLight as CirclesOverlapIconLightDuotone, CirclesOverlapIconRegular as CirclesOverlapIconRegularDuotone, CirclesOverlapIconThin as CirclesOverlapIconThinDuotone } from "../static/duotone/c.js";
import { CirclesOverlapIconLight as CirclesOverlapIconLightSharp, CirclesOverlapIconRegular as CirclesOverlapIconRegularSharp, CirclesOverlapIconSolid as CirclesOverlapIconSolidSharp, CirclesOverlapIconThin as CirclesOverlapIconThinSharp } from "../static/sharp/c.js";
import { CirclesOverlapIconLight as CirclesOverlapIconLightSharpDuotone, CirclesOverlapIconRegular as CirclesOverlapIconRegularSharpDuotone, CirclesOverlapIconSolid as CirclesOverlapIconSolidSharpDuotone, CirclesOverlapIconThin as CirclesOverlapIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclesOverlapIconLightClassic,
    "regular": CirclesOverlapIconRegularClassic,
    "solid": CirclesOverlapIconSolidClassic,
    "thin": CirclesOverlapIconThinClassic,
  },
  "duotone": {
    "default": CirclesOverlapIconDefaultDuotone,
    "light": CirclesOverlapIconLightDuotone,
    "regular": CirclesOverlapIconRegularDuotone,
    "thin": CirclesOverlapIconThinDuotone,
  },
  "sharp": {
    "light": CirclesOverlapIconLightSharp,
    "regular": CirclesOverlapIconRegularSharp,
    "solid": CirclesOverlapIconSolidSharp,
    "thin": CirclesOverlapIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclesOverlapIconLightSharpDuotone,
    "regular": CirclesOverlapIconRegularSharpDuotone,
    "solid": CirclesOverlapIconSolidSharpDuotone,
    "thin": CirclesOverlapIconThinSharpDuotone,
  },
};

export const CirclesOverlapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
