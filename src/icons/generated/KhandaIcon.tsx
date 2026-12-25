import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KhandaIconLight as KhandaIconLightClassic, KhandaIconRegular as KhandaIconRegularClassic, KhandaIconSolid as KhandaIconSolidClassic, KhandaIconThin as KhandaIconThinClassic } from "../static/classic/k.js";
import { KhandaIconDefault as KhandaIconDefaultDuotone, KhandaIconLight as KhandaIconLightDuotone, KhandaIconRegular as KhandaIconRegularDuotone, KhandaIconThin as KhandaIconThinDuotone } from "../static/duotone/k.js";
import { KhandaIconLight as KhandaIconLightSharp, KhandaIconRegular as KhandaIconRegularSharp, KhandaIconSolid as KhandaIconSolidSharp, KhandaIconThin as KhandaIconThinSharp } from "../static/sharp/k.js";
import { KhandaIconLight as KhandaIconLightSharpDuotone, KhandaIconRegular as KhandaIconRegularSharpDuotone, KhandaIconSolid as KhandaIconSolidSharpDuotone, KhandaIconThin as KhandaIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KhandaIconLightClassic,
    "regular": KhandaIconRegularClassic,
    "solid": KhandaIconSolidClassic,
    "thin": KhandaIconThinClassic,
  },
  "duotone": {
    "default": KhandaIconDefaultDuotone,
    "light": KhandaIconLightDuotone,
    "regular": KhandaIconRegularDuotone,
    "thin": KhandaIconThinDuotone,
  },
  "sharp": {
    "light": KhandaIconLightSharp,
    "regular": KhandaIconRegularSharp,
    "solid": KhandaIconSolidSharp,
    "thin": KhandaIconThinSharp,
  },
  "sharp-duotone": {
    "light": KhandaIconLightSharpDuotone,
    "regular": KhandaIconRegularSharpDuotone,
    "solid": KhandaIconSolidSharpDuotone,
    "thin": KhandaIconThinSharpDuotone,
  },
};

export const KhandaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
