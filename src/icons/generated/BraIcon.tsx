import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BraIconLight as BraIconLightClassic, BraIconRegular as BraIconRegularClassic, BraIconSolid as BraIconSolidClassic, BraIconThin as BraIconThinClassic } from "../static/classic/b.js";
import { BraIconDefault as BraIconDefaultDuotone, BraIconLight as BraIconLightDuotone, BraIconRegular as BraIconRegularDuotone, BraIconThin as BraIconThinDuotone } from "../static/duotone/b.js";
import { BraIconLight as BraIconLightSharp, BraIconRegular as BraIconRegularSharp, BraIconSolid as BraIconSolidSharp, BraIconThin as BraIconThinSharp } from "../static/sharp/b.js";
import { BraIconLight as BraIconLightSharpDuotone, BraIconRegular as BraIconRegularSharpDuotone, BraIconSolid as BraIconSolidSharpDuotone, BraIconThin as BraIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BraIconLightClassic,
    "regular": BraIconRegularClassic,
    "solid": BraIconSolidClassic,
    "thin": BraIconThinClassic,
  },
  "duotone": {
    "default": BraIconDefaultDuotone,
    "light": BraIconLightDuotone,
    "regular": BraIconRegularDuotone,
    "thin": BraIconThinDuotone,
  },
  "sharp": {
    "light": BraIconLightSharp,
    "regular": BraIconRegularSharp,
    "solid": BraIconSolidSharp,
    "thin": BraIconThinSharp,
  },
  "sharp-duotone": {
    "light": BraIconLightSharpDuotone,
    "regular": BraIconRegularSharpDuotone,
    "solid": BraIconSolidSharpDuotone,
    "thin": BraIconThinSharpDuotone,
  },
};

export const BraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
