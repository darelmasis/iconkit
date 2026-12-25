import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowAltDownIconLight as ArrowAltDownIconLightClassic, ArrowAltDownIconRegular as ArrowAltDownIconRegularClassic, ArrowAltDownIconSolid as ArrowAltDownIconSolidClassic, ArrowAltDownIconThin as ArrowAltDownIconThinClassic } from "../static/classic/a.js";
import { ArrowAltDownIconDefault as ArrowAltDownIconDefaultDuotone, ArrowAltDownIconLight as ArrowAltDownIconLightDuotone, ArrowAltDownIconRegular as ArrowAltDownIconRegularDuotone, ArrowAltDownIconThin as ArrowAltDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowAltDownIconLight as ArrowAltDownIconLightSharp, ArrowAltDownIconRegular as ArrowAltDownIconRegularSharp, ArrowAltDownIconSolid as ArrowAltDownIconSolidSharp, ArrowAltDownIconThin as ArrowAltDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowAltDownIconLight as ArrowAltDownIconLightSharpDuotone, ArrowAltDownIconRegular as ArrowAltDownIconRegularSharpDuotone, ArrowAltDownIconSolid as ArrowAltDownIconSolidSharpDuotone, ArrowAltDownIconThin as ArrowAltDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowAltDownIconLightClassic,
    "regular": ArrowAltDownIconRegularClassic,
    "solid": ArrowAltDownIconSolidClassic,
    "thin": ArrowAltDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowAltDownIconDefaultDuotone,
    "light": ArrowAltDownIconLightDuotone,
    "regular": ArrowAltDownIconRegularDuotone,
    "thin": ArrowAltDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowAltDownIconLightSharp,
    "regular": ArrowAltDownIconRegularSharp,
    "solid": ArrowAltDownIconSolidSharp,
    "thin": ArrowAltDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowAltDownIconLightSharpDuotone,
    "regular": ArrowAltDownIconRegularSharpDuotone,
    "solid": ArrowAltDownIconSolidSharpDuotone,
    "thin": ArrowAltDownIconThinSharpDuotone,
  },
};

export const ArrowAltDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
