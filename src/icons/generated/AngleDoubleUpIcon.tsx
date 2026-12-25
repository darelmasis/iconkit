import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleDoubleUpIconLight as AngleDoubleUpIconLightClassic, AngleDoubleUpIconRegular as AngleDoubleUpIconRegularClassic, AngleDoubleUpIconSolid as AngleDoubleUpIconSolidClassic, AngleDoubleUpIconThin as AngleDoubleUpIconThinClassic } from "../static/classic/a.js";
import { AngleDoubleUpIconDefault as AngleDoubleUpIconDefaultDuotone, AngleDoubleUpIconLight as AngleDoubleUpIconLightDuotone, AngleDoubleUpIconRegular as AngleDoubleUpIconRegularDuotone, AngleDoubleUpIconThin as AngleDoubleUpIconThinDuotone } from "../static/duotone/a.js";
import { AngleDoubleUpIconLight as AngleDoubleUpIconLightSharp, AngleDoubleUpIconRegular as AngleDoubleUpIconRegularSharp, AngleDoubleUpIconSolid as AngleDoubleUpIconSolidSharp, AngleDoubleUpIconThin as AngleDoubleUpIconThinSharp } from "../static/sharp/a.js";
import { AngleDoubleUpIconLight as AngleDoubleUpIconLightSharpDuotone, AngleDoubleUpIconRegular as AngleDoubleUpIconRegularSharpDuotone, AngleDoubleUpIconSolid as AngleDoubleUpIconSolidSharpDuotone, AngleDoubleUpIconThin as AngleDoubleUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngleDoubleUpIconLightClassic,
    "regular": AngleDoubleUpIconRegularClassic,
    "solid": AngleDoubleUpIconSolidClassic,
    "thin": AngleDoubleUpIconThinClassic,
  },
  "duotone": {
    "default": AngleDoubleUpIconDefaultDuotone,
    "light": AngleDoubleUpIconLightDuotone,
    "regular": AngleDoubleUpIconRegularDuotone,
    "thin": AngleDoubleUpIconThinDuotone,
  },
  "sharp": {
    "light": AngleDoubleUpIconLightSharp,
    "regular": AngleDoubleUpIconRegularSharp,
    "solid": AngleDoubleUpIconSolidSharp,
    "thin": AngleDoubleUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleDoubleUpIconLightSharpDuotone,
    "regular": AngleDoubleUpIconRegularSharpDuotone,
    "solid": AngleDoubleUpIconSolidSharpDuotone,
    "thin": AngleDoubleUpIconThinSharpDuotone,
  },
};

export const AngleDoubleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
