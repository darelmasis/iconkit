import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BagsShoppingIconLight as BagsShoppingIconLightClassic, BagsShoppingIconRegular as BagsShoppingIconRegularClassic, BagsShoppingIconSolid as BagsShoppingIconSolidClassic, BagsShoppingIconThin as BagsShoppingIconThinClassic } from "../static/classic/b.js";
import { BagsShoppingIconDefault as BagsShoppingIconDefaultDuotone, BagsShoppingIconLight as BagsShoppingIconLightDuotone, BagsShoppingIconRegular as BagsShoppingIconRegularDuotone, BagsShoppingIconThin as BagsShoppingIconThinDuotone } from "../static/duotone/b.js";
import { BagsShoppingIconLight as BagsShoppingIconLightSharp, BagsShoppingIconRegular as BagsShoppingIconRegularSharp, BagsShoppingIconSolid as BagsShoppingIconSolidSharp, BagsShoppingIconThin as BagsShoppingIconThinSharp } from "../static/sharp/b.js";
import { BagsShoppingIconLight as BagsShoppingIconLightSharpDuotone, BagsShoppingIconRegular as BagsShoppingIconRegularSharpDuotone, BagsShoppingIconSolid as BagsShoppingIconSolidSharpDuotone, BagsShoppingIconThin as BagsShoppingIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BagsShoppingIconLightClassic,
    "regular": BagsShoppingIconRegularClassic,
    "solid": BagsShoppingIconSolidClassic,
    "thin": BagsShoppingIconThinClassic,
  },
  "duotone": {
    "default": BagsShoppingIconDefaultDuotone,
    "light": BagsShoppingIconLightDuotone,
    "regular": BagsShoppingIconRegularDuotone,
    "thin": BagsShoppingIconThinDuotone,
  },
  "sharp": {
    "light": BagsShoppingIconLightSharp,
    "regular": BagsShoppingIconRegularSharp,
    "solid": BagsShoppingIconSolidSharp,
    "thin": BagsShoppingIconThinSharp,
  },
  "sharp-duotone": {
    "light": BagsShoppingIconLightSharpDuotone,
    "regular": BagsShoppingIconRegularSharpDuotone,
    "solid": BagsShoppingIconSolidSharpDuotone,
    "thin": BagsShoppingIconThinSharpDuotone,
  },
};

export const BagsShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
