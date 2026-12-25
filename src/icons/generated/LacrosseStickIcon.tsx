import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LacrosseStickIconLight as LacrosseStickIconLightClassic, LacrosseStickIconRegular as LacrosseStickIconRegularClassic, LacrosseStickIconSolid as LacrosseStickIconSolidClassic, LacrosseStickIconThin as LacrosseStickIconThinClassic } from "../static/classic/l.js";
import { LacrosseStickIconDefault as LacrosseStickIconDefaultDuotone, LacrosseStickIconLight as LacrosseStickIconLightDuotone, LacrosseStickIconRegular as LacrosseStickIconRegularDuotone, LacrosseStickIconThin as LacrosseStickIconThinDuotone } from "../static/duotone/l.js";
import { LacrosseStickIconLight as LacrosseStickIconLightSharp, LacrosseStickIconRegular as LacrosseStickIconRegularSharp, LacrosseStickIconSolid as LacrosseStickIconSolidSharp, LacrosseStickIconThin as LacrosseStickIconThinSharp } from "../static/sharp/l.js";
import { LacrosseStickIconLight as LacrosseStickIconLightSharpDuotone, LacrosseStickIconRegular as LacrosseStickIconRegularSharpDuotone, LacrosseStickIconSolid as LacrosseStickIconSolidSharpDuotone, LacrosseStickIconThin as LacrosseStickIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LacrosseStickIconLightClassic,
    "regular": LacrosseStickIconRegularClassic,
    "solid": LacrosseStickIconSolidClassic,
    "thin": LacrosseStickIconThinClassic,
  },
  "duotone": {
    "default": LacrosseStickIconDefaultDuotone,
    "light": LacrosseStickIconLightDuotone,
    "regular": LacrosseStickIconRegularDuotone,
    "thin": LacrosseStickIconThinDuotone,
  },
  "sharp": {
    "light": LacrosseStickIconLightSharp,
    "regular": LacrosseStickIconRegularSharp,
    "solid": LacrosseStickIconSolidSharp,
    "thin": LacrosseStickIconThinSharp,
  },
  "sharp-duotone": {
    "light": LacrosseStickIconLightSharpDuotone,
    "regular": LacrosseStickIconRegularSharpDuotone,
    "solid": LacrosseStickIconSolidSharpDuotone,
    "thin": LacrosseStickIconThinSharpDuotone,
  },
};

export const LacrosseStickIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
