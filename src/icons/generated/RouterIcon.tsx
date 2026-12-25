import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RouterIconLight as RouterIconLightClassic, RouterIconRegular as RouterIconRegularClassic, RouterIconSolid as RouterIconSolidClassic, RouterIconThin as RouterIconThinClassic } from "../static/classic/r.js";
import { RouterIconDefault as RouterIconDefaultDuotone, RouterIconLight as RouterIconLightDuotone, RouterIconRegular as RouterIconRegularDuotone, RouterIconThin as RouterIconThinDuotone } from "../static/duotone/r.js";
import { RouterIconLight as RouterIconLightSharp, RouterIconRegular as RouterIconRegularSharp, RouterIconSolid as RouterIconSolidSharp, RouterIconThin as RouterIconThinSharp } from "../static/sharp/r.js";
import { RouterIconLight as RouterIconLightSharpDuotone, RouterIconRegular as RouterIconRegularSharpDuotone, RouterIconSolid as RouterIconSolidSharpDuotone, RouterIconThin as RouterIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RouterIconLightClassic,
    "regular": RouterIconRegularClassic,
    "solid": RouterIconSolidClassic,
    "thin": RouterIconThinClassic,
  },
  "duotone": {
    "default": RouterIconDefaultDuotone,
    "light": RouterIconLightDuotone,
    "regular": RouterIconRegularDuotone,
    "thin": RouterIconThinDuotone,
  },
  "sharp": {
    "light": RouterIconLightSharp,
    "regular": RouterIconRegularSharp,
    "solid": RouterIconSolidSharp,
    "thin": RouterIconThinSharp,
  },
  "sharp-duotone": {
    "light": RouterIconLightSharpDuotone,
    "regular": RouterIconRegularSharpDuotone,
    "solid": RouterIconSolidSharpDuotone,
    "thin": RouterIconThinSharpDuotone,
  },
};

export const RouterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
