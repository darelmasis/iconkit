import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeterFireIconLight as MeterFireIconLightClassic, MeterFireIconRegular as MeterFireIconRegularClassic, MeterFireIconSolid as MeterFireIconSolidClassic, MeterFireIconThin as MeterFireIconThinClassic } from "../static/classic/m.js";
import { MeterFireIconDefault as MeterFireIconDefaultDuotone, MeterFireIconLight as MeterFireIconLightDuotone, MeterFireIconRegular as MeterFireIconRegularDuotone, MeterFireIconThin as MeterFireIconThinDuotone } from "../static/duotone/m.js";
import { MeterFireIconLight as MeterFireIconLightSharp, MeterFireIconRegular as MeterFireIconRegularSharp, MeterFireIconSolid as MeterFireIconSolidSharp, MeterFireIconThin as MeterFireIconThinSharp } from "../static/sharp/m.js";
import { MeterFireIconLight as MeterFireIconLightSharpDuotone, MeterFireIconRegular as MeterFireIconRegularSharpDuotone, MeterFireIconSolid as MeterFireIconSolidSharpDuotone, MeterFireIconThin as MeterFireIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeterFireIconLightClassic,
    "regular": MeterFireIconRegularClassic,
    "solid": MeterFireIconSolidClassic,
    "thin": MeterFireIconThinClassic,
  },
  "duotone": {
    "default": MeterFireIconDefaultDuotone,
    "light": MeterFireIconLightDuotone,
    "regular": MeterFireIconRegularDuotone,
    "thin": MeterFireIconThinDuotone,
  },
  "sharp": {
    "light": MeterFireIconLightSharp,
    "regular": MeterFireIconRegularSharp,
    "solid": MeterFireIconSolidSharp,
    "thin": MeterFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeterFireIconLightSharpDuotone,
    "regular": MeterFireIconRegularSharpDuotone,
    "solid": MeterFireIconSolidSharpDuotone,
    "thin": MeterFireIconThinSharpDuotone,
  },
};

export const MeterFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
