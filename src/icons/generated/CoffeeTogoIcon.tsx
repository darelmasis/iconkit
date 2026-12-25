import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffeeTogoIconLight as CoffeeTogoIconLightClassic, CoffeeTogoIconRegular as CoffeeTogoIconRegularClassic, CoffeeTogoIconSolid as CoffeeTogoIconSolidClassic, CoffeeTogoIconThin as CoffeeTogoIconThinClassic } from "../static/classic/c.js";
import { CoffeeTogoIconDefault as CoffeeTogoIconDefaultDuotone, CoffeeTogoIconLight as CoffeeTogoIconLightDuotone, CoffeeTogoIconRegular as CoffeeTogoIconRegularDuotone, CoffeeTogoIconThin as CoffeeTogoIconThinDuotone } from "../static/duotone/c.js";
import { CoffeeTogoIconLight as CoffeeTogoIconLightSharp, CoffeeTogoIconRegular as CoffeeTogoIconRegularSharp, CoffeeTogoIconSolid as CoffeeTogoIconSolidSharp, CoffeeTogoIconThin as CoffeeTogoIconThinSharp } from "../static/sharp/c.js";
import { CoffeeTogoIconLight as CoffeeTogoIconLightSharpDuotone, CoffeeTogoIconRegular as CoffeeTogoIconRegularSharpDuotone, CoffeeTogoIconSolid as CoffeeTogoIconSolidSharpDuotone, CoffeeTogoIconThin as CoffeeTogoIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffeeTogoIconLightClassic,
    "regular": CoffeeTogoIconRegularClassic,
    "solid": CoffeeTogoIconSolidClassic,
    "thin": CoffeeTogoIconThinClassic,
  },
  "duotone": {
    "default": CoffeeTogoIconDefaultDuotone,
    "light": CoffeeTogoIconLightDuotone,
    "regular": CoffeeTogoIconRegularDuotone,
    "thin": CoffeeTogoIconThinDuotone,
  },
  "sharp": {
    "light": CoffeeTogoIconLightSharp,
    "regular": CoffeeTogoIconRegularSharp,
    "solid": CoffeeTogoIconSolidSharp,
    "thin": CoffeeTogoIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffeeTogoIconLightSharpDuotone,
    "regular": CoffeeTogoIconRegularSharpDuotone,
    "solid": CoffeeTogoIconSolidSharpDuotone,
    "thin": CoffeeTogoIconThinSharpDuotone,
  },
};

export const CoffeeTogoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
