import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KnifeIconLight as KnifeIconLightClassic, KnifeIconRegular as KnifeIconRegularClassic, KnifeIconSolid as KnifeIconSolidClassic, KnifeIconThin as KnifeIconThinClassic } from "../static/classic/k.js";
import { KnifeIconDefault as KnifeIconDefaultDuotone, KnifeIconLight as KnifeIconLightDuotone, KnifeIconRegular as KnifeIconRegularDuotone, KnifeIconThin as KnifeIconThinDuotone } from "../static/duotone/k.js";
import { KnifeIconLight as KnifeIconLightSharp, KnifeIconRegular as KnifeIconRegularSharp, KnifeIconSolid as KnifeIconSolidSharp, KnifeIconThin as KnifeIconThinSharp } from "../static/sharp/k.js";
import { KnifeIconLight as KnifeIconLightSharpDuotone, KnifeIconRegular as KnifeIconRegularSharpDuotone, KnifeIconSolid as KnifeIconSolidSharpDuotone, KnifeIconThin as KnifeIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KnifeIconLightClassic,
    "regular": KnifeIconRegularClassic,
    "solid": KnifeIconSolidClassic,
    "thin": KnifeIconThinClassic,
  },
  "duotone": {
    "default": KnifeIconDefaultDuotone,
    "light": KnifeIconLightDuotone,
    "regular": KnifeIconRegularDuotone,
    "thin": KnifeIconThinDuotone,
  },
  "sharp": {
    "light": KnifeIconLightSharp,
    "regular": KnifeIconRegularSharp,
    "solid": KnifeIconSolidSharp,
    "thin": KnifeIconThinSharp,
  },
  "sharp-duotone": {
    "light": KnifeIconLightSharpDuotone,
    "regular": KnifeIconRegularSharpDuotone,
    "solid": KnifeIconSolidSharpDuotone,
    "thin": KnifeIconThinSharpDuotone,
  },
};

export const KnifeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
