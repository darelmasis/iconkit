import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BasketballHoopIconLight as BasketballHoopIconLightClassic, BasketballHoopIconRegular as BasketballHoopIconRegularClassic, BasketballHoopIconSolid as BasketballHoopIconSolidClassic, BasketballHoopIconThin as BasketballHoopIconThinClassic } from "../static/classic/b.js";
import { BasketballHoopIconDefault as BasketballHoopIconDefaultDuotone, BasketballHoopIconLight as BasketballHoopIconLightDuotone, BasketballHoopIconRegular as BasketballHoopIconRegularDuotone, BasketballHoopIconThin as BasketballHoopIconThinDuotone } from "../static/duotone/b.js";
import { BasketballHoopIconLight as BasketballHoopIconLightSharp, BasketballHoopIconRegular as BasketballHoopIconRegularSharp, BasketballHoopIconSolid as BasketballHoopIconSolidSharp, BasketballHoopIconThin as BasketballHoopIconThinSharp } from "../static/sharp/b.js";
import { BasketballHoopIconLight as BasketballHoopIconLightSharpDuotone, BasketballHoopIconRegular as BasketballHoopIconRegularSharpDuotone, BasketballHoopIconSolid as BasketballHoopIconSolidSharpDuotone, BasketballHoopIconThin as BasketballHoopIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BasketballHoopIconLightClassic,
    "regular": BasketballHoopIconRegularClassic,
    "solid": BasketballHoopIconSolidClassic,
    "thin": BasketballHoopIconThinClassic,
  },
  "duotone": {
    "default": BasketballHoopIconDefaultDuotone,
    "light": BasketballHoopIconLightDuotone,
    "regular": BasketballHoopIconRegularDuotone,
    "thin": BasketballHoopIconThinDuotone,
  },
  "sharp": {
    "light": BasketballHoopIconLightSharp,
    "regular": BasketballHoopIconRegularSharp,
    "solid": BasketballHoopIconSolidSharp,
    "thin": BasketballHoopIconThinSharp,
  },
  "sharp-duotone": {
    "light": BasketballHoopIconLightSharpDuotone,
    "regular": BasketballHoopIconRegularSharpDuotone,
    "solid": BasketballHoopIconSolidSharpDuotone,
    "thin": BasketballHoopIconThinSharpDuotone,
  },
};

export const BasketballHoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
