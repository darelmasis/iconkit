import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleDoubleDownIconLight as AngleDoubleDownIconLightClassic, AngleDoubleDownIconRegular as AngleDoubleDownIconRegularClassic, AngleDoubleDownIconSolid as AngleDoubleDownIconSolidClassic, AngleDoubleDownIconThin as AngleDoubleDownIconThinClassic } from "../static/classic/a.js";
import { AngleDoubleDownIconDefault as AngleDoubleDownIconDefaultDuotone, AngleDoubleDownIconLight as AngleDoubleDownIconLightDuotone, AngleDoubleDownIconRegular as AngleDoubleDownIconRegularDuotone, AngleDoubleDownIconThin as AngleDoubleDownIconThinDuotone } from "../static/duotone/a.js";
import { AngleDoubleDownIconLight as AngleDoubleDownIconLightSharp, AngleDoubleDownIconRegular as AngleDoubleDownIconRegularSharp, AngleDoubleDownIconSolid as AngleDoubleDownIconSolidSharp, AngleDoubleDownIconThin as AngleDoubleDownIconThinSharp } from "../static/sharp/a.js";
import { AngleDoubleDownIconLight as AngleDoubleDownIconLightSharpDuotone, AngleDoubleDownIconRegular as AngleDoubleDownIconRegularSharpDuotone, AngleDoubleDownIconSolid as AngleDoubleDownIconSolidSharpDuotone, AngleDoubleDownIconThin as AngleDoubleDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngleDoubleDownIconLightClassic,
    "regular": AngleDoubleDownIconRegularClassic,
    "solid": AngleDoubleDownIconSolidClassic,
    "thin": AngleDoubleDownIconThinClassic,
  },
  "duotone": {
    "default": AngleDoubleDownIconDefaultDuotone,
    "light": AngleDoubleDownIconLightDuotone,
    "regular": AngleDoubleDownIconRegularDuotone,
    "thin": AngleDoubleDownIconThinDuotone,
  },
  "sharp": {
    "light": AngleDoubleDownIconLightSharp,
    "regular": AngleDoubleDownIconRegularSharp,
    "solid": AngleDoubleDownIconSolidSharp,
    "thin": AngleDoubleDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleDoubleDownIconLightSharpDuotone,
    "regular": AngleDoubleDownIconRegularSharpDuotone,
    "solid": AngleDoubleDownIconSolidSharpDuotone,
    "thin": AngleDoubleDownIconThinSharpDuotone,
  },
};

export const AngleDoubleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
