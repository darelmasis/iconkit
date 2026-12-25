import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ShuttleSpaceIconLight as ShuttleSpaceIconLightClassic, ShuttleSpaceIconRegular as ShuttleSpaceIconRegularClassic, ShuttleSpaceIconSolid as ShuttleSpaceIconSolidClassic, ShuttleSpaceIconThin as ShuttleSpaceIconThinClassic } from "../static/classic/s.js";
import { ShuttleSpaceIconDefault as ShuttleSpaceIconDefaultDuotone, ShuttleSpaceIconLight as ShuttleSpaceIconLightDuotone, ShuttleSpaceIconRegular as ShuttleSpaceIconRegularDuotone, ShuttleSpaceIconThin as ShuttleSpaceIconThinDuotone } from "../static/duotone/s.js";
import { ShuttleSpaceIconLight as ShuttleSpaceIconLightSharp, ShuttleSpaceIconRegular as ShuttleSpaceIconRegularSharp, ShuttleSpaceIconSolid as ShuttleSpaceIconSolidSharp, ShuttleSpaceIconThin as ShuttleSpaceIconThinSharp } from "../static/sharp/s.js";
import { ShuttleSpaceIconLight as ShuttleSpaceIconLightSharpDuotone, ShuttleSpaceIconRegular as ShuttleSpaceIconRegularSharpDuotone, ShuttleSpaceIconSolid as ShuttleSpaceIconSolidSharpDuotone, ShuttleSpaceIconThin as ShuttleSpaceIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ShuttleSpaceIconLightClassic,
    "regular": ShuttleSpaceIconRegularClassic,
    "solid": ShuttleSpaceIconSolidClassic,
    "thin": ShuttleSpaceIconThinClassic,
  },
  "duotone": {
    "default": ShuttleSpaceIconDefaultDuotone,
    "light": ShuttleSpaceIconLightDuotone,
    "regular": ShuttleSpaceIconRegularDuotone,
    "thin": ShuttleSpaceIconThinDuotone,
  },
  "sharp": {
    "light": ShuttleSpaceIconLightSharp,
    "regular": ShuttleSpaceIconRegularSharp,
    "solid": ShuttleSpaceIconSolidSharp,
    "thin": ShuttleSpaceIconThinSharp,
  },
  "sharp-duotone": {
    "light": ShuttleSpaceIconLightSharpDuotone,
    "regular": ShuttleSpaceIconRegularSharpDuotone,
    "solid": ShuttleSpaceIconSolidSharpDuotone,
    "thin": ShuttleSpaceIconThinSharpDuotone,
  },
};

export const ShuttleSpaceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
