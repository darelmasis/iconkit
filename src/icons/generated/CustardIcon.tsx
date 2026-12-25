import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CustardIconLight as CustardIconLightClassic, CustardIconRegular as CustardIconRegularClassic, CustardIconSolid as CustardIconSolidClassic, CustardIconThin as CustardIconThinClassic } from "../static/classic/c.js";
import { CustardIconDefault as CustardIconDefaultDuotone, CustardIconLight as CustardIconLightDuotone, CustardIconRegular as CustardIconRegularDuotone, CustardIconThin as CustardIconThinDuotone } from "../static/duotone/c.js";
import { CustardIconLight as CustardIconLightSharp, CustardIconRegular as CustardIconRegularSharp, CustardIconSolid as CustardIconSolidSharp, CustardIconThin as CustardIconThinSharp } from "../static/sharp/c.js";
import { CustardIconLight as CustardIconLightSharpDuotone, CustardIconRegular as CustardIconRegularSharpDuotone, CustardIconSolid as CustardIconSolidSharpDuotone, CustardIconThin as CustardIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CustardIconLightClassic,
    "regular": CustardIconRegularClassic,
    "solid": CustardIconSolidClassic,
    "thin": CustardIconThinClassic,
  },
  "duotone": {
    "default": CustardIconDefaultDuotone,
    "light": CustardIconLightDuotone,
    "regular": CustardIconRegularDuotone,
    "thin": CustardIconThinDuotone,
  },
  "sharp": {
    "light": CustardIconLightSharp,
    "regular": CustardIconRegularSharp,
    "solid": CustardIconSolidSharp,
    "thin": CustardIconThinSharp,
  },
  "sharp-duotone": {
    "light": CustardIconLightSharpDuotone,
    "regular": CustardIconRegularSharpDuotone,
    "solid": CustardIconSolidSharpDuotone,
    "thin": CustardIconThinSharpDuotone,
  },
};

export const CustardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
