import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LiraSignIconLight as LiraSignIconLightClassic, LiraSignIconRegular as LiraSignIconRegularClassic, LiraSignIconSolid as LiraSignIconSolidClassic, LiraSignIconThin as LiraSignIconThinClassic } from "../static/classic/l.js";
import { LiraSignIconDefault as LiraSignIconDefaultDuotone, LiraSignIconLight as LiraSignIconLightDuotone, LiraSignIconRegular as LiraSignIconRegularDuotone, LiraSignIconThin as LiraSignIconThinDuotone } from "../static/duotone/l.js";
import { LiraSignIconLight as LiraSignIconLightSharp, LiraSignIconRegular as LiraSignIconRegularSharp, LiraSignIconSolid as LiraSignIconSolidSharp, LiraSignIconThin as LiraSignIconThinSharp } from "../static/sharp/l.js";
import { LiraSignIconLight as LiraSignIconLightSharpDuotone, LiraSignIconRegular as LiraSignIconRegularSharpDuotone, LiraSignIconSolid as LiraSignIconSolidSharpDuotone, LiraSignIconThin as LiraSignIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LiraSignIconLightClassic,
    "regular": LiraSignIconRegularClassic,
    "solid": LiraSignIconSolidClassic,
    "thin": LiraSignIconThinClassic,
  },
  "duotone": {
    "default": LiraSignIconDefaultDuotone,
    "light": LiraSignIconLightDuotone,
    "regular": LiraSignIconRegularDuotone,
    "thin": LiraSignIconThinDuotone,
  },
  "sharp": {
    "light": LiraSignIconLightSharp,
    "regular": LiraSignIconRegularSharp,
    "solid": LiraSignIconSolidSharp,
    "thin": LiraSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": LiraSignIconLightSharpDuotone,
    "regular": LiraSignIconRegularSharpDuotone,
    "solid": LiraSignIconSolidSharpDuotone,
    "thin": LiraSignIconThinSharpDuotone,
  },
};

export const LiraSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
