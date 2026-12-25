import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareCentIconLight as SquareCentIconLightClassic, SquareCentIconRegular as SquareCentIconRegularClassic, SquareCentIconSolid as SquareCentIconSolidClassic, SquareCentIconThin as SquareCentIconThinClassic } from "../static/classic/s.js";
import { SquareCentIconDefault as SquareCentIconDefaultDuotone, SquareCentIconLight as SquareCentIconLightDuotone, SquareCentIconRegular as SquareCentIconRegularDuotone, SquareCentIconThin as SquareCentIconThinDuotone } from "../static/duotone/s.js";
import { SquareCentIconLight as SquareCentIconLightSharp, SquareCentIconRegular as SquareCentIconRegularSharp, SquareCentIconSolid as SquareCentIconSolidSharp, SquareCentIconThin as SquareCentIconThinSharp } from "../static/sharp/s.js";
import { SquareCentIconLight as SquareCentIconLightSharpDuotone, SquareCentIconRegular as SquareCentIconRegularSharpDuotone, SquareCentIconSolid as SquareCentIconSolidSharpDuotone, SquareCentIconThin as SquareCentIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareCentIconLightClassic,
    "regular": SquareCentIconRegularClassic,
    "solid": SquareCentIconSolidClassic,
    "thin": SquareCentIconThinClassic,
  },
  "duotone": {
    "default": SquareCentIconDefaultDuotone,
    "light": SquareCentIconLightDuotone,
    "regular": SquareCentIconRegularDuotone,
    "thin": SquareCentIconThinDuotone,
  },
  "sharp": {
    "light": SquareCentIconLightSharp,
    "regular": SquareCentIconRegularSharp,
    "solid": SquareCentIconSolidSharp,
    "thin": SquareCentIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareCentIconLightSharpDuotone,
    "regular": SquareCentIconRegularSharpDuotone,
    "solid": SquareCentIconSolidSharpDuotone,
    "thin": SquareCentIconThinSharpDuotone,
  },
};

export const SquareCentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
