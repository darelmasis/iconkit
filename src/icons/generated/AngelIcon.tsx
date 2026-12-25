import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AngelIconLight as AngelIconLightClassic, AngelIconRegular as AngelIconRegularClassic, AngelIconSolid as AngelIconSolidClassic, AngelIconThin as AngelIconThinClassic } from "../static/classic/a.js";
import { AngelIconDefault as AngelIconDefaultDuotone, AngelIconLight as AngelIconLightDuotone, AngelIconRegular as AngelIconRegularDuotone, AngelIconThin as AngelIconThinDuotone } from "../static/duotone/a.js";
import { AngelIconLight as AngelIconLightSharp, AngelIconRegular as AngelIconRegularSharp, AngelIconSolid as AngelIconSolidSharp, AngelIconThin as AngelIconThinSharp } from "../static/sharp/a.js";
import { AngelIconLight as AngelIconLightSharpDuotone, AngelIconRegular as AngelIconRegularSharpDuotone, AngelIconSolid as AngelIconSolidSharpDuotone, AngelIconThin as AngelIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AngelIconLightClassic,
    "regular": AngelIconRegularClassic,
    "solid": AngelIconSolidClassic,
    "thin": AngelIconThinClassic,
  },
  "duotone": {
    "default": AngelIconDefaultDuotone,
    "light": AngelIconLightDuotone,
    "regular": AngelIconRegularDuotone,
    "thin": AngelIconThinDuotone,
  },
  "sharp": {
    "light": AngelIconLightSharp,
    "regular": AngelIconRegularSharp,
    "solid": AngelIconSolidSharp,
    "thin": AngelIconThinSharp,
  },
  "sharp-duotone": {
    "light": AngelIconLightSharpDuotone,
    "regular": AngelIconRegularSharpDuotone,
    "solid": AngelIconSolidSharpDuotone,
    "thin": AngelIconThinSharpDuotone,
  },
};

export const AngelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
