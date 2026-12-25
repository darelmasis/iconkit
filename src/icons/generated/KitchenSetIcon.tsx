import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KitchenSetIconLight as KitchenSetIconLightClassic, KitchenSetIconRegular as KitchenSetIconRegularClassic, KitchenSetIconSolid as KitchenSetIconSolidClassic, KitchenSetIconThin as KitchenSetIconThinClassic } from "../static/classic/k.js";
import { KitchenSetIconDefault as KitchenSetIconDefaultDuotone, KitchenSetIconLight as KitchenSetIconLightDuotone, KitchenSetIconRegular as KitchenSetIconRegularDuotone, KitchenSetIconThin as KitchenSetIconThinDuotone } from "../static/duotone/k.js";
import { KitchenSetIconLight as KitchenSetIconLightSharp, KitchenSetIconRegular as KitchenSetIconRegularSharp, KitchenSetIconSolid as KitchenSetIconSolidSharp, KitchenSetIconThin as KitchenSetIconThinSharp } from "../static/sharp/k.js";
import { KitchenSetIconLight as KitchenSetIconLightSharpDuotone, KitchenSetIconRegular as KitchenSetIconRegularSharpDuotone, KitchenSetIconSolid as KitchenSetIconSolidSharpDuotone, KitchenSetIconThin as KitchenSetIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KitchenSetIconLightClassic,
    "regular": KitchenSetIconRegularClassic,
    "solid": KitchenSetIconSolidClassic,
    "thin": KitchenSetIconThinClassic,
  },
  "duotone": {
    "default": KitchenSetIconDefaultDuotone,
    "light": KitchenSetIconLightDuotone,
    "regular": KitchenSetIconRegularDuotone,
    "thin": KitchenSetIconThinDuotone,
  },
  "sharp": {
    "light": KitchenSetIconLightSharp,
    "regular": KitchenSetIconRegularSharp,
    "solid": KitchenSetIconSolidSharp,
    "thin": KitchenSetIconThinSharp,
  },
  "sharp-duotone": {
    "light": KitchenSetIconLightSharpDuotone,
    "regular": KitchenSetIconRegularSharpDuotone,
    "solid": KitchenSetIconSolidSharpDuotone,
    "thin": KitchenSetIconThinSharpDuotone,
  },
};

export const KitchenSetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
