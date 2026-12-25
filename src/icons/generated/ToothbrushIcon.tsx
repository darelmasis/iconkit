import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ToothbrushIconLight as ToothbrushIconLightClassic, ToothbrushIconRegular as ToothbrushIconRegularClassic, ToothbrushIconSolid as ToothbrushIconSolidClassic, ToothbrushIconThin as ToothbrushIconThinClassic } from "../static/classic/t.js";
import { ToothbrushIconDefault as ToothbrushIconDefaultDuotone, ToothbrushIconLight as ToothbrushIconLightDuotone, ToothbrushIconRegular as ToothbrushIconRegularDuotone, ToothbrushIconThin as ToothbrushIconThinDuotone } from "../static/duotone/t.js";
import { ToothbrushIconLight as ToothbrushIconLightSharp, ToothbrushIconRegular as ToothbrushIconRegularSharp, ToothbrushIconSolid as ToothbrushIconSolidSharp, ToothbrushIconThin as ToothbrushIconThinSharp } from "../static/sharp/t.js";
import { ToothbrushIconLight as ToothbrushIconLightSharpDuotone, ToothbrushIconRegular as ToothbrushIconRegularSharpDuotone, ToothbrushIconSolid as ToothbrushIconSolidSharpDuotone, ToothbrushIconThin as ToothbrushIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ToothbrushIconLightClassic,
    "regular": ToothbrushIconRegularClassic,
    "solid": ToothbrushIconSolidClassic,
    "thin": ToothbrushIconThinClassic,
  },
  "duotone": {
    "default": ToothbrushIconDefaultDuotone,
    "light": ToothbrushIconLightDuotone,
    "regular": ToothbrushIconRegularDuotone,
    "thin": ToothbrushIconThinDuotone,
  },
  "sharp": {
    "light": ToothbrushIconLightSharp,
    "regular": ToothbrushIconRegularSharp,
    "solid": ToothbrushIconSolidSharp,
    "thin": ToothbrushIconThinSharp,
  },
  "sharp-duotone": {
    "light": ToothbrushIconLightSharpDuotone,
    "regular": ToothbrushIconRegularSharpDuotone,
    "solid": ToothbrushIconSolidSharpDuotone,
    "thin": ToothbrushIconThinSharpDuotone,
  },
};

export const ToothbrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
