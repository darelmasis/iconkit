import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PresentationIconLight as PresentationIconLightClassic, PresentationIconRegular as PresentationIconRegularClassic, PresentationIconSolid as PresentationIconSolidClassic, PresentationIconThin as PresentationIconThinClassic } from "../static/classic/p.js";
import { PresentationIconDefault as PresentationIconDefaultDuotone, PresentationIconLight as PresentationIconLightDuotone, PresentationIconRegular as PresentationIconRegularDuotone, PresentationIconThin as PresentationIconThinDuotone } from "../static/duotone/p.js";
import { PresentationIconLight as PresentationIconLightSharp, PresentationIconRegular as PresentationIconRegularSharp, PresentationIconSolid as PresentationIconSolidSharp, PresentationIconThin as PresentationIconThinSharp } from "../static/sharp/p.js";
import { PresentationIconLight as PresentationIconLightSharpDuotone, PresentationIconRegular as PresentationIconRegularSharpDuotone, PresentationIconSolid as PresentationIconSolidSharpDuotone, PresentationIconThin as PresentationIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PresentationIconLightClassic,
    "regular": PresentationIconRegularClassic,
    "solid": PresentationIconSolidClassic,
    "thin": PresentationIconThinClassic,
  },
  "duotone": {
    "default": PresentationIconDefaultDuotone,
    "light": PresentationIconLightDuotone,
    "regular": PresentationIconRegularDuotone,
    "thin": PresentationIconThinDuotone,
  },
  "sharp": {
    "light": PresentationIconLightSharp,
    "regular": PresentationIconRegularSharp,
    "solid": PresentationIconSolidSharp,
    "thin": PresentationIconThinSharp,
  },
  "sharp-duotone": {
    "light": PresentationIconLightSharpDuotone,
    "regular": PresentationIconRegularSharpDuotone,
    "solid": PresentationIconSolidSharpDuotone,
    "thin": PresentationIconThinSharpDuotone,
  },
};

export const PresentationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
