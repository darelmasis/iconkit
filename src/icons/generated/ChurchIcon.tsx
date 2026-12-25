import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ChurchIconLight as ChurchIconLightClassic, ChurchIconRegular as ChurchIconRegularClassic, ChurchIconSolid as ChurchIconSolidClassic, ChurchIconThin as ChurchIconThinClassic } from "../static/classic/c.js";
import { ChurchIconDefault as ChurchIconDefaultDuotone, ChurchIconLight as ChurchIconLightDuotone, ChurchIconRegular as ChurchIconRegularDuotone, ChurchIconThin as ChurchIconThinDuotone } from "../static/duotone/c.js";
import { ChurchIconLight as ChurchIconLightSharp, ChurchIconRegular as ChurchIconRegularSharp, ChurchIconSolid as ChurchIconSolidSharp, ChurchIconThin as ChurchIconThinSharp } from "../static/sharp/c.js";
import { ChurchIconLight as ChurchIconLightSharpDuotone, ChurchIconRegular as ChurchIconRegularSharpDuotone, ChurchIconSolid as ChurchIconSolidSharpDuotone, ChurchIconThin as ChurchIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ChurchIconLightClassic,
    "regular": ChurchIconRegularClassic,
    "solid": ChurchIconSolidClassic,
    "thin": ChurchIconThinClassic,
  },
  "duotone": {
    "default": ChurchIconDefaultDuotone,
    "light": ChurchIconLightDuotone,
    "regular": ChurchIconRegularDuotone,
    "thin": ChurchIconThinDuotone,
  },
  "sharp": {
    "light": ChurchIconLightSharp,
    "regular": ChurchIconRegularSharp,
    "solid": ChurchIconSolidSharp,
    "thin": ChurchIconThinSharp,
  },
  "sharp-duotone": {
    "light": ChurchIconLightSharpDuotone,
    "regular": ChurchIconRegularSharpDuotone,
    "solid": ChurchIconSolidSharpDuotone,
    "thin": ChurchIconThinSharpDuotone,
  },
};

export const ChurchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
