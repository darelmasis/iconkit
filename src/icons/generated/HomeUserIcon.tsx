import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HomeUserIconLight as HomeUserIconLightClassic, HomeUserIconRegular as HomeUserIconRegularClassic, HomeUserIconSolid as HomeUserIconSolidClassic, HomeUserIconThin as HomeUserIconThinClassic } from "../static/classic/h.js";
import { HomeUserIconDefault as HomeUserIconDefaultDuotone, HomeUserIconLight as HomeUserIconLightDuotone, HomeUserIconRegular as HomeUserIconRegularDuotone, HomeUserIconThin as HomeUserIconThinDuotone } from "../static/duotone/h.js";
import { HomeUserIconLight as HomeUserIconLightSharp, HomeUserIconRegular as HomeUserIconRegularSharp, HomeUserIconSolid as HomeUserIconSolidSharp, HomeUserIconThin as HomeUserIconThinSharp } from "../static/sharp/h.js";
import { HomeUserIconLight as HomeUserIconLightSharpDuotone, HomeUserIconRegular as HomeUserIconRegularSharpDuotone, HomeUserIconSolid as HomeUserIconSolidSharpDuotone, HomeUserIconThin as HomeUserIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HomeUserIconLightClassic,
    "regular": HomeUserIconRegularClassic,
    "solid": HomeUserIconSolidClassic,
    "thin": HomeUserIconThinClassic,
  },
  "duotone": {
    "default": HomeUserIconDefaultDuotone,
    "light": HomeUserIconLightDuotone,
    "regular": HomeUserIconRegularDuotone,
    "thin": HomeUserIconThinDuotone,
  },
  "sharp": {
    "light": HomeUserIconLightSharp,
    "regular": HomeUserIconRegularSharp,
    "solid": HomeUserIconSolidSharp,
    "thin": HomeUserIconThinSharp,
  },
  "sharp-duotone": {
    "light": HomeUserIconLightSharpDuotone,
    "regular": HomeUserIconRegularSharpDuotone,
    "solid": HomeUserIconSolidSharpDuotone,
    "thin": HomeUserIconThinSharpDuotone,
  },
};

export const HomeUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
