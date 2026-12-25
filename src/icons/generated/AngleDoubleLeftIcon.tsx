import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngleDoubleLeftIconLight as AngleDoubleLeftIconLightClassic, AngleDoubleLeftIconRegular as AngleDoubleLeftIconRegularClassic, AngleDoubleLeftIconSolid as AngleDoubleLeftIconSolidClassic, AngleDoubleLeftIconThin as AngleDoubleLeftIconThinClassic } from "../static/classic/a.js";
import { AngleDoubleLeftIconDefault as AngleDoubleLeftIconDefaultDuotone, AngleDoubleLeftIconLight as AngleDoubleLeftIconLightDuotone, AngleDoubleLeftIconRegular as AngleDoubleLeftIconRegularDuotone, AngleDoubleLeftIconThin as AngleDoubleLeftIconThinDuotone } from "../static/duotone/a.js";
import { AngleDoubleLeftIconLight as AngleDoubleLeftIconLightSharp, AngleDoubleLeftIconRegular as AngleDoubleLeftIconRegularSharp, AngleDoubleLeftIconSolid as AngleDoubleLeftIconSolidSharp, AngleDoubleLeftIconThin as AngleDoubleLeftIconThinSharp } from "../static/sharp/a.js";
import { AngleDoubleLeftIconLight as AngleDoubleLeftIconLightSharpDuotone, AngleDoubleLeftIconRegular as AngleDoubleLeftIconRegularSharpDuotone, AngleDoubleLeftIconSolid as AngleDoubleLeftIconSolidSharpDuotone, AngleDoubleLeftIconThin as AngleDoubleLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngleDoubleLeftIconLightClassic,
    "regular": AngleDoubleLeftIconRegularClassic,
    "solid": AngleDoubleLeftIconSolidClassic,
    "thin": AngleDoubleLeftIconThinClassic,
  },
  "duotone": {
    "default": AngleDoubleLeftIconDefaultDuotone,
    "light": AngleDoubleLeftIconLightDuotone,
    "regular": AngleDoubleLeftIconRegularDuotone,
    "thin": AngleDoubleLeftIconThinDuotone,
  },
  "sharp": {
    "light": AngleDoubleLeftIconLightSharp,
    "regular": AngleDoubleLeftIconRegularSharp,
    "solid": AngleDoubleLeftIconSolidSharp,
    "thin": AngleDoubleLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngleDoubleLeftIconLightSharpDuotone,
    "regular": AngleDoubleLeftIconRegularSharpDuotone,
    "solid": AngleDoubleLeftIconSolidSharpDuotone,
    "thin": AngleDoubleLeftIconThinSharpDuotone,
  },
};

export const AngleDoubleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
