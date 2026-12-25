import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CupcakeIconLight as CupcakeIconLightClassic, CupcakeIconRegular as CupcakeIconRegularClassic, CupcakeIconSolid as CupcakeIconSolidClassic, CupcakeIconThin as CupcakeIconThinClassic } from "../static/classic/c.js";
import { CupcakeIconDefault as CupcakeIconDefaultDuotone, CupcakeIconLight as CupcakeIconLightDuotone, CupcakeIconRegular as CupcakeIconRegularDuotone, CupcakeIconThin as CupcakeIconThinDuotone } from "../static/duotone/c.js";
import { CupcakeIconLight as CupcakeIconLightSharp, CupcakeIconRegular as CupcakeIconRegularSharp, CupcakeIconSolid as CupcakeIconSolidSharp, CupcakeIconThin as CupcakeIconThinSharp } from "../static/sharp/c.js";
import { CupcakeIconLight as CupcakeIconLightSharpDuotone, CupcakeIconRegular as CupcakeIconRegularSharpDuotone, CupcakeIconSolid as CupcakeIconSolidSharpDuotone, CupcakeIconThin as CupcakeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CupcakeIconLightClassic,
    "regular": CupcakeIconRegularClassic,
    "solid": CupcakeIconSolidClassic,
    "thin": CupcakeIconThinClassic,
  },
  "duotone": {
    "default": CupcakeIconDefaultDuotone,
    "light": CupcakeIconLightDuotone,
    "regular": CupcakeIconRegularDuotone,
    "thin": CupcakeIconThinDuotone,
  },
  "sharp": {
    "light": CupcakeIconLightSharp,
    "regular": CupcakeIconRegularSharp,
    "solid": CupcakeIconSolidSharp,
    "thin": CupcakeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CupcakeIconLightSharpDuotone,
    "regular": CupcakeIconRegularSharpDuotone,
    "solid": CupcakeIconSolidSharpDuotone,
    "thin": CupcakeIconThinSharpDuotone,
  },
};

export const CupcakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
