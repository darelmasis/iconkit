import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AltIconLight as AltIconLightClassic, AltIconRegular as AltIconRegularClassic, AltIconSolid as AltIconSolidClassic, AltIconThin as AltIconThinClassic } from "../static/classic/a.js";
import { AltIconDefault as AltIconDefaultDuotone, AltIconLight as AltIconLightDuotone, AltIconRegular as AltIconRegularDuotone, AltIconThin as AltIconThinDuotone } from "../static/duotone/a.js";
import { AltIconLight as AltIconLightSharp, AltIconRegular as AltIconRegularSharp, AltIconSolid as AltIconSolidSharp, AltIconThin as AltIconThinSharp } from "../static/sharp/a.js";
import { AltIconLight as AltIconLightSharpDuotone, AltIconRegular as AltIconRegularSharpDuotone, AltIconSolid as AltIconSolidSharpDuotone, AltIconThin as AltIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AltIconLightClassic,
    "regular": AltIconRegularClassic,
    "solid": AltIconSolidClassic,
    "thin": AltIconThinClassic,
  },
  "duotone": {
    "default": AltIconDefaultDuotone,
    "light": AltIconLightDuotone,
    "regular": AltIconRegularDuotone,
    "thin": AltIconThinDuotone,
  },
  "sharp": {
    "light": AltIconLightSharp,
    "regular": AltIconRegularSharp,
    "solid": AltIconSolidSharp,
    "thin": AltIconThinSharp,
  },
  "sharp-duotone": {
    "light": AltIconLightSharpDuotone,
    "regular": AltIconRegularSharpDuotone,
    "solid": AltIconSolidSharpDuotone,
    "thin": AltIconThinSharpDuotone,
  },
};

export const AltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
