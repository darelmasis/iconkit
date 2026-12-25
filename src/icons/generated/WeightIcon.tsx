import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WeightIconLight as WeightIconLightClassic, WeightIconRegular as WeightIconRegularClassic, WeightIconSolid as WeightIconSolidClassic, WeightIconThin as WeightIconThinClassic } from "../static/classic/w.js";
import { WeightIconDefault as WeightIconDefaultDuotone, WeightIconLight as WeightIconLightDuotone, WeightIconRegular as WeightIconRegularDuotone, WeightIconThin as WeightIconThinDuotone } from "../static/duotone/w.js";
import { WeightIconLight as WeightIconLightSharp, WeightIconRegular as WeightIconRegularSharp, WeightIconSolid as WeightIconSolidSharp, WeightIconThin as WeightIconThinSharp } from "../static/sharp/w.js";
import { WeightIconLight as WeightIconLightSharpDuotone, WeightIconRegular as WeightIconRegularSharpDuotone, WeightIconSolid as WeightIconSolidSharpDuotone, WeightIconThin as WeightIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WeightIconLightClassic,
    "regular": WeightIconRegularClassic,
    "solid": WeightIconSolidClassic,
    "thin": WeightIconThinClassic,
  },
  "duotone": {
    "default": WeightIconDefaultDuotone,
    "light": WeightIconLightDuotone,
    "regular": WeightIconRegularDuotone,
    "thin": WeightIconThinDuotone,
  },
  "sharp": {
    "light": WeightIconLightSharp,
    "regular": WeightIconRegularSharp,
    "solid": WeightIconSolidSharp,
    "thin": WeightIconThinSharp,
  },
  "sharp-duotone": {
    "light": WeightIconLightSharpDuotone,
    "regular": WeightIconRegularSharpDuotone,
    "solid": WeightIconSolidSharpDuotone,
    "thin": WeightIconThinSharpDuotone,
  },
};

export const WeightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
