import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SuitcaseRollingIconLight as SuitcaseRollingIconLightClassic, SuitcaseRollingIconRegular as SuitcaseRollingIconRegularClassic, SuitcaseRollingIconSolid as SuitcaseRollingIconSolidClassic, SuitcaseRollingIconThin as SuitcaseRollingIconThinClassic } from "../static/classic/s.js";
import { SuitcaseRollingIconDefault as SuitcaseRollingIconDefaultDuotone, SuitcaseRollingIconLight as SuitcaseRollingIconLightDuotone, SuitcaseRollingIconRegular as SuitcaseRollingIconRegularDuotone, SuitcaseRollingIconThin as SuitcaseRollingIconThinDuotone } from "../static/duotone/s.js";
import { SuitcaseRollingIconLight as SuitcaseRollingIconLightSharp, SuitcaseRollingIconRegular as SuitcaseRollingIconRegularSharp, SuitcaseRollingIconSolid as SuitcaseRollingIconSolidSharp, SuitcaseRollingIconThin as SuitcaseRollingIconThinSharp } from "../static/sharp/s.js";
import { SuitcaseRollingIconLight as SuitcaseRollingIconLightSharpDuotone, SuitcaseRollingIconRegular as SuitcaseRollingIconRegularSharpDuotone, SuitcaseRollingIconSolid as SuitcaseRollingIconSolidSharpDuotone, SuitcaseRollingIconThin as SuitcaseRollingIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SuitcaseRollingIconLightClassic,
    "regular": SuitcaseRollingIconRegularClassic,
    "solid": SuitcaseRollingIconSolidClassic,
    "thin": SuitcaseRollingIconThinClassic,
  },
  "duotone": {
    "default": SuitcaseRollingIconDefaultDuotone,
    "light": SuitcaseRollingIconLightDuotone,
    "regular": SuitcaseRollingIconRegularDuotone,
    "thin": SuitcaseRollingIconThinDuotone,
  },
  "sharp": {
    "light": SuitcaseRollingIconLightSharp,
    "regular": SuitcaseRollingIconRegularSharp,
    "solid": SuitcaseRollingIconSolidSharp,
    "thin": SuitcaseRollingIconThinSharp,
  },
  "sharp-duotone": {
    "light": SuitcaseRollingIconLightSharpDuotone,
    "regular": SuitcaseRollingIconRegularSharpDuotone,
    "solid": SuitcaseRollingIconSolidSharpDuotone,
    "thin": SuitcaseRollingIconThinSharpDuotone,
  },
};

export const SuitcaseRollingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
