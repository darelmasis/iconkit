import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DialMaxIconLight as DialMaxIconLightClassic, DialMaxIconRegular as DialMaxIconRegularClassic, DialMaxIconSolid as DialMaxIconSolidClassic, DialMaxIconThin as DialMaxIconThinClassic } from "../static/classic/d.js";
import { DialMaxIconDefault as DialMaxIconDefaultDuotone, DialMaxIconLight as DialMaxIconLightDuotone, DialMaxIconRegular as DialMaxIconRegularDuotone, DialMaxIconThin as DialMaxIconThinDuotone } from "../static/duotone/d.js";
import { DialMaxIconLight as DialMaxIconLightSharp, DialMaxIconRegular as DialMaxIconRegularSharp, DialMaxIconSolid as DialMaxIconSolidSharp, DialMaxIconThin as DialMaxIconThinSharp } from "../static/sharp/d.js";
import { DialMaxIconLight as DialMaxIconLightSharpDuotone, DialMaxIconRegular as DialMaxIconRegularSharpDuotone, DialMaxIconSolid as DialMaxIconSolidSharpDuotone, DialMaxIconThin as DialMaxIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DialMaxIconLightClassic,
    "regular": DialMaxIconRegularClassic,
    "solid": DialMaxIconSolidClassic,
    "thin": DialMaxIconThinClassic,
  },
  "duotone": {
    "default": DialMaxIconDefaultDuotone,
    "light": DialMaxIconLightDuotone,
    "regular": DialMaxIconRegularDuotone,
    "thin": DialMaxIconThinDuotone,
  },
  "sharp": {
    "light": DialMaxIconLightSharp,
    "regular": DialMaxIconRegularSharp,
    "solid": DialMaxIconSolidSharp,
    "thin": DialMaxIconThinSharp,
  },
  "sharp-duotone": {
    "light": DialMaxIconLightSharpDuotone,
    "regular": DialMaxIconRegularSharpDuotone,
    "solid": DialMaxIconSolidSharpDuotone,
    "thin": DialMaxIconThinSharpDuotone,
  },
};

export const DialMaxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
