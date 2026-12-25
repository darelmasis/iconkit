import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShirtTankTopIconLight as ShirtTankTopIconLightClassic, ShirtTankTopIconRegular as ShirtTankTopIconRegularClassic, ShirtTankTopIconSolid as ShirtTankTopIconSolidClassic, ShirtTankTopIconThin as ShirtTankTopIconThinClassic } from "../static/classic/s.js";
import { ShirtTankTopIconLight as ShirtTankTopIconLightDuotone, ShirtTankTopIconRegular as ShirtTankTopIconRegularDuotone, ShirtTankTopIconThin as ShirtTankTopIconThinDuotone } from "../static/duotone/s.js";
import { ShirtTankTopIconLight as ShirtTankTopIconLightSharp, ShirtTankTopIconRegular as ShirtTankTopIconRegularSharp, ShirtTankTopIconSolid as ShirtTankTopIconSolidSharp, ShirtTankTopIconThin as ShirtTankTopIconThinSharp } from "../static/sharp/s.js";
import { ShirtTankTopIconLight as ShirtTankTopIconLightSharpDuotone, ShirtTankTopIconRegular as ShirtTankTopIconRegularSharpDuotone, ShirtTankTopIconThin as ShirtTankTopIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShirtTankTopIconLightClassic,
    "regular": ShirtTankTopIconRegularClassic,
    "solid": ShirtTankTopIconSolidClassic,
    "thin": ShirtTankTopIconThinClassic,
  },
  "duotone": {
    "light": ShirtTankTopIconLightDuotone,
    "regular": ShirtTankTopIconRegularDuotone,
    "thin": ShirtTankTopIconThinDuotone,
  },
  "sharp": {
    "light": ShirtTankTopIconLightSharp,
    "regular": ShirtTankTopIconRegularSharp,
    "solid": ShirtTankTopIconSolidSharp,
    "thin": ShirtTankTopIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShirtTankTopIconLightSharpDuotone,
    "regular": ShirtTankTopIconRegularSharpDuotone,
    "thin": ShirtTankTopIconThinSharpDuotone,
  },
};

export const ShirtTankTopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
