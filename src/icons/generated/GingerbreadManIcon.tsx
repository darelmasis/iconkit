import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GingerbreadManIconLight as GingerbreadManIconLightClassic, GingerbreadManIconRegular as GingerbreadManIconRegularClassic, GingerbreadManIconSolid as GingerbreadManIconSolidClassic, GingerbreadManIconThin as GingerbreadManIconThinClassic } from "../static/classic/g.js";
import { GingerbreadManIconDefault as GingerbreadManIconDefaultDuotone, GingerbreadManIconLight as GingerbreadManIconLightDuotone, GingerbreadManIconRegular as GingerbreadManIconRegularDuotone, GingerbreadManIconThin as GingerbreadManIconThinDuotone } from "../static/duotone/g.js";
import { GingerbreadManIconLight as GingerbreadManIconLightSharp, GingerbreadManIconRegular as GingerbreadManIconRegularSharp, GingerbreadManIconSolid as GingerbreadManIconSolidSharp, GingerbreadManIconThin as GingerbreadManIconThinSharp } from "../static/sharp/g.js";
import { GingerbreadManIconLight as GingerbreadManIconLightSharpDuotone, GingerbreadManIconRegular as GingerbreadManIconRegularSharpDuotone, GingerbreadManIconSolid as GingerbreadManIconSolidSharpDuotone, GingerbreadManIconThin as GingerbreadManIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GingerbreadManIconLightClassic,
    "regular": GingerbreadManIconRegularClassic,
    "solid": GingerbreadManIconSolidClassic,
    "thin": GingerbreadManIconThinClassic,
  },
  "duotone": {
    "default": GingerbreadManIconDefaultDuotone,
    "light": GingerbreadManIconLightDuotone,
    "regular": GingerbreadManIconRegularDuotone,
    "thin": GingerbreadManIconThinDuotone,
  },
  "sharp": {
    "light": GingerbreadManIconLightSharp,
    "regular": GingerbreadManIconRegularSharp,
    "solid": GingerbreadManIconSolidSharp,
    "thin": GingerbreadManIconThinSharp,
  },
  "sharp-duotone": {
    "light": GingerbreadManIconLightSharpDuotone,
    "regular": GingerbreadManIconRegularSharpDuotone,
    "solid": GingerbreadManIconSolidSharpDuotone,
    "thin": GingerbreadManIconThinSharpDuotone,
  },
};

export const GingerbreadManIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
