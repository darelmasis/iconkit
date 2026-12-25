import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CaduceusIconLight as CaduceusIconLightClassic, CaduceusIconRegular as CaduceusIconRegularClassic, CaduceusIconSolid as CaduceusIconSolidClassic, CaduceusIconThin as CaduceusIconThinClassic } from "../static/classic/c.js";
import { CaduceusIconDefault as CaduceusIconDefaultDuotone, CaduceusIconLight as CaduceusIconLightDuotone, CaduceusIconRegular as CaduceusIconRegularDuotone, CaduceusIconThin as CaduceusIconThinDuotone } from "../static/duotone/c.js";
import { CaduceusIconLight as CaduceusIconLightSharp, CaduceusIconRegular as CaduceusIconRegularSharp, CaduceusIconSolid as CaduceusIconSolidSharp, CaduceusIconThin as CaduceusIconThinSharp } from "../static/sharp/c.js";
import { CaduceusIconLight as CaduceusIconLightSharpDuotone, CaduceusIconRegular as CaduceusIconRegularSharpDuotone, CaduceusIconSolid as CaduceusIconSolidSharpDuotone, CaduceusIconThin as CaduceusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CaduceusIconLightClassic,
    "regular": CaduceusIconRegularClassic,
    "solid": CaduceusIconSolidClassic,
    "thin": CaduceusIconThinClassic,
  },
  "duotone": {
    "default": CaduceusIconDefaultDuotone,
    "light": CaduceusIconLightDuotone,
    "regular": CaduceusIconRegularDuotone,
    "thin": CaduceusIconThinDuotone,
  },
  "sharp": {
    "light": CaduceusIconLightSharp,
    "regular": CaduceusIconRegularSharp,
    "solid": CaduceusIconSolidSharp,
    "thin": CaduceusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CaduceusIconLightSharpDuotone,
    "regular": CaduceusIconRegularSharpDuotone,
    "solid": CaduceusIconSolidSharpDuotone,
    "thin": CaduceusIconThinSharpDuotone,
  },
};

export const CaduceusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
