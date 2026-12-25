import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SealIconLight as SealIconLightClassic, SealIconRegular as SealIconRegularClassic, SealIconSolid as SealIconSolidClassic, SealIconThin as SealIconThinClassic } from "../static/classic/s.js";
import { SealIconLight as SealIconLightDuotone, SealIconRegular as SealIconRegularDuotone, SealIconThin as SealIconThinDuotone } from "../static/duotone/s.js";
import { SealIconLight as SealIconLightSharp, SealIconRegular as SealIconRegularSharp, SealIconSolid as SealIconSolidSharp, SealIconThin as SealIconThinSharp } from "../static/sharp/s.js";
import { SealIconLight as SealIconLightSharpDuotone, SealIconRegular as SealIconRegularSharpDuotone, SealIconThin as SealIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SealIconLightClassic,
    "regular": SealIconRegularClassic,
    "solid": SealIconSolidClassic,
    "thin": SealIconThinClassic,
  },
  "duotone": {
    "light": SealIconLightDuotone,
    "regular": SealIconRegularDuotone,
    "thin": SealIconThinDuotone,
  },
  "sharp": {
    "light": SealIconLightSharp,
    "regular": SealIconRegularSharp,
    "solid": SealIconSolidSharp,
    "thin": SealIconThinSharp,
  },
  "sharp-duotone": {
    "light": SealIconLightSharpDuotone,
    "regular": SealIconRegularSharpDuotone,
    "thin": SealIconThinSharpDuotone,
  },
};

export const SealIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
