import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareBahtIconLight as SquareBahtIconLightClassic, SquareBahtIconRegular as SquareBahtIconRegularClassic, SquareBahtIconSolid as SquareBahtIconSolidClassic, SquareBahtIconThin as SquareBahtIconThinClassic } from "../static/classic/s.js";
import { SquareBahtIconDefault as SquareBahtIconDefaultDuotone, SquareBahtIconLight as SquareBahtIconLightDuotone, SquareBahtIconRegular as SquareBahtIconRegularDuotone, SquareBahtIconThin as SquareBahtIconThinDuotone } from "../static/duotone/s.js";
import { SquareBahtIconLight as SquareBahtIconLightSharp, SquareBahtIconRegular as SquareBahtIconRegularSharp, SquareBahtIconSolid as SquareBahtIconSolidSharp, SquareBahtIconThin as SquareBahtIconThinSharp } from "../static/sharp/s.js";
import { SquareBahtIconLight as SquareBahtIconLightSharpDuotone, SquareBahtIconRegular as SquareBahtIconRegularSharpDuotone, SquareBahtIconSolid as SquareBahtIconSolidSharpDuotone, SquareBahtIconThin as SquareBahtIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareBahtIconLightClassic,
    "regular": SquareBahtIconRegularClassic,
    "solid": SquareBahtIconSolidClassic,
    "thin": SquareBahtIconThinClassic,
  },
  "duotone": {
    "default": SquareBahtIconDefaultDuotone,
    "light": SquareBahtIconLightDuotone,
    "regular": SquareBahtIconRegularDuotone,
    "thin": SquareBahtIconThinDuotone,
  },
  "sharp": {
    "light": SquareBahtIconLightSharp,
    "regular": SquareBahtIconRegularSharp,
    "solid": SquareBahtIconSolidSharp,
    "thin": SquareBahtIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareBahtIconLightSharpDuotone,
    "regular": SquareBahtIconRegularSharpDuotone,
    "solid": SquareBahtIconSolidSharpDuotone,
    "thin": SquareBahtIconThinSharpDuotone,
  },
};

export const SquareBahtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
