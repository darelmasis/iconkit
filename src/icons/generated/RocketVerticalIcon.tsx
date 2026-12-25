import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RocketVerticalIconLight as RocketVerticalIconLightClassic, RocketVerticalIconRegular as RocketVerticalIconRegularClassic, RocketVerticalIconSolid as RocketVerticalIconSolidClassic, RocketVerticalIconThin as RocketVerticalIconThinClassic } from "../static/classic/r.js";
import { RocketVerticalIconDefault as RocketVerticalIconDefaultDuotone, RocketVerticalIconLight as RocketVerticalIconLightDuotone, RocketVerticalIconRegular as RocketVerticalIconRegularDuotone, RocketVerticalIconThin as RocketVerticalIconThinDuotone } from "../static/duotone/r.js";
import { RocketVerticalIconLight as RocketVerticalIconLightSharp, RocketVerticalIconRegular as RocketVerticalIconRegularSharp, RocketVerticalIconSolid as RocketVerticalIconSolidSharp, RocketVerticalIconThin as RocketVerticalIconThinSharp } from "../static/sharp/r.js";
import { RocketVerticalIconLight as RocketVerticalIconLightSharpDuotone, RocketVerticalIconRegular as RocketVerticalIconRegularSharpDuotone, RocketVerticalIconSolid as RocketVerticalIconSolidSharpDuotone, RocketVerticalIconThin as RocketVerticalIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RocketVerticalIconLightClassic,
    "regular": RocketVerticalIconRegularClassic,
    "solid": RocketVerticalIconSolidClassic,
    "thin": RocketVerticalIconThinClassic,
  },
  "duotone": {
    "default": RocketVerticalIconDefaultDuotone,
    "light": RocketVerticalIconLightDuotone,
    "regular": RocketVerticalIconRegularDuotone,
    "thin": RocketVerticalIconThinDuotone,
  },
  "sharp": {
    "light": RocketVerticalIconLightSharp,
    "regular": RocketVerticalIconRegularSharp,
    "solid": RocketVerticalIconSolidSharp,
    "thin": RocketVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": RocketVerticalIconLightSharpDuotone,
    "regular": RocketVerticalIconRegularSharpDuotone,
    "solid": RocketVerticalIconSolidSharpDuotone,
    "thin": RocketVerticalIconThinSharpDuotone,
  },
};

export const RocketVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
