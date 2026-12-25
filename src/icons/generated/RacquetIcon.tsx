import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RacquetIconLight as RacquetIconLightClassic, RacquetIconRegular as RacquetIconRegularClassic, RacquetIconSolid as RacquetIconSolidClassic, RacquetIconThin as RacquetIconThinClassic } from "../static/classic/r.js";
import { RacquetIconDefault as RacquetIconDefaultDuotone, RacquetIconLight as RacquetIconLightDuotone, RacquetIconRegular as RacquetIconRegularDuotone, RacquetIconThin as RacquetIconThinDuotone } from "../static/duotone/r.js";
import { RacquetIconLight as RacquetIconLightSharp, RacquetIconRegular as RacquetIconRegularSharp, RacquetIconSolid as RacquetIconSolidSharp, RacquetIconThin as RacquetIconThinSharp } from "../static/sharp/r.js";
import { RacquetIconLight as RacquetIconLightSharpDuotone, RacquetIconRegular as RacquetIconRegularSharpDuotone, RacquetIconSolid as RacquetIconSolidSharpDuotone, RacquetIconThin as RacquetIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RacquetIconLightClassic,
    "regular": RacquetIconRegularClassic,
    "solid": RacquetIconSolidClassic,
    "thin": RacquetIconThinClassic,
  },
  "duotone": {
    "default": RacquetIconDefaultDuotone,
    "light": RacquetIconLightDuotone,
    "regular": RacquetIconRegularDuotone,
    "thin": RacquetIconThinDuotone,
  },
  "sharp": {
    "light": RacquetIconLightSharp,
    "regular": RacquetIconRegularSharp,
    "solid": RacquetIconSolidSharp,
    "thin": RacquetIconThinSharp,
  },
  "sharp-duotone": {
    "light": RacquetIconLightSharpDuotone,
    "regular": RacquetIconRegularSharpDuotone,
    "solid": RacquetIconSolidSharpDuotone,
    "thin": RacquetIconThinSharpDuotone,
  },
};

export const RacquetIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
