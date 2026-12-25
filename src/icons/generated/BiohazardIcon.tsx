import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BiohazardIconLight as BiohazardIconLightClassic, BiohazardIconRegular as BiohazardIconRegularClassic, BiohazardIconSolid as BiohazardIconSolidClassic, BiohazardIconThin as BiohazardIconThinClassic } from "../static/classic/b.js";
import { BiohazardIconDefault as BiohazardIconDefaultDuotone, BiohazardIconLight as BiohazardIconLightDuotone, BiohazardIconRegular as BiohazardIconRegularDuotone, BiohazardIconThin as BiohazardIconThinDuotone } from "../static/duotone/b.js";
import { BiohazardIconLight as BiohazardIconLightSharp, BiohazardIconRegular as BiohazardIconRegularSharp, BiohazardIconSolid as BiohazardIconSolidSharp, BiohazardIconThin as BiohazardIconThinSharp } from "../static/sharp/b.js";
import { BiohazardIconLight as BiohazardIconLightSharpDuotone, BiohazardIconRegular as BiohazardIconRegularSharpDuotone, BiohazardIconSolid as BiohazardIconSolidSharpDuotone, BiohazardIconThin as BiohazardIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BiohazardIconLightClassic,
    "regular": BiohazardIconRegularClassic,
    "solid": BiohazardIconSolidClassic,
    "thin": BiohazardIconThinClassic,
  },
  "duotone": {
    "default": BiohazardIconDefaultDuotone,
    "light": BiohazardIconLightDuotone,
    "regular": BiohazardIconRegularDuotone,
    "thin": BiohazardIconThinDuotone,
  },
  "sharp": {
    "light": BiohazardIconLightSharp,
    "regular": BiohazardIconRegularSharp,
    "solid": BiohazardIconSolidSharp,
    "thin": BiohazardIconThinSharp,
  },
  "sharp-duotone": {
    "light": BiohazardIconLightSharpDuotone,
    "regular": BiohazardIconRegularSharpDuotone,
    "solid": BiohazardIconSolidSharpDuotone,
    "thin": BiohazardIconThinSharpDuotone,
  },
};

export const BiohazardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
