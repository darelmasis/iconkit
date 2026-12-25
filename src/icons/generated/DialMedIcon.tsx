import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialMedIconLight as DialMedIconLightClassic, DialMedIconRegular as DialMedIconRegularClassic, DialMedIconSolid as DialMedIconSolidClassic, DialMedIconThin as DialMedIconThinClassic } from "../static/classic/d.js";
import { DialMedIconDefault as DialMedIconDefaultDuotone, DialMedIconLight as DialMedIconLightDuotone, DialMedIconRegular as DialMedIconRegularDuotone, DialMedIconThin as DialMedIconThinDuotone } from "../static/duotone/d.js";
import { DialMedIconLight as DialMedIconLightSharp, DialMedIconRegular as DialMedIconRegularSharp, DialMedIconSolid as DialMedIconSolidSharp, DialMedIconThin as DialMedIconThinSharp } from "../static/sharp/d.js";
import { DialMedIconLight as DialMedIconLightSharpDuotone, DialMedIconRegular as DialMedIconRegularSharpDuotone, DialMedIconSolid as DialMedIconSolidSharpDuotone, DialMedIconThin as DialMedIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialMedIconLightClassic,
    "regular": DialMedIconRegularClassic,
    "solid": DialMedIconSolidClassic,
    "thin": DialMedIconThinClassic,
  },
  "duotone": {
    "default": DialMedIconDefaultDuotone,
    "light": DialMedIconLightDuotone,
    "regular": DialMedIconRegularDuotone,
    "thin": DialMedIconThinDuotone,
  },
  "sharp": {
    "light": DialMedIconLightSharp,
    "regular": DialMedIconRegularSharp,
    "solid": DialMedIconSolidSharp,
    "thin": DialMedIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialMedIconLightSharpDuotone,
    "regular": DialMedIconRegularSharpDuotone,
    "solid": DialMedIconSolidSharpDuotone,
    "thin": DialMedIconThinSharpDuotone,
  },
};

export const DialMedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
