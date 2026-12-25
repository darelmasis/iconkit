import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SemicolonIconLight as SemicolonIconLightClassic, SemicolonIconRegular as SemicolonIconRegularClassic, SemicolonIconSolid as SemicolonIconSolidClassic, SemicolonIconThin as SemicolonIconThinClassic } from "../static/classic/s.js";
import { SemicolonIconDefault as SemicolonIconDefaultDuotone, SemicolonIconLight as SemicolonIconLightDuotone, SemicolonIconRegular as SemicolonIconRegularDuotone, SemicolonIconThin as SemicolonIconThinDuotone } from "../static/duotone/s.js";
import { SemicolonIconLight as SemicolonIconLightSharp, SemicolonIconRegular as SemicolonIconRegularSharp, SemicolonIconSolid as SemicolonIconSolidSharp, SemicolonIconThin as SemicolonIconThinSharp } from "../static/sharp/s.js";
import { SemicolonIconLight as SemicolonIconLightSharpDuotone, SemicolonIconRegular as SemicolonIconRegularSharpDuotone, SemicolonIconSolid as SemicolonIconSolidSharpDuotone, SemicolonIconThin as SemicolonIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SemicolonIconLightClassic,
    "regular": SemicolonIconRegularClassic,
    "solid": SemicolonIconSolidClassic,
    "thin": SemicolonIconThinClassic,
  },
  "duotone": {
    "default": SemicolonIconDefaultDuotone,
    "light": SemicolonIconLightDuotone,
    "regular": SemicolonIconRegularDuotone,
    "thin": SemicolonIconThinDuotone,
  },
  "sharp": {
    "light": SemicolonIconLightSharp,
    "regular": SemicolonIconRegularSharp,
    "solid": SemicolonIconSolidSharp,
    "thin": SemicolonIconThinSharp,
  },
  "sharp-duotone": {
    "light": SemicolonIconLightSharpDuotone,
    "regular": SemicolonIconRegularSharpDuotone,
    "solid": SemicolonIconSolidSharpDuotone,
    "thin": SemicolonIconThinSharpDuotone,
  },
};

export const SemicolonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
