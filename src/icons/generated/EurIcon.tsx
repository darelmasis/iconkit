import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EurIconLight as EurIconLightClassic, EurIconRegular as EurIconRegularClassic, EurIconSolid as EurIconSolidClassic, EurIconThin as EurIconThinClassic } from "../static/classic/e.js";
import { EurIconDefault as EurIconDefaultDuotone, EurIconLight as EurIconLightDuotone, EurIconRegular as EurIconRegularDuotone, EurIconThin as EurIconThinDuotone } from "../static/duotone/e.js";
import { EurIconLight as EurIconLightSharp, EurIconRegular as EurIconRegularSharp, EurIconSolid as EurIconSolidSharp, EurIconThin as EurIconThinSharp } from "../static/sharp/e.js";
import { EurIconLight as EurIconLightSharpDuotone, EurIconRegular as EurIconRegularSharpDuotone, EurIconSolid as EurIconSolidSharpDuotone, EurIconThin as EurIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EurIconLightClassic,
    "regular": EurIconRegularClassic,
    "solid": EurIconSolidClassic,
    "thin": EurIconThinClassic,
  },
  "duotone": {
    "default": EurIconDefaultDuotone,
    "light": EurIconLightDuotone,
    "regular": EurIconRegularDuotone,
    "thin": EurIconThinDuotone,
  },
  "sharp": {
    "light": EurIconLightSharp,
    "regular": EurIconRegularSharp,
    "solid": EurIconSolidSharp,
    "thin": EurIconThinSharp,
  },
  "sharp-duotone": {
    "light": EurIconLightSharpDuotone,
    "regular": EurIconRegularSharpDuotone,
    "solid": EurIconSolidSharpDuotone,
    "thin": EurIconThinSharpDuotone,
  },
};

export const EurIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
