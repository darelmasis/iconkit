import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PipeSectionIconLight as PipeSectionIconLightClassic, PipeSectionIconRegular as PipeSectionIconRegularClassic, PipeSectionIconSolid as PipeSectionIconSolidClassic, PipeSectionIconThin as PipeSectionIconThinClassic } from "../static/classic/p.js";
import { PipeSectionIconDefault as PipeSectionIconDefaultDuotone, PipeSectionIconLight as PipeSectionIconLightDuotone, PipeSectionIconRegular as PipeSectionIconRegularDuotone, PipeSectionIconThin as PipeSectionIconThinDuotone } from "../static/duotone/p.js";
import { PipeSectionIconLight as PipeSectionIconLightSharp, PipeSectionIconRegular as PipeSectionIconRegularSharp, PipeSectionIconSolid as PipeSectionIconSolidSharp, PipeSectionIconThin as PipeSectionIconThinSharp } from "../static/sharp/p.js";
import { PipeSectionIconLight as PipeSectionIconLightSharpDuotone, PipeSectionIconRegular as PipeSectionIconRegularSharpDuotone, PipeSectionIconSolid as PipeSectionIconSolidSharpDuotone, PipeSectionIconThin as PipeSectionIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PipeSectionIconLightClassic,
    "regular": PipeSectionIconRegularClassic,
    "solid": PipeSectionIconSolidClassic,
    "thin": PipeSectionIconThinClassic,
  },
  "duotone": {
    "default": PipeSectionIconDefaultDuotone,
    "light": PipeSectionIconLightDuotone,
    "regular": PipeSectionIconRegularDuotone,
    "thin": PipeSectionIconThinDuotone,
  },
  "sharp": {
    "light": PipeSectionIconLightSharp,
    "regular": PipeSectionIconRegularSharp,
    "solid": PipeSectionIconSolidSharp,
    "thin": PipeSectionIconThinSharp,
  },
  "sharp-duotone": {
    "light": PipeSectionIconLightSharpDuotone,
    "regular": PipeSectionIconRegularSharpDuotone,
    "solid": PipeSectionIconSolidSharpDuotone,
    "thin": PipeSectionIconThinSharpDuotone,
  },
};

export const PipeSectionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
