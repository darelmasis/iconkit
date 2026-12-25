import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CoffinCrossIconLight as CoffinCrossIconLightClassic, CoffinCrossIconRegular as CoffinCrossIconRegularClassic, CoffinCrossIconSolid as CoffinCrossIconSolidClassic, CoffinCrossIconThin as CoffinCrossIconThinClassic } from "../static/classic/c.js";
import { CoffinCrossIconDefault as CoffinCrossIconDefaultDuotone, CoffinCrossIconLight as CoffinCrossIconLightDuotone, CoffinCrossIconRegular as CoffinCrossIconRegularDuotone, CoffinCrossIconThin as CoffinCrossIconThinDuotone } from "../static/duotone/c.js";
import { CoffinCrossIconLight as CoffinCrossIconLightSharp, CoffinCrossIconRegular as CoffinCrossIconRegularSharp, CoffinCrossIconSolid as CoffinCrossIconSolidSharp, CoffinCrossIconThin as CoffinCrossIconThinSharp } from "../static/sharp/c.js";
import { CoffinCrossIconLight as CoffinCrossIconLightSharpDuotone, CoffinCrossIconRegular as CoffinCrossIconRegularSharpDuotone, CoffinCrossIconSolid as CoffinCrossIconSolidSharpDuotone, CoffinCrossIconThin as CoffinCrossIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CoffinCrossIconLightClassic,
    "regular": CoffinCrossIconRegularClassic,
    "solid": CoffinCrossIconSolidClassic,
    "thin": CoffinCrossIconThinClassic,
  },
  "duotone": {
    "default": CoffinCrossIconDefaultDuotone,
    "light": CoffinCrossIconLightDuotone,
    "regular": CoffinCrossIconRegularDuotone,
    "thin": CoffinCrossIconThinDuotone,
  },
  "sharp": {
    "light": CoffinCrossIconLightSharp,
    "regular": CoffinCrossIconRegularSharp,
    "solid": CoffinCrossIconSolidSharp,
    "thin": CoffinCrossIconThinSharp,
  },
  "sharp-duotone": {
    "light": CoffinCrossIconLightSharpDuotone,
    "regular": CoffinCrossIconRegularSharpDuotone,
    "solid": CoffinCrossIconSolidSharpDuotone,
    "thin": CoffinCrossIconThinSharpDuotone,
  },
};

export const CoffinCrossIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
