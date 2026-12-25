import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RefrigeratorIconLight as RefrigeratorIconLightClassic, RefrigeratorIconRegular as RefrigeratorIconRegularClassic, RefrigeratorIconSolid as RefrigeratorIconSolidClassic, RefrigeratorIconThin as RefrigeratorIconThinClassic } from "../static/classic/r.js";
import { RefrigeratorIconDefault as RefrigeratorIconDefaultDuotone, RefrigeratorIconLight as RefrigeratorIconLightDuotone, RefrigeratorIconRegular as RefrigeratorIconRegularDuotone, RefrigeratorIconThin as RefrigeratorIconThinDuotone } from "../static/duotone/r.js";
import { RefrigeratorIconLight as RefrigeratorIconLightSharp, RefrigeratorIconRegular as RefrigeratorIconRegularSharp, RefrigeratorIconSolid as RefrigeratorIconSolidSharp, RefrigeratorIconThin as RefrigeratorIconThinSharp } from "../static/sharp/r.js";
import { RefrigeratorIconLight as RefrigeratorIconLightSharpDuotone, RefrigeratorIconRegular as RefrigeratorIconRegularSharpDuotone, RefrigeratorIconSolid as RefrigeratorIconSolidSharpDuotone, RefrigeratorIconThin as RefrigeratorIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RefrigeratorIconLightClassic,
    "regular": RefrigeratorIconRegularClassic,
    "solid": RefrigeratorIconSolidClassic,
    "thin": RefrigeratorIconThinClassic,
  },
  "duotone": {
    "default": RefrigeratorIconDefaultDuotone,
    "light": RefrigeratorIconLightDuotone,
    "regular": RefrigeratorIconRegularDuotone,
    "thin": RefrigeratorIconThinDuotone,
  },
  "sharp": {
    "light": RefrigeratorIconLightSharp,
    "regular": RefrigeratorIconRegularSharp,
    "solid": RefrigeratorIconSolidSharp,
    "thin": RefrigeratorIconThinSharp,
  },
  "sharp-duotone": {
    "light": RefrigeratorIconLightSharpDuotone,
    "regular": RefrigeratorIconRegularSharpDuotone,
    "solid": RefrigeratorIconSolidSharpDuotone,
    "thin": RefrigeratorIconThinSharpDuotone,
  },
};

export const RefrigeratorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
