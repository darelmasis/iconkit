import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HomeBlankIconLight as HomeBlankIconLightClassic, HomeBlankIconRegular as HomeBlankIconRegularClassic, HomeBlankIconSolid as HomeBlankIconSolidClassic, HomeBlankIconThin as HomeBlankIconThinClassic } from "../static/classic/h.js";
import { HomeBlankIconDefault as HomeBlankIconDefaultDuotone, HomeBlankIconLight as HomeBlankIconLightDuotone, HomeBlankIconRegular as HomeBlankIconRegularDuotone, HomeBlankIconThin as HomeBlankIconThinDuotone } from "../static/duotone/h.js";
import { HomeBlankIconLight as HomeBlankIconLightSharp, HomeBlankIconRegular as HomeBlankIconRegularSharp, HomeBlankIconSolid as HomeBlankIconSolidSharp, HomeBlankIconThin as HomeBlankIconThinSharp } from "../static/sharp/h.js";
import { HomeBlankIconLight as HomeBlankIconLightSharpDuotone, HomeBlankIconRegular as HomeBlankIconRegularSharpDuotone, HomeBlankIconSolid as HomeBlankIconSolidSharpDuotone, HomeBlankIconThin as HomeBlankIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HomeBlankIconLightClassic,
    "regular": HomeBlankIconRegularClassic,
    "solid": HomeBlankIconSolidClassic,
    "thin": HomeBlankIconThinClassic,
  },
  "duotone": {
    "default": HomeBlankIconDefaultDuotone,
    "light": HomeBlankIconLightDuotone,
    "regular": HomeBlankIconRegularDuotone,
    "thin": HomeBlankIconThinDuotone,
  },
  "sharp": {
    "light": HomeBlankIconLightSharp,
    "regular": HomeBlankIconRegularSharp,
    "solid": HomeBlankIconSolidSharp,
    "thin": HomeBlankIconThinSharp,
  },
  "sharp-duotone": {
    "light": HomeBlankIconLightSharpDuotone,
    "regular": HomeBlankIconRegularSharpDuotone,
    "solid": HomeBlankIconSolidSharpDuotone,
    "thin": HomeBlankIconThinSharpDuotone,
  },
};

export const HomeBlankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
