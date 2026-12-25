import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowArrowIconLight as BowArrowIconLightClassic, BowArrowIconRegular as BowArrowIconRegularClassic, BowArrowIconSolid as BowArrowIconSolidClassic, BowArrowIconThin as BowArrowIconThinClassic } from "../static/classic/b.js";
import { BowArrowIconDefault as BowArrowIconDefaultDuotone, BowArrowIconLight as BowArrowIconLightDuotone, BowArrowIconRegular as BowArrowIconRegularDuotone, BowArrowIconThin as BowArrowIconThinDuotone } from "../static/duotone/b.js";
import { BowArrowIconLight as BowArrowIconLightSharp, BowArrowIconRegular as BowArrowIconRegularSharp, BowArrowIconSolid as BowArrowIconSolidSharp, BowArrowIconThin as BowArrowIconThinSharp } from "../static/sharp/b.js";
import { BowArrowIconLight as BowArrowIconLightSharpDuotone, BowArrowIconRegular as BowArrowIconRegularSharpDuotone, BowArrowIconSolid as BowArrowIconSolidSharpDuotone, BowArrowIconThin as BowArrowIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowArrowIconLightClassic,
    "regular": BowArrowIconRegularClassic,
    "solid": BowArrowIconSolidClassic,
    "thin": BowArrowIconThinClassic,
  },
  "duotone": {
    "default": BowArrowIconDefaultDuotone,
    "light": BowArrowIconLightDuotone,
    "regular": BowArrowIconRegularDuotone,
    "thin": BowArrowIconThinDuotone,
  },
  "sharp": {
    "light": BowArrowIconLightSharp,
    "regular": BowArrowIconRegularSharp,
    "solid": BowArrowIconSolidSharp,
    "thin": BowArrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowArrowIconLightSharpDuotone,
    "regular": BowArrowIconRegularSharpDuotone,
    "solid": BowArrowIconSolidSharpDuotone,
    "thin": BowArrowIconThinSharpDuotone,
  },
};

export const BowArrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
