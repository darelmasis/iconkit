import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDIconLight as SquareDIconLightClassic, SquareDIconRegular as SquareDIconRegularClassic, SquareDIconSolid as SquareDIconSolidClassic, SquareDIconThin as SquareDIconThinClassic } from "../static/classic/s.js";
import { SquareDIconDefault as SquareDIconDefaultDuotone, SquareDIconLight as SquareDIconLightDuotone, SquareDIconRegular as SquareDIconRegularDuotone, SquareDIconThin as SquareDIconThinDuotone } from "../static/duotone/s.js";
import { SquareDIconLight as SquareDIconLightSharp, SquareDIconRegular as SquareDIconRegularSharp, SquareDIconSolid as SquareDIconSolidSharp, SquareDIconThin as SquareDIconThinSharp } from "../static/sharp/s.js";
import { SquareDIconLight as SquareDIconLightSharpDuotone, SquareDIconRegular as SquareDIconRegularSharpDuotone, SquareDIconSolid as SquareDIconSolidSharpDuotone, SquareDIconThin as SquareDIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDIconLightClassic,
    "regular": SquareDIconRegularClassic,
    "solid": SquareDIconSolidClassic,
    "thin": SquareDIconThinClassic,
  },
  "duotone": {
    "default": SquareDIconDefaultDuotone,
    "light": SquareDIconLightDuotone,
    "regular": SquareDIconRegularDuotone,
    "thin": SquareDIconThinDuotone,
  },
  "sharp": {
    "light": SquareDIconLightSharp,
    "regular": SquareDIconRegularSharp,
    "solid": SquareDIconSolidSharp,
    "thin": SquareDIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDIconLightSharpDuotone,
    "regular": SquareDIconRegularSharpDuotone,
    "solid": SquareDIconSolidSharpDuotone,
    "thin": SquareDIconThinSharpDuotone,
  },
};

export const SquareDIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
