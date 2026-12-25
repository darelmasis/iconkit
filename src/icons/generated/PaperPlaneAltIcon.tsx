import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaperPlaneAltIconLight as PaperPlaneAltIconLightClassic, PaperPlaneAltIconRegular as PaperPlaneAltIconRegularClassic, PaperPlaneAltIconSolid as PaperPlaneAltIconSolidClassic, PaperPlaneAltIconThin as PaperPlaneAltIconThinClassic } from "../static/classic/p.js";
import { PaperPlaneAltIconDefault as PaperPlaneAltIconDefaultDuotone, PaperPlaneAltIconLight as PaperPlaneAltIconLightDuotone, PaperPlaneAltIconRegular as PaperPlaneAltIconRegularDuotone, PaperPlaneAltIconThin as PaperPlaneAltIconThinDuotone } from "../static/duotone/p.js";
import { PaperPlaneAltIconLight as PaperPlaneAltIconLightSharp, PaperPlaneAltIconRegular as PaperPlaneAltIconRegularSharp, PaperPlaneAltIconSolid as PaperPlaneAltIconSolidSharp, PaperPlaneAltIconThin as PaperPlaneAltIconThinSharp } from "../static/sharp/p.js";
import { PaperPlaneAltIconLight as PaperPlaneAltIconLightSharpDuotone, PaperPlaneAltIconRegular as PaperPlaneAltIconRegularSharpDuotone, PaperPlaneAltIconSolid as PaperPlaneAltIconSolidSharpDuotone, PaperPlaneAltIconThin as PaperPlaneAltIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaperPlaneAltIconLightClassic,
    "regular": PaperPlaneAltIconRegularClassic,
    "solid": PaperPlaneAltIconSolidClassic,
    "thin": PaperPlaneAltIconThinClassic,
  },
  "duotone": {
    "default": PaperPlaneAltIconDefaultDuotone,
    "light": PaperPlaneAltIconLightDuotone,
    "regular": PaperPlaneAltIconRegularDuotone,
    "thin": PaperPlaneAltIconThinDuotone,
  },
  "sharp": {
    "light": PaperPlaneAltIconLightSharp,
    "regular": PaperPlaneAltIconRegularSharp,
    "solid": PaperPlaneAltIconSolidSharp,
    "thin": PaperPlaneAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaperPlaneAltIconLightSharpDuotone,
    "regular": PaperPlaneAltIconRegularSharpDuotone,
    "solid": PaperPlaneAltIconSolidSharpDuotone,
    "thin": PaperPlaneAltIconThinSharpDuotone,
  },
};

export const PaperPlaneAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
