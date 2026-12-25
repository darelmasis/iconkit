import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KiwiFruitIconLight as KiwiFruitIconLightClassic, KiwiFruitIconRegular as KiwiFruitIconRegularClassic, KiwiFruitIconSolid as KiwiFruitIconSolidClassic, KiwiFruitIconThin as KiwiFruitIconThinClassic } from "../static/classic/k.js";
import { KiwiFruitIconDefault as KiwiFruitIconDefaultDuotone, KiwiFruitIconLight as KiwiFruitIconLightDuotone, KiwiFruitIconRegular as KiwiFruitIconRegularDuotone, KiwiFruitIconThin as KiwiFruitIconThinDuotone } from "../static/duotone/k.js";
import { KiwiFruitIconLight as KiwiFruitIconLightSharp, KiwiFruitIconRegular as KiwiFruitIconRegularSharp, KiwiFruitIconSolid as KiwiFruitIconSolidSharp, KiwiFruitIconThin as KiwiFruitIconThinSharp } from "../static/sharp/k.js";
import { KiwiFruitIconLight as KiwiFruitIconLightSharpDuotone, KiwiFruitIconRegular as KiwiFruitIconRegularSharpDuotone, KiwiFruitIconSolid as KiwiFruitIconSolidSharpDuotone, KiwiFruitIconThin as KiwiFruitIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KiwiFruitIconLightClassic,
    "regular": KiwiFruitIconRegularClassic,
    "solid": KiwiFruitIconSolidClassic,
    "thin": KiwiFruitIconThinClassic,
  },
  "duotone": {
    "default": KiwiFruitIconDefaultDuotone,
    "light": KiwiFruitIconLightDuotone,
    "regular": KiwiFruitIconRegularDuotone,
    "thin": KiwiFruitIconThinDuotone,
  },
  "sharp": {
    "light": KiwiFruitIconLightSharp,
    "regular": KiwiFruitIconRegularSharp,
    "solid": KiwiFruitIconSolidSharp,
    "thin": KiwiFruitIconThinSharp,
  },
  "sharp-duotone": {
    "light": KiwiFruitIconLightSharpDuotone,
    "regular": KiwiFruitIconRegularSharpDuotone,
    "solid": KiwiFruitIconSolidSharpDuotone,
    "thin": KiwiFruitIconThinSharpDuotone,
  },
};

export const KiwiFruitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
