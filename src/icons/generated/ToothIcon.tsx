import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToothIconLight as ToothIconLightClassic, ToothIconRegular as ToothIconRegularClassic, ToothIconSolid as ToothIconSolidClassic, ToothIconThin as ToothIconThinClassic } from "../static/classic/t.js";
import { ToothIconLight as ToothIconLightDuotone, ToothIconRegular as ToothIconRegularDuotone, ToothIconThin as ToothIconThinDuotone } from "../static/duotone/t.js";
import { ToothIconLight as ToothIconLightSharp, ToothIconRegular as ToothIconRegularSharp, ToothIconSolid as ToothIconSolidSharp, ToothIconThin as ToothIconThinSharp } from "../static/sharp/t.js";
import { ToothIconLight as ToothIconLightSharpDuotone, ToothIconRegular as ToothIconRegularSharpDuotone, ToothIconThin as ToothIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToothIconLightClassic,
    "regular": ToothIconRegularClassic,
    "solid": ToothIconSolidClassic,
    "thin": ToothIconThinClassic,
  },
  "duotone": {
    "light": ToothIconLightDuotone,
    "regular": ToothIconRegularDuotone,
    "thin": ToothIconThinDuotone,
  },
  "sharp": {
    "light": ToothIconLightSharp,
    "regular": ToothIconRegularSharp,
    "solid": ToothIconSolidSharp,
    "thin": ToothIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToothIconLightSharpDuotone,
    "regular": ToothIconRegularSharpDuotone,
    "thin": ToothIconThinSharpDuotone,
  },
};

export const ToothIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
