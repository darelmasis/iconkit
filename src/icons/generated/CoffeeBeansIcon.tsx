import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffeeBeansIconLight as CoffeeBeansIconLightClassic, CoffeeBeansIconRegular as CoffeeBeansIconRegularClassic, CoffeeBeansIconSolid as CoffeeBeansIconSolidClassic, CoffeeBeansIconThin as CoffeeBeansIconThinClassic } from "../static/classic/c.js";
import { CoffeeBeansIconDefault as CoffeeBeansIconDefaultDuotone, CoffeeBeansIconLight as CoffeeBeansIconLightDuotone, CoffeeBeansIconRegular as CoffeeBeansIconRegularDuotone, CoffeeBeansIconThin as CoffeeBeansIconThinDuotone } from "../static/duotone/c.js";
import { CoffeeBeansIconLight as CoffeeBeansIconLightSharp, CoffeeBeansIconRegular as CoffeeBeansIconRegularSharp, CoffeeBeansIconSolid as CoffeeBeansIconSolidSharp, CoffeeBeansIconThin as CoffeeBeansIconThinSharp } from "../static/sharp/c.js";
import { CoffeeBeansIconLight as CoffeeBeansIconLightSharpDuotone, CoffeeBeansIconRegular as CoffeeBeansIconRegularSharpDuotone, CoffeeBeansIconSolid as CoffeeBeansIconSolidSharpDuotone, CoffeeBeansIconThin as CoffeeBeansIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffeeBeansIconLightClassic,
    "regular": CoffeeBeansIconRegularClassic,
    "solid": CoffeeBeansIconSolidClassic,
    "thin": CoffeeBeansIconThinClassic,
  },
  "duotone": {
    "default": CoffeeBeansIconDefaultDuotone,
    "light": CoffeeBeansIconLightDuotone,
    "regular": CoffeeBeansIconRegularDuotone,
    "thin": CoffeeBeansIconThinDuotone,
  },
  "sharp": {
    "light": CoffeeBeansIconLightSharp,
    "regular": CoffeeBeansIconRegularSharp,
    "solid": CoffeeBeansIconSolidSharp,
    "thin": CoffeeBeansIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffeeBeansIconLightSharpDuotone,
    "regular": CoffeeBeansIconRegularSharpDuotone,
    "solid": CoffeeBeansIconSolidSharpDuotone,
    "thin": CoffeeBeansIconThinSharpDuotone,
  },
};

export const CoffeeBeansIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
