import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KayakIconLight as KayakIconLightClassic, KayakIconRegular as KayakIconRegularClassic, KayakIconSolid as KayakIconSolidClassic, KayakIconThin as KayakIconThinClassic } from "../static/classic/k.js";
import { KayakIconDefault as KayakIconDefaultDuotone, KayakIconLight as KayakIconLightDuotone, KayakIconRegular as KayakIconRegularDuotone, KayakIconThin as KayakIconThinDuotone } from "../static/duotone/k.js";
import { KayakIconLight as KayakIconLightSharp, KayakIconRegular as KayakIconRegularSharp, KayakIconSolid as KayakIconSolidSharp, KayakIconThin as KayakIconThinSharp } from "../static/sharp/k.js";
import { KayakIconLight as KayakIconLightSharpDuotone, KayakIconRegular as KayakIconRegularSharpDuotone, KayakIconSolid as KayakIconSolidSharpDuotone, KayakIconThin as KayakIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KayakIconLightClassic,
    "regular": KayakIconRegularClassic,
    "solid": KayakIconSolidClassic,
    "thin": KayakIconThinClassic,
  },
  "duotone": {
    "default": KayakIconDefaultDuotone,
    "light": KayakIconLightDuotone,
    "regular": KayakIconRegularDuotone,
    "thin": KayakIconThinDuotone,
  },
  "sharp": {
    "light": KayakIconLightSharp,
    "regular": KayakIconRegularSharp,
    "solid": KayakIconSolidSharp,
    "thin": KayakIconThinSharp,
  },
  "sharp-duotone": {
    "light": KayakIconLightSharpDuotone,
    "regular": KayakIconRegularSharpDuotone,
    "solid": KayakIconSolidSharpDuotone,
    "thin": KayakIconThinSharpDuotone,
  },
};

export const KayakIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
