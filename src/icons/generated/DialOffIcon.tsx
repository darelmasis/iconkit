import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialOffIconLight as DialOffIconLightClassic, DialOffIconRegular as DialOffIconRegularClassic, DialOffIconSolid as DialOffIconSolidClassic, DialOffIconThin as DialOffIconThinClassic } from "../static/classic/d.js";
import { DialOffIconDefault as DialOffIconDefaultDuotone, DialOffIconLight as DialOffIconLightDuotone, DialOffIconRegular as DialOffIconRegularDuotone, DialOffIconThin as DialOffIconThinDuotone } from "../static/duotone/d.js";
import { DialOffIconLight as DialOffIconLightSharp, DialOffIconRegular as DialOffIconRegularSharp, DialOffIconSolid as DialOffIconSolidSharp, DialOffIconThin as DialOffIconThinSharp } from "../static/sharp/d.js";
import { DialOffIconLight as DialOffIconLightSharpDuotone, DialOffIconRegular as DialOffIconRegularSharpDuotone, DialOffIconSolid as DialOffIconSolidSharpDuotone, DialOffIconThin as DialOffIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialOffIconLightClassic,
    "regular": DialOffIconRegularClassic,
    "solid": DialOffIconSolidClassic,
    "thin": DialOffIconThinClassic,
  },
  "duotone": {
    "default": DialOffIconDefaultDuotone,
    "light": DialOffIconLightDuotone,
    "regular": DialOffIconRegularDuotone,
    "thin": DialOffIconThinDuotone,
  },
  "sharp": {
    "light": DialOffIconLightSharp,
    "regular": DialOffIconRegularSharp,
    "solid": DialOffIconSolidSharp,
    "thin": DialOffIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialOffIconLightSharpDuotone,
    "regular": DialOffIconRegularSharpDuotone,
    "solid": DialOffIconSolidSharpDuotone,
    "thin": DialOffIconThinSharpDuotone,
  },
};

export const DialOffIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
