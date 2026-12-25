import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToiletIconLight as ToiletIconLightClassic, ToiletIconRegular as ToiletIconRegularClassic, ToiletIconSolid as ToiletIconSolidClassic, ToiletIconThin as ToiletIconThinClassic } from "../static/classic/t.js";
import { ToiletIconDefault as ToiletIconDefaultDuotone, ToiletIconLight as ToiletIconLightDuotone, ToiletIconRegular as ToiletIconRegularDuotone, ToiletIconThin as ToiletIconThinDuotone } from "../static/duotone/t.js";
import { ToiletIconLight as ToiletIconLightSharp, ToiletIconRegular as ToiletIconRegularSharp, ToiletIconSolid as ToiletIconSolidSharp, ToiletIconThin as ToiletIconThinSharp } from "../static/sharp/t.js";
import { ToiletIconLight as ToiletIconLightSharpDuotone, ToiletIconRegular as ToiletIconRegularSharpDuotone, ToiletIconSolid as ToiletIconSolidSharpDuotone, ToiletIconThin as ToiletIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToiletIconLightClassic,
    "regular": ToiletIconRegularClassic,
    "solid": ToiletIconSolidClassic,
    "thin": ToiletIconThinClassic,
  },
  "duotone": {
    "default": ToiletIconDefaultDuotone,
    "light": ToiletIconLightDuotone,
    "regular": ToiletIconRegularDuotone,
    "thin": ToiletIconThinDuotone,
  },
  "sharp": {
    "light": ToiletIconLightSharp,
    "regular": ToiletIconRegularSharp,
    "solid": ToiletIconSolidSharp,
    "thin": ToiletIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToiletIconLightSharpDuotone,
    "regular": ToiletIconRegularSharpDuotone,
    "solid": ToiletIconSolidSharpDuotone,
    "thin": ToiletIconThinSharpDuotone,
  },
};

export const ToiletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
