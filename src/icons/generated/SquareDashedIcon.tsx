import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDashedIconLight as SquareDashedIconLightClassic, SquareDashedIconRegular as SquareDashedIconRegularClassic, SquareDashedIconSolid as SquareDashedIconSolidClassic, SquareDashedIconThin as SquareDashedIconThinClassic } from "../static/classic/s.js";
import { SquareDashedIconDefault as SquareDashedIconDefaultDuotone, SquareDashedIconLight as SquareDashedIconLightDuotone, SquareDashedIconRegular as SquareDashedIconRegularDuotone, SquareDashedIconThin as SquareDashedIconThinDuotone } from "../static/duotone/s.js";
import { SquareDashedIconLight as SquareDashedIconLightSharp, SquareDashedIconRegular as SquareDashedIconRegularSharp, SquareDashedIconSolid as SquareDashedIconSolidSharp, SquareDashedIconThin as SquareDashedIconThinSharp } from "../static/sharp/s.js";
import { SquareDashedIconLight as SquareDashedIconLightSharpDuotone, SquareDashedIconRegular as SquareDashedIconRegularSharpDuotone, SquareDashedIconSolid as SquareDashedIconSolidSharpDuotone, SquareDashedIconThin as SquareDashedIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDashedIconLightClassic,
    "regular": SquareDashedIconRegularClassic,
    "solid": SquareDashedIconSolidClassic,
    "thin": SquareDashedIconThinClassic,
  },
  "duotone": {
    "default": SquareDashedIconDefaultDuotone,
    "light": SquareDashedIconLightDuotone,
    "regular": SquareDashedIconRegularDuotone,
    "thin": SquareDashedIconThinDuotone,
  },
  "sharp": {
    "light": SquareDashedIconLightSharp,
    "regular": SquareDashedIconRegularSharp,
    "solid": SquareDashedIconSolidSharp,
    "thin": SquareDashedIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDashedIconLightSharpDuotone,
    "regular": SquareDashedIconRegularSharpDuotone,
    "solid": SquareDashedIconSolidSharpDuotone,
    "thin": SquareDashedIconThinSharpDuotone,
  },
};

export const SquareDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
