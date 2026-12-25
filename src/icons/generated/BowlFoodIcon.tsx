import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlFoodIconLight as BowlFoodIconLightClassic, BowlFoodIconRegular as BowlFoodIconRegularClassic, BowlFoodIconSolid as BowlFoodIconSolidClassic, BowlFoodIconThin as BowlFoodIconThinClassic } from "../static/classic/b.js";
import { BowlFoodIconDefault as BowlFoodIconDefaultDuotone, BowlFoodIconLight as BowlFoodIconLightDuotone, BowlFoodIconRegular as BowlFoodIconRegularDuotone, BowlFoodIconThin as BowlFoodIconThinDuotone } from "../static/duotone/b.js";
import { BowlFoodIconLight as BowlFoodIconLightSharp, BowlFoodIconRegular as BowlFoodIconRegularSharp, BowlFoodIconSolid as BowlFoodIconSolidSharp, BowlFoodIconThin as BowlFoodIconThinSharp } from "../static/sharp/b.js";
import { BowlFoodIconLight as BowlFoodIconLightSharpDuotone, BowlFoodIconRegular as BowlFoodIconRegularSharpDuotone, BowlFoodIconSolid as BowlFoodIconSolidSharpDuotone, BowlFoodIconThin as BowlFoodIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlFoodIconLightClassic,
    "regular": BowlFoodIconRegularClassic,
    "solid": BowlFoodIconSolidClassic,
    "thin": BowlFoodIconThinClassic,
  },
  "duotone": {
    "default": BowlFoodIconDefaultDuotone,
    "light": BowlFoodIconLightDuotone,
    "regular": BowlFoodIconRegularDuotone,
    "thin": BowlFoodIconThinDuotone,
  },
  "sharp": {
    "light": BowlFoodIconLightSharp,
    "regular": BowlFoodIconRegularSharp,
    "solid": BowlFoodIconSolidSharp,
    "thin": BowlFoodIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlFoodIconLightSharpDuotone,
    "regular": BowlFoodIconRegularSharpDuotone,
    "solid": BowlFoodIconSolidSharpDuotone,
    "thin": BowlFoodIconThinSharpDuotone,
  },
};

export const BowlFoodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
