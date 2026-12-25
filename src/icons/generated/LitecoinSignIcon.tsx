import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LitecoinSignIconLight as LitecoinSignIconLightClassic, LitecoinSignIconRegular as LitecoinSignIconRegularClassic, LitecoinSignIconSolid as LitecoinSignIconSolidClassic, LitecoinSignIconThin as LitecoinSignIconThinClassic } from "../static/classic/l.js";
import { LitecoinSignIconDefault as LitecoinSignIconDefaultDuotone, LitecoinSignIconLight as LitecoinSignIconLightDuotone, LitecoinSignIconRegular as LitecoinSignIconRegularDuotone, LitecoinSignIconThin as LitecoinSignIconThinDuotone } from "../static/duotone/l.js";
import { LitecoinSignIconLight as LitecoinSignIconLightSharp, LitecoinSignIconRegular as LitecoinSignIconRegularSharp, LitecoinSignIconSolid as LitecoinSignIconSolidSharp, LitecoinSignIconThin as LitecoinSignIconThinSharp } from "../static/sharp/l.js";
import { LitecoinSignIconLight as LitecoinSignIconLightSharpDuotone, LitecoinSignIconRegular as LitecoinSignIconRegularSharpDuotone, LitecoinSignIconSolid as LitecoinSignIconSolidSharpDuotone, LitecoinSignIconThin as LitecoinSignIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LitecoinSignIconLightClassic,
    "regular": LitecoinSignIconRegularClassic,
    "solid": LitecoinSignIconSolidClassic,
    "thin": LitecoinSignIconThinClassic,
  },
  "duotone": {
    "default": LitecoinSignIconDefaultDuotone,
    "light": LitecoinSignIconLightDuotone,
    "regular": LitecoinSignIconRegularDuotone,
    "thin": LitecoinSignIconThinDuotone,
  },
  "sharp": {
    "light": LitecoinSignIconLightSharp,
    "regular": LitecoinSignIconRegularSharp,
    "solid": LitecoinSignIconSolidSharp,
    "thin": LitecoinSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": LitecoinSignIconLightSharpDuotone,
    "regular": LitecoinSignIconRegularSharpDuotone,
    "solid": LitecoinSignIconSolidSharpDuotone,
    "thin": LitecoinSignIconThinSharpDuotone,
  },
};

export const LitecoinSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
