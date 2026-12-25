import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MillSignIconLight as MillSignIconLightClassic, MillSignIconRegular as MillSignIconRegularClassic, MillSignIconSolid as MillSignIconSolidClassic, MillSignIconThin as MillSignIconThinClassic } from "../static/classic/m.js";
import { MillSignIconDefault as MillSignIconDefaultDuotone, MillSignIconLight as MillSignIconLightDuotone, MillSignIconRegular as MillSignIconRegularDuotone, MillSignIconThin as MillSignIconThinDuotone } from "../static/duotone/m.js";
import { MillSignIconLight as MillSignIconLightSharp, MillSignIconRegular as MillSignIconRegularSharp, MillSignIconSolid as MillSignIconSolidSharp, MillSignIconThin as MillSignIconThinSharp } from "../static/sharp/m.js";
import { MillSignIconLight as MillSignIconLightSharpDuotone, MillSignIconRegular as MillSignIconRegularSharpDuotone, MillSignIconSolid as MillSignIconSolidSharpDuotone, MillSignIconThin as MillSignIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MillSignIconLightClassic,
    "regular": MillSignIconRegularClassic,
    "solid": MillSignIconSolidClassic,
    "thin": MillSignIconThinClassic,
  },
  "duotone": {
    "default": MillSignIconDefaultDuotone,
    "light": MillSignIconLightDuotone,
    "regular": MillSignIconRegularDuotone,
    "thin": MillSignIconThinDuotone,
  },
  "sharp": {
    "light": MillSignIconLightSharp,
    "regular": MillSignIconRegularSharp,
    "solid": MillSignIconSolidSharp,
    "thin": MillSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": MillSignIconLightSharpDuotone,
    "regular": MillSignIconRegularSharpDuotone,
    "solid": MillSignIconSolidSharpDuotone,
    "thin": MillSignIconThinSharpDuotone,
  },
};

export const MillSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
