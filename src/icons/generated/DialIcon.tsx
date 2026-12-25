import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialIconLight as DialIconLightClassic, DialIconRegular as DialIconRegularClassic, DialIconSolid as DialIconSolidClassic, DialIconThin as DialIconThinClassic } from "../static/classic/d.js";
import { DialIconDefault as DialIconDefaultDuotone, DialIconLight as DialIconLightDuotone, DialIconRegular as DialIconRegularDuotone, DialIconThin as DialIconThinDuotone } from "../static/duotone/d.js";
import { DialIconLight as DialIconLightSharp, DialIconRegular as DialIconRegularSharp, DialIconSolid as DialIconSolidSharp, DialIconThin as DialIconThinSharp } from "../static/sharp/d.js";
import { DialIconLight as DialIconLightSharpDuotone, DialIconRegular as DialIconRegularSharpDuotone, DialIconSolid as DialIconSolidSharpDuotone, DialIconThin as DialIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialIconLightClassic,
    "regular": DialIconRegularClassic,
    "solid": DialIconSolidClassic,
    "thin": DialIconThinClassic,
  },
  "duotone": {
    "default": DialIconDefaultDuotone,
    "light": DialIconLightDuotone,
    "regular": DialIconRegularDuotone,
    "thin": DialIconThinDuotone,
  },
  "sharp": {
    "light": DialIconLightSharp,
    "regular": DialIconRegularSharp,
    "solid": DialIconSolidSharp,
    "thin": DialIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialIconLightSharpDuotone,
    "regular": DialIconRegularSharpDuotone,
    "solid": DialIconSolidSharpDuotone,
    "thin": DialIconThinSharpDuotone,
  },
};

export const DialIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
