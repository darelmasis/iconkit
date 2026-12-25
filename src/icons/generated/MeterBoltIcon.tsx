import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MeterBoltIconLight as MeterBoltIconLightClassic, MeterBoltIconRegular as MeterBoltIconRegularClassic, MeterBoltIconSolid as MeterBoltIconSolidClassic, MeterBoltIconThin as MeterBoltIconThinClassic } from "../static/classic/m.js";
import { MeterBoltIconDefault as MeterBoltIconDefaultDuotone, MeterBoltIconLight as MeterBoltIconLightDuotone, MeterBoltIconRegular as MeterBoltIconRegularDuotone, MeterBoltIconThin as MeterBoltIconThinDuotone } from "../static/duotone/m.js";
import { MeterBoltIconLight as MeterBoltIconLightSharp, MeterBoltIconRegular as MeterBoltIconRegularSharp, MeterBoltIconSolid as MeterBoltIconSolidSharp, MeterBoltIconThin as MeterBoltIconThinSharp } from "../static/sharp/m.js";
import { MeterBoltIconLight as MeterBoltIconLightSharpDuotone, MeterBoltIconRegular as MeterBoltIconRegularSharpDuotone, MeterBoltIconSolid as MeterBoltIconSolidSharpDuotone, MeterBoltIconThin as MeterBoltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MeterBoltIconLightClassic,
    "regular": MeterBoltIconRegularClassic,
    "solid": MeterBoltIconSolidClassic,
    "thin": MeterBoltIconThinClassic,
  },
  "duotone": {
    "default": MeterBoltIconDefaultDuotone,
    "light": MeterBoltIconLightDuotone,
    "regular": MeterBoltIconRegularDuotone,
    "thin": MeterBoltIconThinDuotone,
  },
  "sharp": {
    "light": MeterBoltIconLightSharp,
    "regular": MeterBoltIconRegularSharp,
    "solid": MeterBoltIconSolidSharp,
    "thin": MeterBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MeterBoltIconLightSharpDuotone,
    "regular": MeterBoltIconRegularSharpDuotone,
    "solid": MeterBoltIconSolidSharpDuotone,
    "thin": MeterBoltIconThinSharpDuotone,
  },
};

export const MeterBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
