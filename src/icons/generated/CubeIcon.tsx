import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CubeIconLight as CubeIconLightClassic, CubeIconRegular as CubeIconRegularClassic, CubeIconSolid as CubeIconSolidClassic, CubeIconThin as CubeIconThinClassic } from "../static/classic/c.js";
import { CubeIconDefault as CubeIconDefaultDuotone, CubeIconLight as CubeIconLightDuotone, CubeIconRegular as CubeIconRegularDuotone, CubeIconThin as CubeIconThinDuotone } from "../static/duotone/c.js";
import { CubeIconLight as CubeIconLightSharp, CubeIconRegular as CubeIconRegularSharp, CubeIconSolid as CubeIconSolidSharp, CubeIconThin as CubeIconThinSharp } from "../static/sharp/c.js";
import { CubeIconLight as CubeIconLightSharpDuotone, CubeIconRegular as CubeIconRegularSharpDuotone, CubeIconSolid as CubeIconSolidSharpDuotone, CubeIconThin as CubeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CubeIconLightClassic,
    "regular": CubeIconRegularClassic,
    "solid": CubeIconSolidClassic,
    "thin": CubeIconThinClassic,
  },
  "duotone": {
    "default": CubeIconDefaultDuotone,
    "light": CubeIconLightDuotone,
    "regular": CubeIconRegularDuotone,
    "thin": CubeIconThinDuotone,
  },
  "sharp": {
    "light": CubeIconLightSharp,
    "regular": CubeIconRegularSharp,
    "solid": CubeIconSolidSharp,
    "thin": CubeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CubeIconLightSharpDuotone,
    "regular": CubeIconRegularSharpDuotone,
    "solid": CubeIconSolidSharpDuotone,
    "thin": CubeIconThinSharpDuotone,
  },
};

export const CubeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
