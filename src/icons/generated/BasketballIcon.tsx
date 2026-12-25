import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BasketballIconLight as BasketballIconLightClassic, BasketballIconRegular as BasketballIconRegularClassic, BasketballIconSolid as BasketballIconSolidClassic, BasketballIconThin as BasketballIconThinClassic } from "../static/classic/b.js";
import { BasketballIconDefault as BasketballIconDefaultDuotone, BasketballIconLight as BasketballIconLightDuotone, BasketballIconRegular as BasketballIconRegularDuotone, BasketballIconThin as BasketballIconThinDuotone } from "../static/duotone/b.js";
import { BasketballIconLight as BasketballIconLightSharp, BasketballIconRegular as BasketballIconRegularSharp, BasketballIconSolid as BasketballIconSolidSharp, BasketballIconThin as BasketballIconThinSharp } from "../static/sharp/b.js";
import { BasketballIconLight as BasketballIconLightSharpDuotone, BasketballIconRegular as BasketballIconRegularSharpDuotone, BasketballIconSolid as BasketballIconSolidSharpDuotone, BasketballIconThin as BasketballIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BasketballIconLightClassic,
    "regular": BasketballIconRegularClassic,
    "solid": BasketballIconSolidClassic,
    "thin": BasketballIconThinClassic,
  },
  "duotone": {
    "default": BasketballIconDefaultDuotone,
    "light": BasketballIconLightDuotone,
    "regular": BasketballIconRegularDuotone,
    "thin": BasketballIconThinDuotone,
  },
  "sharp": {
    "light": BasketballIconLightSharp,
    "regular": BasketballIconRegularSharp,
    "solid": BasketballIconSolidSharp,
    "thin": BasketballIconThinSharp,
  },
  "sharp-duotone": {
    "light": BasketballIconLightSharpDuotone,
    "regular": BasketballIconRegularSharpDuotone,
    "solid": BasketballIconSolidSharpDuotone,
    "thin": BasketballIconThinSharpDuotone,
  },
};

export const BasketballIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
