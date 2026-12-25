import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeterIconLight as MeterIconLightClassic, MeterIconRegular as MeterIconRegularClassic, MeterIconSolid as MeterIconSolidClassic, MeterIconThin as MeterIconThinClassic } from "../static/classic/m.js";
import { MeterIconDefault as MeterIconDefaultDuotone, MeterIconLight as MeterIconLightDuotone, MeterIconRegular as MeterIconRegularDuotone, MeterIconThin as MeterIconThinDuotone } from "../static/duotone/m.js";
import { MeterIconLight as MeterIconLightSharp, MeterIconRegular as MeterIconRegularSharp, MeterIconSolid as MeterIconSolidSharp, MeterIconThin as MeterIconThinSharp } from "../static/sharp/m.js";
import { MeterIconLight as MeterIconLightSharpDuotone, MeterIconRegular as MeterIconRegularSharpDuotone, MeterIconSolid as MeterIconSolidSharpDuotone, MeterIconThin as MeterIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeterIconLightClassic,
    "regular": MeterIconRegularClassic,
    "solid": MeterIconSolidClassic,
    "thin": MeterIconThinClassic,
  },
  "duotone": {
    "default": MeterIconDefaultDuotone,
    "light": MeterIconLightDuotone,
    "regular": MeterIconRegularDuotone,
    "thin": MeterIconThinDuotone,
  },
  "sharp": {
    "light": MeterIconLightSharp,
    "regular": MeterIconRegularSharp,
    "solid": MeterIconSolidSharp,
    "thin": MeterIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeterIconLightSharpDuotone,
    "regular": MeterIconRegularSharpDuotone,
    "solid": MeterIconSolidSharpDuotone,
    "thin": MeterIconThinSharpDuotone,
  },
};

export const MeterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
