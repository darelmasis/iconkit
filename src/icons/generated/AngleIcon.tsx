import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleIconLight as AngleIconLightClassic, AngleIconRegular as AngleIconRegularClassic, AngleIconSolid as AngleIconSolidClassic, AngleIconThin as AngleIconThinClassic } from "../static/classic/a.js";
import { AngleIconDefault as AngleIconDefaultDuotone, AngleIconLight as AngleIconLightDuotone, AngleIconRegular as AngleIconRegularDuotone, AngleIconThin as AngleIconThinDuotone } from "../static/duotone/a.js";
import { AngleIconLight as AngleIconLightSharp, AngleIconRegular as AngleIconRegularSharp, AngleIconSolid as AngleIconSolidSharp, AngleIconThin as AngleIconThinSharp } from "../static/sharp/a.js";
import { AngleIconLight as AngleIconLightSharpDuotone, AngleIconRegular as AngleIconRegularSharpDuotone, AngleIconSolid as AngleIconSolidSharpDuotone, AngleIconThin as AngleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngleIconLightClassic,
    "regular": AngleIconRegularClassic,
    "solid": AngleIconSolidClassic,
    "thin": AngleIconThinClassic,
  },
  "duotone": {
    "default": AngleIconDefaultDuotone,
    "light": AngleIconLightDuotone,
    "regular": AngleIconRegularDuotone,
    "thin": AngleIconThinDuotone,
  },
  "sharp": {
    "light": AngleIconLightSharp,
    "regular": AngleIconRegularSharp,
    "solid": AngleIconSolidSharp,
    "thin": AngleIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleIconLightSharpDuotone,
    "regular": AngleIconRegularSharpDuotone,
    "solid": AngleIconSolidSharpDuotone,
    "thin": AngleIconThinSharpDuotone,
  },
};

export const AngleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
