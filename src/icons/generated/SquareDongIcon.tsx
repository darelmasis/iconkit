import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareDongIconLight as SquareDongIconLightClassic, SquareDongIconRegular as SquareDongIconRegularClassic, SquareDongIconSolid as SquareDongIconSolidClassic, SquareDongIconThin as SquareDongIconThinClassic } from "../static/classic/s.js";
import { SquareDongIconDefault as SquareDongIconDefaultDuotone, SquareDongIconLight as SquareDongIconLightDuotone, SquareDongIconRegular as SquareDongIconRegularDuotone, SquareDongIconThin as SquareDongIconThinDuotone } from "../static/duotone/s.js";
import { SquareDongIconLight as SquareDongIconLightSharp, SquareDongIconRegular as SquareDongIconRegularSharp, SquareDongIconSolid as SquareDongIconSolidSharp, SquareDongIconThin as SquareDongIconThinSharp } from "../static/sharp/s.js";
import { SquareDongIconLight as SquareDongIconLightSharpDuotone, SquareDongIconRegular as SquareDongIconRegularSharpDuotone, SquareDongIconSolid as SquareDongIconSolidSharpDuotone, SquareDongIconThin as SquareDongIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareDongIconLightClassic,
    "regular": SquareDongIconRegularClassic,
    "solid": SquareDongIconSolidClassic,
    "thin": SquareDongIconThinClassic,
  },
  "duotone": {
    "default": SquareDongIconDefaultDuotone,
    "light": SquareDongIconLightDuotone,
    "regular": SquareDongIconRegularDuotone,
    "thin": SquareDongIconThinDuotone,
  },
  "sharp": {
    "light": SquareDongIconLightSharp,
    "regular": SquareDongIconRegularSharp,
    "solid": SquareDongIconSolidSharp,
    "thin": SquareDongIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareDongIconLightSharpDuotone,
    "regular": SquareDongIconRegularSharpDuotone,
    "solid": SquareDongIconSolidSharpDuotone,
    "thin": SquareDongIconThinSharpDuotone,
  },
};

export const SquareDongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
