import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleDoubleRightIconLight as AngleDoubleRightIconLightClassic, AngleDoubleRightIconRegular as AngleDoubleRightIconRegularClassic, AngleDoubleRightIconSolid as AngleDoubleRightIconSolidClassic, AngleDoubleRightIconThin as AngleDoubleRightIconThinClassic } from "../static/classic/a.js";
import { AngleDoubleRightIconDefault as AngleDoubleRightIconDefaultDuotone, AngleDoubleRightIconLight as AngleDoubleRightIconLightDuotone, AngleDoubleRightIconRegular as AngleDoubleRightIconRegularDuotone, AngleDoubleRightIconThin as AngleDoubleRightIconThinDuotone } from "../static/duotone/a.js";
import { AngleDoubleRightIconLight as AngleDoubleRightIconLightSharp, AngleDoubleRightIconRegular as AngleDoubleRightIconRegularSharp, AngleDoubleRightIconSolid as AngleDoubleRightIconSolidSharp, AngleDoubleRightIconThin as AngleDoubleRightIconThinSharp } from "../static/sharp/a.js";
import { AngleDoubleRightIconLight as AngleDoubleRightIconLightSharpDuotone, AngleDoubleRightIconRegular as AngleDoubleRightIconRegularSharpDuotone, AngleDoubleRightIconSolid as AngleDoubleRightIconSolidSharpDuotone, AngleDoubleRightIconThin as AngleDoubleRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngleDoubleRightIconLightClassic,
    "regular": AngleDoubleRightIconRegularClassic,
    "solid": AngleDoubleRightIconSolidClassic,
    "thin": AngleDoubleRightIconThinClassic,
  },
  "duotone": {
    "default": AngleDoubleRightIconDefaultDuotone,
    "light": AngleDoubleRightIconLightDuotone,
    "regular": AngleDoubleRightIconRegularDuotone,
    "thin": AngleDoubleRightIconThinDuotone,
  },
  "sharp": {
    "light": AngleDoubleRightIconLightSharp,
    "regular": AngleDoubleRightIconRegularSharp,
    "solid": AngleDoubleRightIconSolidSharp,
    "thin": AngleDoubleRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleDoubleRightIconLightSharpDuotone,
    "regular": AngleDoubleRightIconRegularSharpDuotone,
    "solid": AngleDoubleRightIconSolidSharpDuotone,
    "thin": AngleDoubleRightIconThinSharpDuotone,
  },
};

export const AngleDoubleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
