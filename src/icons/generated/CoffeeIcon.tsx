import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffeeIconLight as CoffeeIconLightClassic, CoffeeIconRegular as CoffeeIconRegularClassic, CoffeeIconSolid as CoffeeIconSolidClassic, CoffeeIconThin as CoffeeIconThinClassic } from "../static/classic/c.js";
import { CoffeeIconDefault as CoffeeIconDefaultDuotone, CoffeeIconLight as CoffeeIconLightDuotone, CoffeeIconRegular as CoffeeIconRegularDuotone, CoffeeIconThin as CoffeeIconThinDuotone } from "../static/duotone/c.js";
import { CoffeeIconLight as CoffeeIconLightSharp, CoffeeIconRegular as CoffeeIconRegularSharp, CoffeeIconSolid as CoffeeIconSolidSharp, CoffeeIconThin as CoffeeIconThinSharp } from "../static/sharp/c.js";
import { CoffeeIconLight as CoffeeIconLightSharpDuotone, CoffeeIconRegular as CoffeeIconRegularSharpDuotone, CoffeeIconSolid as CoffeeIconSolidSharpDuotone, CoffeeIconThin as CoffeeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";
import { CoffeeIconDuoSemibold as CoffeeIconDuoSemiboldUtility, CoffeeIconFillSemibold as CoffeeIconFillSemiboldUtility, CoffeeIconSemibold as CoffeeIconSemiboldUtility } from "../static/utility/c.js";
import { CoffeeIconSemibold as CoffeeIconSemiboldWhiteboard } from "../static/whiteboard/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffeeIconLightClassic,
    "regular": CoffeeIconRegularClassic,
    "solid": CoffeeIconSolidClassic,
    "thin": CoffeeIconThinClassic,
  },
  "duotone": {
    "default": CoffeeIconDefaultDuotone,
    "light": CoffeeIconLightDuotone,
    "regular": CoffeeIconRegularDuotone,
    "thin": CoffeeIconThinDuotone,
  },
  "sharp": {
    "light": CoffeeIconLightSharp,
    "regular": CoffeeIconRegularSharp,
    "solid": CoffeeIconSolidSharp,
    "thin": CoffeeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffeeIconLightSharpDuotone,
    "regular": CoffeeIconRegularSharpDuotone,
    "solid": CoffeeIconSolidSharpDuotone,
    "thin": CoffeeIconThinSharpDuotone,
  },
  "utility": {
    "duo-semibold": CoffeeIconDuoSemiboldUtility,
    "fill-semibold": CoffeeIconFillSemiboldUtility,
    "semibold": CoffeeIconSemiboldUtility,
  },
  "whiteboard": {
    "semibold": CoffeeIconSemiboldWhiteboard,
  },
};

export const CoffeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
