import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RIconLight as RIconLightClassic, RIconRegular as RIconRegularClassic, RIconSolid as RIconSolidClassic, RIconThin as RIconThinClassic } from "../static/classic/r.js";
import { RIconLight as RIconLightDuotone, RIconRegular as RIconRegularDuotone, RIconThin as RIconThinDuotone } from "../static/duotone/r.js";
import { RIconLight as RIconLightSharp, RIconRegular as RIconRegularSharp, RIconSolid as RIconSolidSharp, RIconThin as RIconThinSharp } from "../static/sharp/r.js";
import { RIconLight as RIconLightSharpDuotone, RIconRegular as RIconRegularSharpDuotone, RIconThin as RIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RIconLightClassic,
    "regular": RIconRegularClassic,
    "solid": RIconSolidClassic,
    "thin": RIconThinClassic,
  },
  "duotone": {
    "light": RIconLightDuotone,
    "regular": RIconRegularDuotone,
    "thin": RIconThinDuotone,
  },
  "sharp": {
    "light": RIconLightSharp,
    "regular": RIconRegularSharp,
    "solid": RIconSolidSharp,
    "thin": RIconThinSharp,
  },
  "sharp-duotone": {
    "light": RIconLightSharpDuotone,
    "regular": RIconRegularSharpDuotone,
    "thin": RIconThinSharpDuotone,
  },
};

export const RIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
