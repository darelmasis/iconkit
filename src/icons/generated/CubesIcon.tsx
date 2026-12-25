import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CubesIconLight as CubesIconLightClassic, CubesIconRegular as CubesIconRegularClassic, CubesIconSolid as CubesIconSolidClassic, CubesIconThin as CubesIconThinClassic } from "../static/classic/c.js";
import { CubesIconDefault as CubesIconDefaultDuotone, CubesIconLight as CubesIconLightDuotone, CubesIconRegular as CubesIconRegularDuotone, CubesIconThin as CubesIconThinDuotone } from "../static/duotone/c.js";
import { CubesIconLight as CubesIconLightSharp, CubesIconRegular as CubesIconRegularSharp, CubesIconSolid as CubesIconSolidSharp, CubesIconThin as CubesIconThinSharp } from "../static/sharp/c.js";
import { CubesIconLight as CubesIconLightSharpDuotone, CubesIconRegular as CubesIconRegularSharpDuotone, CubesIconSolid as CubesIconSolidSharpDuotone, CubesIconThin as CubesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CubesIconLightClassic,
    "regular": CubesIconRegularClassic,
    "solid": CubesIconSolidClassic,
    "thin": CubesIconThinClassic,
  },
  "duotone": {
    "default": CubesIconDefaultDuotone,
    "light": CubesIconLightDuotone,
    "regular": CubesIconRegularDuotone,
    "thin": CubesIconThinDuotone,
  },
  "sharp": {
    "light": CubesIconLightSharp,
    "regular": CubesIconRegularSharp,
    "solid": CubesIconSolidSharp,
    "thin": CubesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CubesIconLightSharpDuotone,
    "regular": CubesIconRegularSharpDuotone,
    "solid": CubesIconSolidSharpDuotone,
    "thin": CubesIconThinSharpDuotone,
  },
};

export const CubesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
