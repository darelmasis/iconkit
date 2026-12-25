import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SaxophoneIconLight as SaxophoneIconLightClassic, SaxophoneIconRegular as SaxophoneIconRegularClassic, SaxophoneIconSolid as SaxophoneIconSolidClassic, SaxophoneIconThin as SaxophoneIconThinClassic } from "../static/classic/s.js";
import { SaxophoneIconDefault as SaxophoneIconDefaultDuotone, SaxophoneIconLight as SaxophoneIconLightDuotone, SaxophoneIconRegular as SaxophoneIconRegularDuotone, SaxophoneIconThin as SaxophoneIconThinDuotone } from "../static/duotone/s.js";
import { SaxophoneIconLight as SaxophoneIconLightSharp, SaxophoneIconRegular as SaxophoneIconRegularSharp, SaxophoneIconSolid as SaxophoneIconSolidSharp, SaxophoneIconThin as SaxophoneIconThinSharp } from "../static/sharp/s.js";
import { SaxophoneIconLight as SaxophoneIconLightSharpDuotone, SaxophoneIconRegular as SaxophoneIconRegularSharpDuotone, SaxophoneIconSolid as SaxophoneIconSolidSharpDuotone, SaxophoneIconThin as SaxophoneIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SaxophoneIconLightClassic,
    "regular": SaxophoneIconRegularClassic,
    "solid": SaxophoneIconSolidClassic,
    "thin": SaxophoneIconThinClassic,
  },
  "duotone": {
    "default": SaxophoneIconDefaultDuotone,
    "light": SaxophoneIconLightDuotone,
    "regular": SaxophoneIconRegularDuotone,
    "thin": SaxophoneIconThinDuotone,
  },
  "sharp": {
    "light": SaxophoneIconLightSharp,
    "regular": SaxophoneIconRegularSharp,
    "solid": SaxophoneIconSolidSharp,
    "thin": SaxophoneIconThinSharp,
  },
  "sharp-duotone": {
    "light": SaxophoneIconLightSharpDuotone,
    "regular": SaxophoneIconRegularSharpDuotone,
    "solid": SaxophoneIconSolidSharpDuotone,
    "thin": SaxophoneIconThinSharpDuotone,
  },
};

export const SaxophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
