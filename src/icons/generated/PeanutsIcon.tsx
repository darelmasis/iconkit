import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeanutsIconLight as PeanutsIconLightClassic, PeanutsIconRegular as PeanutsIconRegularClassic, PeanutsIconSolid as PeanutsIconSolidClassic, PeanutsIconThin as PeanutsIconThinClassic } from "../static/classic/p.js";
import { PeanutsIconDefault as PeanutsIconDefaultDuotone, PeanutsIconLight as PeanutsIconLightDuotone, PeanutsIconRegular as PeanutsIconRegularDuotone, PeanutsIconThin as PeanutsIconThinDuotone } from "../static/duotone/p.js";
import { PeanutsIconLight as PeanutsIconLightSharp, PeanutsIconRegular as PeanutsIconRegularSharp, PeanutsIconSolid as PeanutsIconSolidSharp, PeanutsIconThin as PeanutsIconThinSharp } from "../static/sharp/p.js";
import { PeanutsIconLight as PeanutsIconLightSharpDuotone, PeanutsIconRegular as PeanutsIconRegularSharpDuotone, PeanutsIconSolid as PeanutsIconSolidSharpDuotone, PeanutsIconThin as PeanutsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeanutsIconLightClassic,
    "regular": PeanutsIconRegularClassic,
    "solid": PeanutsIconSolidClassic,
    "thin": PeanutsIconThinClassic,
  },
  "duotone": {
    "default": PeanutsIconDefaultDuotone,
    "light": PeanutsIconLightDuotone,
    "regular": PeanutsIconRegularDuotone,
    "thin": PeanutsIconThinDuotone,
  },
  "sharp": {
    "light": PeanutsIconLightSharp,
    "regular": PeanutsIconRegularSharp,
    "solid": PeanutsIconSolidSharp,
    "thin": PeanutsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeanutsIconLightSharpDuotone,
    "regular": PeanutsIconRegularSharpDuotone,
    "solid": PeanutsIconSolidSharpDuotone,
    "thin": PeanutsIconThinSharpDuotone,
  },
};

export const PeanutsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
