import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CrutchIconLight as CrutchIconLightClassic, CrutchIconRegular as CrutchIconRegularClassic, CrutchIconSolid as CrutchIconSolidClassic, CrutchIconThin as CrutchIconThinClassic } from "../static/classic/c.js";
import { CrutchIconDefault as CrutchIconDefaultDuotone, CrutchIconLight as CrutchIconLightDuotone, CrutchIconRegular as CrutchIconRegularDuotone, CrutchIconThin as CrutchIconThinDuotone } from "../static/duotone/c.js";
import { CrutchIconLight as CrutchIconLightSharp, CrutchIconRegular as CrutchIconRegularSharp, CrutchIconSolid as CrutchIconSolidSharp, CrutchIconThin as CrutchIconThinSharp } from "../static/sharp/c.js";
import { CrutchIconLight as CrutchIconLightSharpDuotone, CrutchIconRegular as CrutchIconRegularSharpDuotone, CrutchIconSolid as CrutchIconSolidSharpDuotone, CrutchIconThin as CrutchIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CrutchIconLightClassic,
    "regular": CrutchIconRegularClassic,
    "solid": CrutchIconSolidClassic,
    "thin": CrutchIconThinClassic,
  },
  "duotone": {
    "default": CrutchIconDefaultDuotone,
    "light": CrutchIconLightDuotone,
    "regular": CrutchIconRegularDuotone,
    "thin": CrutchIconThinDuotone,
  },
  "sharp": {
    "light": CrutchIconLightSharp,
    "regular": CrutchIconRegularSharp,
    "solid": CrutchIconSolidSharp,
    "thin": CrutchIconThinSharp,
  },
  "sharp-duotone": {
    "light": CrutchIconLightSharpDuotone,
    "regular": CrutchIconRegularSharpDuotone,
    "solid": CrutchIconSolidSharpDuotone,
    "thin": CrutchIconThinSharpDuotone,
  },
};

export const CrutchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
