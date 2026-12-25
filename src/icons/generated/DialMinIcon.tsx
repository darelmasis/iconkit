import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialMinIconLight as DialMinIconLightClassic, DialMinIconRegular as DialMinIconRegularClassic, DialMinIconSolid as DialMinIconSolidClassic, DialMinIconThin as DialMinIconThinClassic } from "../static/classic/d.js";
import { DialMinIconDefault as DialMinIconDefaultDuotone, DialMinIconLight as DialMinIconLightDuotone, DialMinIconRegular as DialMinIconRegularDuotone, DialMinIconThin as DialMinIconThinDuotone } from "../static/duotone/d.js";
import { DialMinIconLight as DialMinIconLightSharp, DialMinIconRegular as DialMinIconRegularSharp, DialMinIconSolid as DialMinIconSolidSharp, DialMinIconThin as DialMinIconThinSharp } from "../static/sharp/d.js";
import { DialMinIconLight as DialMinIconLightSharpDuotone, DialMinIconRegular as DialMinIconRegularSharpDuotone, DialMinIconSolid as DialMinIconSolidSharpDuotone, DialMinIconThin as DialMinIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialMinIconLightClassic,
    "regular": DialMinIconRegularClassic,
    "solid": DialMinIconSolidClassic,
    "thin": DialMinIconThinClassic,
  },
  "duotone": {
    "default": DialMinIconDefaultDuotone,
    "light": DialMinIconLightDuotone,
    "regular": DialMinIconRegularDuotone,
    "thin": DialMinIconThinDuotone,
  },
  "sharp": {
    "light": DialMinIconLightSharp,
    "regular": DialMinIconRegularSharp,
    "solid": DialMinIconSolidSharp,
    "thin": DialMinIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialMinIconLightSharpDuotone,
    "regular": DialMinIconRegularSharpDuotone,
    "solid": DialMinIconSolidSharpDuotone,
    "thin": DialMinIconThinSharpDuotone,
  },
};

export const DialMinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
