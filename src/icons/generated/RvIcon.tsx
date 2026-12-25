import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RvIconLight as RvIconLightClassic, RvIconRegular as RvIconRegularClassic, RvIconSolid as RvIconSolidClassic, RvIconThin as RvIconThinClassic } from "../static/classic/r.js";
import { RvIconDefault as RvIconDefaultDuotone, RvIconLight as RvIconLightDuotone, RvIconRegular as RvIconRegularDuotone, RvIconThin as RvIconThinDuotone } from "../static/duotone/r.js";
import { RvIconLight as RvIconLightSharp, RvIconRegular as RvIconRegularSharp, RvIconSolid as RvIconSolidSharp, RvIconThin as RvIconThinSharp } from "../static/sharp/r.js";
import { RvIconLight as RvIconLightSharpDuotone, RvIconRegular as RvIconRegularSharpDuotone, RvIconSolid as RvIconSolidSharpDuotone, RvIconThin as RvIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RvIconLightClassic,
    "regular": RvIconRegularClassic,
    "solid": RvIconSolidClassic,
    "thin": RvIconThinClassic,
  },
  "duotone": {
    "default": RvIconDefaultDuotone,
    "light": RvIconLightDuotone,
    "regular": RvIconRegularDuotone,
    "thin": RvIconThinDuotone,
  },
  "sharp": {
    "light": RvIconLightSharp,
    "regular": RvIconRegularSharp,
    "solid": RvIconSolidSharp,
    "thin": RvIconThinSharp,
  },
  "sharp-duotone": {
    "light": RvIconLightSharpDuotone,
    "regular": RvIconRegularSharpDuotone,
    "solid": RvIconSolidSharpDuotone,
    "thin": RvIconThinSharpDuotone,
  },
};

export const RvIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
