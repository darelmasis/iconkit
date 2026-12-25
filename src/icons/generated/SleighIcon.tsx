import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SleighIconLight as SleighIconLightClassic, SleighIconRegular as SleighIconRegularClassic, SleighIconSolid as SleighIconSolidClassic, SleighIconThin as SleighIconThinClassic } from "../static/classic/s.js";
import { SleighIconDefault as SleighIconDefaultDuotone, SleighIconLight as SleighIconLightDuotone, SleighIconRegular as SleighIconRegularDuotone, SleighIconThin as SleighIconThinDuotone } from "../static/duotone/s.js";
import { SleighIconLight as SleighIconLightSharp, SleighIconRegular as SleighIconRegularSharp, SleighIconSolid as SleighIconSolidSharp, SleighIconThin as SleighIconThinSharp } from "../static/sharp/s.js";
import { SleighIconLight as SleighIconLightSharpDuotone, SleighIconRegular as SleighIconRegularSharpDuotone, SleighIconSolid as SleighIconSolidSharpDuotone, SleighIconThin as SleighIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SleighIconLightClassic,
    "regular": SleighIconRegularClassic,
    "solid": SleighIconSolidClassic,
    "thin": SleighIconThinClassic,
  },
  "duotone": {
    "default": SleighIconDefaultDuotone,
    "light": SleighIconLightDuotone,
    "regular": SleighIconRegularDuotone,
    "thin": SleighIconThinDuotone,
  },
  "sharp": {
    "light": SleighIconLightSharp,
    "regular": SleighIconRegularSharp,
    "solid": SleighIconSolidSharp,
    "thin": SleighIconThinSharp,
  },
  "sharp-duotone": {
    "light": SleighIconLightSharpDuotone,
    "regular": SleighIconRegularSharpDuotone,
    "solid": SleighIconSolidSharpDuotone,
    "thin": SleighIconThinSharpDuotone,
  },
};

export const SleighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
