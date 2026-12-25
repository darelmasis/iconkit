import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KrwIconLight as KrwIconLightClassic, KrwIconRegular as KrwIconRegularClassic, KrwIconSolid as KrwIconSolidClassic, KrwIconThin as KrwIconThinClassic } from "../static/classic/k.js";
import { KrwIconDefault as KrwIconDefaultDuotone, KrwIconLight as KrwIconLightDuotone, KrwIconRegular as KrwIconRegularDuotone, KrwIconThin as KrwIconThinDuotone } from "../static/duotone/k.js";
import { KrwIconLight as KrwIconLightSharp, KrwIconRegular as KrwIconRegularSharp, KrwIconSolid as KrwIconSolidSharp, KrwIconThin as KrwIconThinSharp } from "../static/sharp/k.js";
import { KrwIconLight as KrwIconLightSharpDuotone, KrwIconRegular as KrwIconRegularSharpDuotone, KrwIconSolid as KrwIconSolidSharpDuotone, KrwIconThin as KrwIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KrwIconLightClassic,
    "regular": KrwIconRegularClassic,
    "solid": KrwIconSolidClassic,
    "thin": KrwIconThinClassic,
  },
  "duotone": {
    "default": KrwIconDefaultDuotone,
    "light": KrwIconLightDuotone,
    "regular": KrwIconRegularDuotone,
    "thin": KrwIconThinDuotone,
  },
  "sharp": {
    "light": KrwIconLightSharp,
    "regular": KrwIconRegularSharp,
    "solid": KrwIconSolidSharp,
    "thin": KrwIconThinSharp,
  },
  "sharp-duotone": {
    "light": KrwIconLightSharpDuotone,
    "regular": KrwIconRegularSharpDuotone,
    "solid": KrwIconSolidSharpDuotone,
    "thin": KrwIconThinSharpDuotone,
  },
};

export const KrwIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
