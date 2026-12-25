import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AnkhIconLight as AnkhIconLightClassic, AnkhIconRegular as AnkhIconRegularClassic, AnkhIconSolid as AnkhIconSolidClassic, AnkhIconThin as AnkhIconThinClassic } from "../static/classic/a.js";
import { AnkhIconDefault as AnkhIconDefaultDuotone, AnkhIconLight as AnkhIconLightDuotone, AnkhIconRegular as AnkhIconRegularDuotone, AnkhIconThin as AnkhIconThinDuotone } from "../static/duotone/a.js";
import { AnkhIconLight as AnkhIconLightSharp, AnkhIconRegular as AnkhIconRegularSharp, AnkhIconSolid as AnkhIconSolidSharp, AnkhIconThin as AnkhIconThinSharp } from "../static/sharp/a.js";
import { AnkhIconLight as AnkhIconLightSharpDuotone, AnkhIconRegular as AnkhIconRegularSharpDuotone, AnkhIconSolid as AnkhIconSolidSharpDuotone, AnkhIconThin as AnkhIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AnkhIconLightClassic,
    "regular": AnkhIconRegularClassic,
    "solid": AnkhIconSolidClassic,
    "thin": AnkhIconThinClassic,
  },
  "duotone": {
    "default": AnkhIconDefaultDuotone,
    "light": AnkhIconLightDuotone,
    "regular": AnkhIconRegularDuotone,
    "thin": AnkhIconThinDuotone,
  },
  "sharp": {
    "light": AnkhIconLightSharp,
    "regular": AnkhIconRegularSharp,
    "solid": AnkhIconSolidSharp,
    "thin": AnkhIconThinSharp,
  },
  "sharp-duotone": {
    "light": AnkhIconLightSharpDuotone,
    "regular": AnkhIconRegularSharpDuotone,
    "solid": AnkhIconSolidSharpDuotone,
    "thin": AnkhIconThinSharpDuotone,
  },
};

export const AnkhIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
