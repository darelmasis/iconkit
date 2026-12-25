import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoreHoleIconLight as BoreHoleIconLightClassic, BoreHoleIconRegular as BoreHoleIconRegularClassic, BoreHoleIconSolid as BoreHoleIconSolidClassic, BoreHoleIconThin as BoreHoleIconThinClassic } from "../static/classic/b.js";
import { BoreHoleIconDefault as BoreHoleIconDefaultDuotone, BoreHoleIconLight as BoreHoleIconLightDuotone, BoreHoleIconRegular as BoreHoleIconRegularDuotone, BoreHoleIconThin as BoreHoleIconThinDuotone } from "../static/duotone/b.js";
import { BoreHoleIconLight as BoreHoleIconLightSharp, BoreHoleIconRegular as BoreHoleIconRegularSharp, BoreHoleIconSolid as BoreHoleIconSolidSharp, BoreHoleIconThin as BoreHoleIconThinSharp } from "../static/sharp/b.js";
import { BoreHoleIconLight as BoreHoleIconLightSharpDuotone, BoreHoleIconRegular as BoreHoleIconRegularSharpDuotone, BoreHoleIconSolid as BoreHoleIconSolidSharpDuotone, BoreHoleIconThin as BoreHoleIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoreHoleIconLightClassic,
    "regular": BoreHoleIconRegularClassic,
    "solid": BoreHoleIconSolidClassic,
    "thin": BoreHoleIconThinClassic,
  },
  "duotone": {
    "default": BoreHoleIconDefaultDuotone,
    "light": BoreHoleIconLightDuotone,
    "regular": BoreHoleIconRegularDuotone,
    "thin": BoreHoleIconThinDuotone,
  },
  "sharp": {
    "light": BoreHoleIconLightSharp,
    "regular": BoreHoleIconRegularSharp,
    "solid": BoreHoleIconSolidSharp,
    "thin": BoreHoleIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoreHoleIconLightSharpDuotone,
    "regular": BoreHoleIconRegularSharpDuotone,
    "solid": BoreHoleIconSolidSharpDuotone,
    "thin": BoreHoleIconThinSharpDuotone,
  },
};

export const BoreHoleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
