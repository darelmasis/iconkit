import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FanTableIconLight as FanTableIconLightClassic, FanTableIconRegular as FanTableIconRegularClassic, FanTableIconSolid as FanTableIconSolidClassic, FanTableIconThin as FanTableIconThinClassic } from "../static/classic/f.js";
import { FanTableIconDefault as FanTableIconDefaultDuotone, FanTableIconLight as FanTableIconLightDuotone, FanTableIconRegular as FanTableIconRegularDuotone, FanTableIconThin as FanTableIconThinDuotone } from "../static/duotone/f.js";
import { FanTableIconLight as FanTableIconLightSharp, FanTableIconRegular as FanTableIconRegularSharp, FanTableIconSolid as FanTableIconSolidSharp, FanTableIconThin as FanTableIconThinSharp } from "../static/sharp/f.js";
import { FanTableIconLight as FanTableIconLightSharpDuotone, FanTableIconRegular as FanTableIconRegularSharpDuotone, FanTableIconSolid as FanTableIconSolidSharpDuotone, FanTableIconThin as FanTableIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FanTableIconLightClassic,
    "regular": FanTableIconRegularClassic,
    "solid": FanTableIconSolidClassic,
    "thin": FanTableIconThinClassic,
  },
  "duotone": {
    "default": FanTableIconDefaultDuotone,
    "light": FanTableIconLightDuotone,
    "regular": FanTableIconRegularDuotone,
    "thin": FanTableIconThinDuotone,
  },
  "sharp": {
    "light": FanTableIconLightSharp,
    "regular": FanTableIconRegularSharp,
    "solid": FanTableIconSolidSharp,
    "thin": FanTableIconThinSharp,
  },
  "sharp-duotone": {
    "light": FanTableIconLightSharpDuotone,
    "regular": FanTableIconRegularSharpDuotone,
    "solid": FanTableIconSolidSharpDuotone,
    "thin": FanTableIconThinSharpDuotone,
  },
};

export const FanTableIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
