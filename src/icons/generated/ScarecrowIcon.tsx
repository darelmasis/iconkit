import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScarecrowIconLight as ScarecrowIconLightClassic, ScarecrowIconRegular as ScarecrowIconRegularClassic, ScarecrowIconSolid as ScarecrowIconSolidClassic, ScarecrowIconThin as ScarecrowIconThinClassic } from "../static/classic/s.js";
import { ScarecrowIconDefault as ScarecrowIconDefaultDuotone, ScarecrowIconLight as ScarecrowIconLightDuotone, ScarecrowIconRegular as ScarecrowIconRegularDuotone, ScarecrowIconThin as ScarecrowIconThinDuotone } from "../static/duotone/s.js";
import { ScarecrowIconLight as ScarecrowIconLightSharp, ScarecrowIconRegular as ScarecrowIconRegularSharp, ScarecrowIconSolid as ScarecrowIconSolidSharp, ScarecrowIconThin as ScarecrowIconThinSharp } from "../static/sharp/s.js";
import { ScarecrowIconLight as ScarecrowIconLightSharpDuotone, ScarecrowIconRegular as ScarecrowIconRegularSharpDuotone, ScarecrowIconSolid as ScarecrowIconSolidSharpDuotone, ScarecrowIconThin as ScarecrowIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScarecrowIconLightClassic,
    "regular": ScarecrowIconRegularClassic,
    "solid": ScarecrowIconSolidClassic,
    "thin": ScarecrowIconThinClassic,
  },
  "duotone": {
    "default": ScarecrowIconDefaultDuotone,
    "light": ScarecrowIconLightDuotone,
    "regular": ScarecrowIconRegularDuotone,
    "thin": ScarecrowIconThinDuotone,
  },
  "sharp": {
    "light": ScarecrowIconLightSharp,
    "regular": ScarecrowIconRegularSharp,
    "solid": ScarecrowIconSolidSharp,
    "thin": ScarecrowIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScarecrowIconLightSharpDuotone,
    "regular": ScarecrowIconRegularSharpDuotone,
    "solid": ScarecrowIconSolidSharpDuotone,
    "thin": ScarecrowIconThinSharpDuotone,
  },
};

export const ScarecrowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
