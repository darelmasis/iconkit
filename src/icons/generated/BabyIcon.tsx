import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BabyIconLight as BabyIconLightClassic, BabyIconRegular as BabyIconRegularClassic, BabyIconSolid as BabyIconSolidClassic, BabyIconThin as BabyIconThinClassic } from "../static/classic/b.js";
import { BabyIconDefault as BabyIconDefaultDuotone, BabyIconLight as BabyIconLightDuotone, BabyIconRegular as BabyIconRegularDuotone, BabyIconThin as BabyIconThinDuotone } from "../static/duotone/b.js";
import { BabyIconLight as BabyIconLightSharp, BabyIconRegular as BabyIconRegularSharp, BabyIconSolid as BabyIconSolidSharp, BabyIconThin as BabyIconThinSharp } from "../static/sharp/b.js";
import { BabyIconLight as BabyIconLightSharpDuotone, BabyIconRegular as BabyIconRegularSharpDuotone, BabyIconSolid as BabyIconSolidSharpDuotone, BabyIconThin as BabyIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BabyIconLightClassic,
    "regular": BabyIconRegularClassic,
    "solid": BabyIconSolidClassic,
    "thin": BabyIconThinClassic,
  },
  "duotone": {
    "default": BabyIconDefaultDuotone,
    "light": BabyIconLightDuotone,
    "regular": BabyIconRegularDuotone,
    "thin": BabyIconThinDuotone,
  },
  "sharp": {
    "light": BabyIconLightSharp,
    "regular": BabyIconRegularSharp,
    "solid": BabyIconSolidSharp,
    "thin": BabyIconThinSharp,
  },
  "sharp-duotone": {
    "light": BabyIconLightSharpDuotone,
    "regular": BabyIconRegularSharpDuotone,
    "solid": BabyIconSolidSharpDuotone,
    "thin": BabyIconThinSharpDuotone,
  },
};

export const BabyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
