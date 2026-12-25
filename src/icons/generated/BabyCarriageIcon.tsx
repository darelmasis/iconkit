import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BabyCarriageIconLight as BabyCarriageIconLightClassic, BabyCarriageIconRegular as BabyCarriageIconRegularClassic, BabyCarriageIconSolid as BabyCarriageIconSolidClassic, BabyCarriageIconThin as BabyCarriageIconThinClassic } from "../static/classic/b.js";
import { BabyCarriageIconDefault as BabyCarriageIconDefaultDuotone, BabyCarriageIconLight as BabyCarriageIconLightDuotone, BabyCarriageIconRegular as BabyCarriageIconRegularDuotone, BabyCarriageIconThin as BabyCarriageIconThinDuotone } from "../static/duotone/b.js";
import { BabyCarriageIconLight as BabyCarriageIconLightSharp, BabyCarriageIconRegular as BabyCarriageIconRegularSharp, BabyCarriageIconSolid as BabyCarriageIconSolidSharp, BabyCarriageIconThin as BabyCarriageIconThinSharp } from "../static/sharp/b.js";
import { BabyCarriageIconLight as BabyCarriageIconLightSharpDuotone, BabyCarriageIconRegular as BabyCarriageIconRegularSharpDuotone, BabyCarriageIconSolid as BabyCarriageIconSolidSharpDuotone, BabyCarriageIconThin as BabyCarriageIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BabyCarriageIconLightClassic,
    "regular": BabyCarriageIconRegularClassic,
    "solid": BabyCarriageIconSolidClassic,
    "thin": BabyCarriageIconThinClassic,
  },
  "duotone": {
    "default": BabyCarriageIconDefaultDuotone,
    "light": BabyCarriageIconLightDuotone,
    "regular": BabyCarriageIconRegularDuotone,
    "thin": BabyCarriageIconThinDuotone,
  },
  "sharp": {
    "light": BabyCarriageIconLightSharp,
    "regular": BabyCarriageIconRegularSharp,
    "solid": BabyCarriageIconSolidSharp,
    "thin": BabyCarriageIconThinSharp,
  },
  "sharp-duotone": {
    "light": BabyCarriageIconLightSharpDuotone,
    "regular": BabyCarriageIconRegularSharpDuotone,
    "solid": BabyCarriageIconSolidSharpDuotone,
    "thin": BabyCarriageIconThinSharpDuotone,
  },
};

export const BabyCarriageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
