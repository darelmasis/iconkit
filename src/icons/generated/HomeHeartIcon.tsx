import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HomeHeartIconLight as HomeHeartIconLightClassic, HomeHeartIconRegular as HomeHeartIconRegularClassic, HomeHeartIconSolid as HomeHeartIconSolidClassic, HomeHeartIconThin as HomeHeartIconThinClassic } from "../static/classic/h.js";
import { HomeHeartIconDefault as HomeHeartIconDefaultDuotone, HomeHeartIconLight as HomeHeartIconLightDuotone, HomeHeartIconRegular as HomeHeartIconRegularDuotone, HomeHeartIconThin as HomeHeartIconThinDuotone } from "../static/duotone/h.js";
import { HomeHeartIconLight as HomeHeartIconLightSharp, HomeHeartIconRegular as HomeHeartIconRegularSharp, HomeHeartIconSolid as HomeHeartIconSolidSharp, HomeHeartIconThin as HomeHeartIconThinSharp } from "../static/sharp/h.js";
import { HomeHeartIconLight as HomeHeartIconLightSharpDuotone, HomeHeartIconRegular as HomeHeartIconRegularSharpDuotone, HomeHeartIconSolid as HomeHeartIconSolidSharpDuotone, HomeHeartIconThin as HomeHeartIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HomeHeartIconLightClassic,
    "regular": HomeHeartIconRegularClassic,
    "solid": HomeHeartIconSolidClassic,
    "thin": HomeHeartIconThinClassic,
  },
  "duotone": {
    "default": HomeHeartIconDefaultDuotone,
    "light": HomeHeartIconLightDuotone,
    "regular": HomeHeartIconRegularDuotone,
    "thin": HomeHeartIconThinDuotone,
  },
  "sharp": {
    "light": HomeHeartIconLightSharp,
    "regular": HomeHeartIconRegularSharp,
    "solid": HomeHeartIconSolidSharp,
    "thin": HomeHeartIconThinSharp,
  },
  "sharp-duotone": {
    "light": HomeHeartIconLightSharpDuotone,
    "regular": HomeHeartIconRegularSharpDuotone,
    "solid": HomeHeartIconSolidSharpDuotone,
    "thin": HomeHeartIconThinSharpDuotone,
  },
};

export const HomeHeartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
