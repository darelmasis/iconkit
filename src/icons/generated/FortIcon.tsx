import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FortIconLight as FortIconLightClassic, FortIconRegular as FortIconRegularClassic, FortIconSolid as FortIconSolidClassic, FortIconThin as FortIconThinClassic } from "../static/classic/f.js";
import { FortIconDefault as FortIconDefaultDuotone, FortIconLight as FortIconLightDuotone, FortIconRegular as FortIconRegularDuotone, FortIconThin as FortIconThinDuotone } from "../static/duotone/f.js";
import { FortIconLight as FortIconLightSharp, FortIconRegular as FortIconRegularSharp, FortIconSolid as FortIconSolidSharp, FortIconThin as FortIconThinSharp } from "../static/sharp/f.js";
import { FortIconLight as FortIconLightSharpDuotone, FortIconRegular as FortIconRegularSharpDuotone, FortIconSolid as FortIconSolidSharpDuotone, FortIconThin as FortIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FortIconLightClassic,
    "regular": FortIconRegularClassic,
    "solid": FortIconSolidClassic,
    "thin": FortIconThinClassic,
  },
  "duotone": {
    "default": FortIconDefaultDuotone,
    "light": FortIconLightDuotone,
    "regular": FortIconRegularDuotone,
    "thin": FortIconThinDuotone,
  },
  "sharp": {
    "light": FortIconLightSharp,
    "regular": FortIconRegularSharp,
    "solid": FortIconSolidSharp,
    "thin": FortIconThinSharp,
  },
  "sharp-duotone": {
    "light": FortIconLightSharpDuotone,
    "regular": FortIconRegularSharpDuotone,
    "solid": FortIconSolidSharpDuotone,
    "thin": FortIconThinSharpDuotone,
  },
};

export const FortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
