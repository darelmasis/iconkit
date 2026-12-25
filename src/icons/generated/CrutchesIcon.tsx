import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrutchesIconLight as CrutchesIconLightClassic, CrutchesIconRegular as CrutchesIconRegularClassic, CrutchesIconSolid as CrutchesIconSolidClassic, CrutchesIconThin as CrutchesIconThinClassic } from "../static/classic/c.js";
import { CrutchesIconDefault as CrutchesIconDefaultDuotone, CrutchesIconLight as CrutchesIconLightDuotone, CrutchesIconRegular as CrutchesIconRegularDuotone, CrutchesIconThin as CrutchesIconThinDuotone } from "../static/duotone/c.js";
import { CrutchesIconLight as CrutchesIconLightSharp, CrutchesIconRegular as CrutchesIconRegularSharp, CrutchesIconSolid as CrutchesIconSolidSharp, CrutchesIconThin as CrutchesIconThinSharp } from "../static/sharp/c.js";
import { CrutchesIconLight as CrutchesIconLightSharpDuotone, CrutchesIconRegular as CrutchesIconRegularSharpDuotone, CrutchesIconSolid as CrutchesIconSolidSharpDuotone, CrutchesIconThin as CrutchesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrutchesIconLightClassic,
    "regular": CrutchesIconRegularClassic,
    "solid": CrutchesIconSolidClassic,
    "thin": CrutchesIconThinClassic,
  },
  "duotone": {
    "default": CrutchesIconDefaultDuotone,
    "light": CrutchesIconLightDuotone,
    "regular": CrutchesIconRegularDuotone,
    "thin": CrutchesIconThinDuotone,
  },
  "sharp": {
    "light": CrutchesIconLightSharp,
    "regular": CrutchesIconRegularSharp,
    "solid": CrutchesIconSolidSharp,
    "thin": CrutchesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrutchesIconLightSharpDuotone,
    "regular": CrutchesIconRegularSharpDuotone,
    "solid": CrutchesIconSolidSharpDuotone,
    "thin": CrutchesIconThinSharpDuotone,
  },
};

export const CrutchesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
