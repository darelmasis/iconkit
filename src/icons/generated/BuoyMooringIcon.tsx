import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BuoyMooringIconLight as BuoyMooringIconLightClassic, BuoyMooringIconRegular as BuoyMooringIconRegularClassic, BuoyMooringIconSolid as BuoyMooringIconSolidClassic, BuoyMooringIconThin as BuoyMooringIconThinClassic } from "../static/classic/b.js";
import { BuoyMooringIconDefault as BuoyMooringIconDefaultDuotone, BuoyMooringIconLight as BuoyMooringIconLightDuotone, BuoyMooringIconRegular as BuoyMooringIconRegularDuotone, BuoyMooringIconThin as BuoyMooringIconThinDuotone } from "../static/duotone/b.js";
import { BuoyMooringIconLight as BuoyMooringIconLightSharp, BuoyMooringIconRegular as BuoyMooringIconRegularSharp, BuoyMooringIconSolid as BuoyMooringIconSolidSharp, BuoyMooringIconThin as BuoyMooringIconThinSharp } from "../static/sharp/b.js";
import { BuoyMooringIconLight as BuoyMooringIconLightSharpDuotone, BuoyMooringIconRegular as BuoyMooringIconRegularSharpDuotone, BuoyMooringIconSolid as BuoyMooringIconSolidSharpDuotone, BuoyMooringIconThin as BuoyMooringIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BuoyMooringIconLightClassic,
    "regular": BuoyMooringIconRegularClassic,
    "solid": BuoyMooringIconSolidClassic,
    "thin": BuoyMooringIconThinClassic,
  },
  "duotone": {
    "default": BuoyMooringIconDefaultDuotone,
    "light": BuoyMooringIconLightDuotone,
    "regular": BuoyMooringIconRegularDuotone,
    "thin": BuoyMooringIconThinDuotone,
  },
  "sharp": {
    "light": BuoyMooringIconLightSharp,
    "regular": BuoyMooringIconRegularSharp,
    "solid": BuoyMooringIconSolidSharp,
    "thin": BuoyMooringIconThinSharp,
  },
  "sharp-duotone": {
    "light": BuoyMooringIconLightSharpDuotone,
    "regular": BuoyMooringIconRegularSharpDuotone,
    "solid": BuoyMooringIconSolidSharpDuotone,
    "thin": BuoyMooringIconThinSharpDuotone,
  },
};

export const BuoyMooringIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
