import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RaccoonIconLight as RaccoonIconLightClassic, RaccoonIconRegular as RaccoonIconRegularClassic, RaccoonIconSolid as RaccoonIconSolidClassic, RaccoonIconThin as RaccoonIconThinClassic } from "../static/classic/r.js";
import { RaccoonIconDefault as RaccoonIconDefaultDuotone, RaccoonIconLight as RaccoonIconLightDuotone, RaccoonIconRegular as RaccoonIconRegularDuotone, RaccoonIconThin as RaccoonIconThinDuotone } from "../static/duotone/r.js";
import { RaccoonIconLight as RaccoonIconLightSharp, RaccoonIconRegular as RaccoonIconRegularSharp, RaccoonIconSolid as RaccoonIconSolidSharp, RaccoonIconThin as RaccoonIconThinSharp } from "../static/sharp/r.js";
import { RaccoonIconLight as RaccoonIconLightSharpDuotone, RaccoonIconRegular as RaccoonIconRegularSharpDuotone, RaccoonIconSolid as RaccoonIconSolidSharpDuotone, RaccoonIconThin as RaccoonIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RaccoonIconLightClassic,
    "regular": RaccoonIconRegularClassic,
    "solid": RaccoonIconSolidClassic,
    "thin": RaccoonIconThinClassic,
  },
  "duotone": {
    "default": RaccoonIconDefaultDuotone,
    "light": RaccoonIconLightDuotone,
    "regular": RaccoonIconRegularDuotone,
    "thin": RaccoonIconThinDuotone,
  },
  "sharp": {
    "light": RaccoonIconLightSharp,
    "regular": RaccoonIconRegularSharp,
    "solid": RaccoonIconSolidSharp,
    "thin": RaccoonIconThinSharp,
  },
  "sharp-duotone": {
    "light": RaccoonIconLightSharpDuotone,
    "regular": RaccoonIconRegularSharpDuotone,
    "solid": RaccoonIconSolidSharpDuotone,
    "thin": RaccoonIconThinSharpDuotone,
  },
};

export const RaccoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
