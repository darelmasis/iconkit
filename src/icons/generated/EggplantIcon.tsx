import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EggplantIconLight as EggplantIconLightClassic, EggplantIconRegular as EggplantIconRegularClassic, EggplantIconSolid as EggplantIconSolidClassic, EggplantIconThin as EggplantIconThinClassic } from "../static/classic/e.js";
import { EggplantIconDefault as EggplantIconDefaultDuotone, EggplantIconLight as EggplantIconLightDuotone, EggplantIconRegular as EggplantIconRegularDuotone, EggplantIconThin as EggplantIconThinDuotone } from "../static/duotone/e.js";
import { EggplantIconLight as EggplantIconLightSharp, EggplantIconRegular as EggplantIconRegularSharp, EggplantIconSolid as EggplantIconSolidSharp, EggplantIconThin as EggplantIconThinSharp } from "../static/sharp/e.js";
import { EggplantIconLight as EggplantIconLightSharpDuotone, EggplantIconRegular as EggplantIconRegularSharpDuotone, EggplantIconSolid as EggplantIconSolidSharpDuotone, EggplantIconThin as EggplantIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EggplantIconLightClassic,
    "regular": EggplantIconRegularClassic,
    "solid": EggplantIconSolidClassic,
    "thin": EggplantIconThinClassic,
  },
  "duotone": {
    "default": EggplantIconDefaultDuotone,
    "light": EggplantIconLightDuotone,
    "regular": EggplantIconRegularDuotone,
    "thin": EggplantIconThinDuotone,
  },
  "sharp": {
    "light": EggplantIconLightSharp,
    "regular": EggplantIconRegularSharp,
    "solid": EggplantIconSolidSharp,
    "thin": EggplantIconThinSharp,
  },
  "sharp-duotone": {
    "light": EggplantIconLightSharpDuotone,
    "regular": EggplantIconRegularSharpDuotone,
    "solid": EggplantIconSolidSharpDuotone,
    "thin": EggplantIconThinSharpDuotone,
  },
};

export const EggplantIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
