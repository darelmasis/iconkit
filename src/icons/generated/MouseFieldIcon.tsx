import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MouseFieldIconLight as MouseFieldIconLightClassic, MouseFieldIconRegular as MouseFieldIconRegularClassic, MouseFieldIconSolid as MouseFieldIconSolidClassic, MouseFieldIconThin as MouseFieldIconThinClassic } from "../static/classic/m.js";
import { MouseFieldIconDefault as MouseFieldIconDefaultDuotone, MouseFieldIconLight as MouseFieldIconLightDuotone, MouseFieldIconRegular as MouseFieldIconRegularDuotone, MouseFieldIconThin as MouseFieldIconThinDuotone } from "../static/duotone/m.js";
import { MouseFieldIconLight as MouseFieldIconLightSharp, MouseFieldIconRegular as MouseFieldIconRegularSharp, MouseFieldIconSolid as MouseFieldIconSolidSharp, MouseFieldIconThin as MouseFieldIconThinSharp } from "../static/sharp/m.js";
import { MouseFieldIconLight as MouseFieldIconLightSharpDuotone, MouseFieldIconRegular as MouseFieldIconRegularSharpDuotone, MouseFieldIconSolid as MouseFieldIconSolidSharpDuotone, MouseFieldIconThin as MouseFieldIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MouseFieldIconLightClassic,
    "regular": MouseFieldIconRegularClassic,
    "solid": MouseFieldIconSolidClassic,
    "thin": MouseFieldIconThinClassic,
  },
  "duotone": {
    "default": MouseFieldIconDefaultDuotone,
    "light": MouseFieldIconLightDuotone,
    "regular": MouseFieldIconRegularDuotone,
    "thin": MouseFieldIconThinDuotone,
  },
  "sharp": {
    "light": MouseFieldIconLightSharp,
    "regular": MouseFieldIconRegularSharp,
    "solid": MouseFieldIconSolidSharp,
    "thin": MouseFieldIconThinSharp,
  },
  "sharp-duotone": {
    "light": MouseFieldIconLightSharpDuotone,
    "regular": MouseFieldIconRegularSharpDuotone,
    "solid": MouseFieldIconSolidSharpDuotone,
    "thin": MouseFieldIconThinSharpDuotone,
  },
};

export const MouseFieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
