import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RingIconLight as RingIconLightClassic, RingIconRegular as RingIconRegularClassic, RingIconSolid as RingIconSolidClassic, RingIconThin as RingIconThinClassic } from "../static/classic/r.js";
import { RingIconDefault as RingIconDefaultDuotone, RingIconLight as RingIconLightDuotone, RingIconRegular as RingIconRegularDuotone, RingIconThin as RingIconThinDuotone } from "../static/duotone/r.js";
import { RingIconLight as RingIconLightSharp, RingIconRegular as RingIconRegularSharp, RingIconSolid as RingIconSolidSharp, RingIconThin as RingIconThinSharp } from "../static/sharp/r.js";
import { RingIconLight as RingIconLightSharpDuotone, RingIconRegular as RingIconRegularSharpDuotone, RingIconSolid as RingIconSolidSharpDuotone, RingIconThin as RingIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RingIconLightClassic,
    "regular": RingIconRegularClassic,
    "solid": RingIconSolidClassic,
    "thin": RingIconThinClassic,
  },
  "duotone": {
    "default": RingIconDefaultDuotone,
    "light": RingIconLightDuotone,
    "regular": RingIconRegularDuotone,
    "thin": RingIconThinDuotone,
  },
  "sharp": {
    "light": RingIconLightSharp,
    "regular": RingIconRegularSharp,
    "solid": RingIconSolidSharp,
    "thin": RingIconThinSharp,
  },
  "sharp-duotone": {
    "light": RingIconLightSharpDuotone,
    "regular": RingIconRegularSharpDuotone,
    "solid": RingIconSolidSharpDuotone,
    "thin": RingIconThinSharpDuotone,
  },
};

export const RingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
