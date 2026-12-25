import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlusMinusIconLight as PlusMinusIconLightClassic, PlusMinusIconRegular as PlusMinusIconRegularClassic, PlusMinusIconSolid as PlusMinusIconSolidClassic, PlusMinusIconThin as PlusMinusIconThinClassic } from "../static/classic/p.js";
import { PlusMinusIconDefault as PlusMinusIconDefaultDuotone, PlusMinusIconLight as PlusMinusIconLightDuotone, PlusMinusIconRegular as PlusMinusIconRegularDuotone, PlusMinusIconThin as PlusMinusIconThinDuotone } from "../static/duotone/p.js";
import { PlusMinusIconLight as PlusMinusIconLightSharp, PlusMinusIconRegular as PlusMinusIconRegularSharp, PlusMinusIconSolid as PlusMinusIconSolidSharp, PlusMinusIconThin as PlusMinusIconThinSharp } from "../static/sharp/p.js";
import { PlusMinusIconLight as PlusMinusIconLightSharpDuotone, PlusMinusIconRegular as PlusMinusIconRegularSharpDuotone, PlusMinusIconSolid as PlusMinusIconSolidSharpDuotone, PlusMinusIconThin as PlusMinusIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlusMinusIconLightClassic,
    "regular": PlusMinusIconRegularClassic,
    "solid": PlusMinusIconSolidClassic,
    "thin": PlusMinusIconThinClassic,
  },
  "duotone": {
    "default": PlusMinusIconDefaultDuotone,
    "light": PlusMinusIconLightDuotone,
    "regular": PlusMinusIconRegularDuotone,
    "thin": PlusMinusIconThinDuotone,
  },
  "sharp": {
    "light": PlusMinusIconLightSharp,
    "regular": PlusMinusIconRegularSharp,
    "solid": PlusMinusIconSolidSharp,
    "thin": PlusMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlusMinusIconLightSharpDuotone,
    "regular": PlusMinusIconRegularSharpDuotone,
    "solid": PlusMinusIconSolidSharpDuotone,
    "thin": PlusMinusIconThinSharpDuotone,
  },
};

export const PlusMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
