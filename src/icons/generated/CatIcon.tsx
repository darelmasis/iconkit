import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CatIconLight as CatIconLightClassic, CatIconRegular as CatIconRegularClassic, CatIconSolid as CatIconSolidClassic, CatIconThin as CatIconThinClassic } from "../static/classic/c.js";
import { CatIconDefault as CatIconDefaultDuotone, CatIconLight as CatIconLightDuotone, CatIconRegular as CatIconRegularDuotone, CatIconThin as CatIconThinDuotone } from "../static/duotone/c.js";
import { CatIconLight as CatIconLightSharp, CatIconRegular as CatIconRegularSharp, CatIconSolid as CatIconSolidSharp, CatIconThin as CatIconThinSharp } from "../static/sharp/c.js";
import { CatIconLight as CatIconLightSharpDuotone, CatIconRegular as CatIconRegularSharpDuotone, CatIconSolid as CatIconSolidSharpDuotone, CatIconThin as CatIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CatIconLightClassic,
    "regular": CatIconRegularClassic,
    "solid": CatIconSolidClassic,
    "thin": CatIconThinClassic,
  },
  "duotone": {
    "default": CatIconDefaultDuotone,
    "light": CatIconLightDuotone,
    "regular": CatIconRegularDuotone,
    "thin": CatIconThinDuotone,
  },
  "sharp": {
    "light": CatIconLightSharp,
    "regular": CatIconRegularSharp,
    "solid": CatIconSolidSharp,
    "thin": CatIconThinSharp,
  },
  "sharp-duotone": {
    "light": CatIconLightSharpDuotone,
    "regular": CatIconRegularSharpDuotone,
    "solid": CatIconSolidSharpDuotone,
    "thin": CatIconThinSharpDuotone,
  },
};

export const CatIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
