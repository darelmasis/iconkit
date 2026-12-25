import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BowlSaladIconLight as BowlSaladIconLightClassic, BowlSaladIconRegular as BowlSaladIconRegularClassic, BowlSaladIconSolid as BowlSaladIconSolidClassic, BowlSaladIconThin as BowlSaladIconThinClassic } from "../static/classic/b.js";
import { BowlSaladIconDefault as BowlSaladIconDefaultDuotone, BowlSaladIconLight as BowlSaladIconLightDuotone, BowlSaladIconRegular as BowlSaladIconRegularDuotone, BowlSaladIconThin as BowlSaladIconThinDuotone } from "../static/duotone/b.js";
import { BowlSaladIconLight as BowlSaladIconLightSharp, BowlSaladIconRegular as BowlSaladIconRegularSharp, BowlSaladIconSolid as BowlSaladIconSolidSharp, BowlSaladIconThin as BowlSaladIconThinSharp } from "../static/sharp/b.js";
import { BowlSaladIconLight as BowlSaladIconLightSharpDuotone, BowlSaladIconRegular as BowlSaladIconRegularSharpDuotone, BowlSaladIconSolid as BowlSaladIconSolidSharpDuotone, BowlSaladIconThin as BowlSaladIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BowlSaladIconLightClassic,
    "regular": BowlSaladIconRegularClassic,
    "solid": BowlSaladIconSolidClassic,
    "thin": BowlSaladIconThinClassic,
  },
  "duotone": {
    "default": BowlSaladIconDefaultDuotone,
    "light": BowlSaladIconLightDuotone,
    "regular": BowlSaladIconRegularDuotone,
    "thin": BowlSaladIconThinDuotone,
  },
  "sharp": {
    "light": BowlSaladIconLightSharp,
    "regular": BowlSaladIconRegularSharp,
    "solid": BowlSaladIconSolidSharp,
    "thin": BowlSaladIconThinSharp,
  },
  "sharp-duotone": {
    "light": BowlSaladIconLightSharpDuotone,
    "regular": BowlSaladIconRegularSharpDuotone,
    "solid": BowlSaladIconSolidSharpDuotone,
    "thin": BowlSaladIconThinSharpDuotone,
  },
};

export const BowlSaladIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
