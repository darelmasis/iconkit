import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StaffIconLight as StaffIconLightClassic, StaffIconRegular as StaffIconRegularClassic, StaffIconSolid as StaffIconSolidClassic, StaffIconThin as StaffIconThinClassic } from "../static/classic/s.js";
import { StaffIconDefault as StaffIconDefaultDuotone, StaffIconLight as StaffIconLightDuotone, StaffIconRegular as StaffIconRegularDuotone, StaffIconThin as StaffIconThinDuotone } from "../static/duotone/s.js";
import { StaffIconLight as StaffIconLightSharp, StaffIconRegular as StaffIconRegularSharp, StaffIconSolid as StaffIconSolidSharp, StaffIconThin as StaffIconThinSharp } from "../static/sharp/s.js";
import { StaffIconLight as StaffIconLightSharpDuotone, StaffIconRegular as StaffIconRegularSharpDuotone, StaffIconSolid as StaffIconSolidSharpDuotone, StaffIconThin as StaffIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StaffIconLightClassic,
    "regular": StaffIconRegularClassic,
    "solid": StaffIconSolidClassic,
    "thin": StaffIconThinClassic,
  },
  "duotone": {
    "default": StaffIconDefaultDuotone,
    "light": StaffIconLightDuotone,
    "regular": StaffIconRegularDuotone,
    "thin": StaffIconThinDuotone,
  },
  "sharp": {
    "light": StaffIconLightSharp,
    "regular": StaffIconRegularSharp,
    "solid": StaffIconSolidSharp,
    "thin": StaffIconThinSharp,
  },
  "sharp-duotone": {
    "light": StaffIconLightSharpDuotone,
    "regular": StaffIconRegularSharpDuotone,
    "solid": StaffIconSolidSharpDuotone,
    "thin": StaffIconThinSharpDuotone,
  },
};

export const StaffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
