import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeriodIconLight as PeriodIconLightClassic, PeriodIconRegular as PeriodIconRegularClassic, PeriodIconSolid as PeriodIconSolidClassic, PeriodIconThin as PeriodIconThinClassic } from "../static/classic/p.js";
import { PeriodIconLight as PeriodIconLightDuotone, PeriodIconRegular as PeriodIconRegularDuotone, PeriodIconThin as PeriodIconThinDuotone } from "../static/duotone/p.js";
import { PeriodIconLight as PeriodIconLightSharp, PeriodIconRegular as PeriodIconRegularSharp, PeriodIconSolid as PeriodIconSolidSharp, PeriodIconThin as PeriodIconThinSharp } from "../static/sharp/p.js";
import { PeriodIconLight as PeriodIconLightSharpDuotone, PeriodIconRegular as PeriodIconRegularSharpDuotone, PeriodIconThin as PeriodIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeriodIconLightClassic,
    "regular": PeriodIconRegularClassic,
    "solid": PeriodIconSolidClassic,
    "thin": PeriodIconThinClassic,
  },
  "duotone": {
    "light": PeriodIconLightDuotone,
    "regular": PeriodIconRegularDuotone,
    "thin": PeriodIconThinDuotone,
  },
  "sharp": {
    "light": PeriodIconLightSharp,
    "regular": PeriodIconRegularSharp,
    "solid": PeriodIconSolidSharp,
    "thin": PeriodIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeriodIconLightSharpDuotone,
    "regular": PeriodIconRegularSharpDuotone,
    "thin": PeriodIconThinSharpDuotone,
  },
};

export const PeriodIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
