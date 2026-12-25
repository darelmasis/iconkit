import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBinaryIconLight as SquareBinaryIconLightClassic, SquareBinaryIconRegular as SquareBinaryIconRegularClassic, SquareBinaryIconSolid as SquareBinaryIconSolidClassic, SquareBinaryIconThin as SquareBinaryIconThinClassic } from "../static/classic/s.js";
import { SquareBinaryIconDefault as SquareBinaryIconDefaultDuotone, SquareBinaryIconLight as SquareBinaryIconLightDuotone, SquareBinaryIconRegular as SquareBinaryIconRegularDuotone, SquareBinaryIconThin as SquareBinaryIconThinDuotone } from "../static/duotone/s.js";
import { SquareBinaryIconLight as SquareBinaryIconLightSharp, SquareBinaryIconRegular as SquareBinaryIconRegularSharp, SquareBinaryIconSolid as SquareBinaryIconSolidSharp, SquareBinaryIconThin as SquareBinaryIconThinSharp } from "../static/sharp/s.js";
import { SquareBinaryIconLight as SquareBinaryIconLightSharpDuotone, SquareBinaryIconRegular as SquareBinaryIconRegularSharpDuotone, SquareBinaryIconSolid as SquareBinaryIconSolidSharpDuotone, SquareBinaryIconThin as SquareBinaryIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBinaryIconLightClassic,
    "regular": SquareBinaryIconRegularClassic,
    "solid": SquareBinaryIconSolidClassic,
    "thin": SquareBinaryIconThinClassic,
  },
  "duotone": {
    "default": SquareBinaryIconDefaultDuotone,
    "light": SquareBinaryIconLightDuotone,
    "regular": SquareBinaryIconRegularDuotone,
    "thin": SquareBinaryIconThinDuotone,
  },
  "sharp": {
    "light": SquareBinaryIconLightSharp,
    "regular": SquareBinaryIconRegularSharp,
    "solid": SquareBinaryIconSolidSharp,
    "thin": SquareBinaryIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBinaryIconLightSharpDuotone,
    "regular": SquareBinaryIconRegularSharpDuotone,
    "solid": SquareBinaryIconSolidSharpDuotone,
    "thin": SquareBinaryIconThinSharpDuotone,
  },
};

export const SquareBinaryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
