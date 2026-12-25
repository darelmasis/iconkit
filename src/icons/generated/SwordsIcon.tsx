import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwordsIconLight as SwordsIconLightClassic, SwordsIconRegular as SwordsIconRegularClassic, SwordsIconSolid as SwordsIconSolidClassic, SwordsIconThin as SwordsIconThinClassic } from "../static/classic/s.js";
import { SwordsIconDefault as SwordsIconDefaultDuotone, SwordsIconLight as SwordsIconLightDuotone, SwordsIconRegular as SwordsIconRegularDuotone, SwordsIconThin as SwordsIconThinDuotone } from "../static/duotone/s.js";
import { SwordsIconLight as SwordsIconLightSharp, SwordsIconRegular as SwordsIconRegularSharp, SwordsIconSolid as SwordsIconSolidSharp, SwordsIconThin as SwordsIconThinSharp } from "../static/sharp/s.js";
import { SwordsIconLight as SwordsIconLightSharpDuotone, SwordsIconRegular as SwordsIconRegularSharpDuotone, SwordsIconSolid as SwordsIconSolidSharpDuotone, SwordsIconThin as SwordsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwordsIconLightClassic,
    "regular": SwordsIconRegularClassic,
    "solid": SwordsIconSolidClassic,
    "thin": SwordsIconThinClassic,
  },
  "duotone": {
    "default": SwordsIconDefaultDuotone,
    "light": SwordsIconLightDuotone,
    "regular": SwordsIconRegularDuotone,
    "thin": SwordsIconThinDuotone,
  },
  "sharp": {
    "light": SwordsIconLightSharp,
    "regular": SwordsIconRegularSharp,
    "solid": SwordsIconSolidSharp,
    "thin": SwordsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwordsIconLightSharpDuotone,
    "regular": SwordsIconRegularSharpDuotone,
    "solid": SwordsIconSolidSharpDuotone,
    "thin": SwordsIconThinSharpDuotone,
  },
};

export const SwordsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
