import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BathIconLight as BathIconLightClassic, BathIconRegular as BathIconRegularClassic, BathIconSolid as BathIconSolidClassic, BathIconThin as BathIconThinClassic } from "../static/classic/b.js";
import { BathIconDefault as BathIconDefaultDuotone, BathIconLight as BathIconLightDuotone, BathIconRegular as BathIconRegularDuotone, BathIconThin as BathIconThinDuotone } from "../static/duotone/b.js";
import { BathIconLight as BathIconLightSharp, BathIconRegular as BathIconRegularSharp, BathIconSolid as BathIconSolidSharp, BathIconThin as BathIconThinSharp } from "../static/sharp/b.js";
import { BathIconLight as BathIconLightSharpDuotone, BathIconRegular as BathIconRegularSharpDuotone, BathIconSolid as BathIconSolidSharpDuotone, BathIconThin as BathIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BathIconLightClassic,
    "regular": BathIconRegularClassic,
    "solid": BathIconSolidClassic,
    "thin": BathIconThinClassic,
  },
  "duotone": {
    "default": BathIconDefaultDuotone,
    "light": BathIconLightDuotone,
    "regular": BathIconRegularDuotone,
    "thin": BathIconThinDuotone,
  },
  "sharp": {
    "light": BathIconLightSharp,
    "regular": BathIconRegularSharp,
    "solid": BathIconSolidSharp,
    "thin": BathIconThinSharp,
  },
  "sharp-duotone": {
    "light": BathIconLightSharpDuotone,
    "regular": BathIconRegularSharpDuotone,
    "solid": BathIconSolidSharpDuotone,
    "thin": BathIconThinSharpDuotone,
  },
};

export const BathIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
