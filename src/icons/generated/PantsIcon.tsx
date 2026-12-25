import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PantsIconLight as PantsIconLightClassic, PantsIconRegular as PantsIconRegularClassic, PantsIconSolid as PantsIconSolidClassic, PantsIconThin as PantsIconThinClassic } from "../static/classic/p.js";
import { PantsIconDefault as PantsIconDefaultDuotone, PantsIconLight as PantsIconLightDuotone, PantsIconRegular as PantsIconRegularDuotone, PantsIconThin as PantsIconThinDuotone } from "../static/duotone/p.js";
import { PantsIconLight as PantsIconLightSharp, PantsIconRegular as PantsIconRegularSharp, PantsIconSolid as PantsIconSolidSharp, PantsIconThin as PantsIconThinSharp } from "../static/sharp/p.js";
import { PantsIconLight as PantsIconLightSharpDuotone, PantsIconRegular as PantsIconRegularSharpDuotone, PantsIconSolid as PantsIconSolidSharpDuotone, PantsIconThin as PantsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PantsIconLightClassic,
    "regular": PantsIconRegularClassic,
    "solid": PantsIconSolidClassic,
    "thin": PantsIconThinClassic,
  },
  "duotone": {
    "default": PantsIconDefaultDuotone,
    "light": PantsIconLightDuotone,
    "regular": PantsIconRegularDuotone,
    "thin": PantsIconThinDuotone,
  },
  "sharp": {
    "light": PantsIconLightSharp,
    "regular": PantsIconRegularSharp,
    "solid": PantsIconSolidSharp,
    "thin": PantsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PantsIconLightSharpDuotone,
    "regular": PantsIconRegularSharpDuotone,
    "solid": PantsIconSolidSharpDuotone,
    "thin": PantsIconThinSharpDuotone,
  },
};

export const PantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
