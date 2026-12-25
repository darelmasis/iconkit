import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { KIconLight as KIconLightClassic, KIconRegular as KIconRegularClassic, KIconSolid as KIconSolidClassic, KIconThin as KIconThinClassic } from "../static/classic/k.js";
import { KIconLight as KIconLightDuotone, KIconRegular as KIconRegularDuotone, KIconThin as KIconThinDuotone } from "../static/duotone/k.js";
import { KIconLight as KIconLightSharp, KIconRegular as KIconRegularSharp, KIconSolid as KIconSolidSharp, KIconThin as KIconThinSharp } from "../static/sharp/k.js";
import { KIconLight as KIconLightSharpDuotone, KIconRegular as KIconRegularSharpDuotone, KIconThin as KIconThinSharpDuotone } from "../static/sharp-duotone/k.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": KIconLightClassic,
    "regular": KIconRegularClassic,
    "solid": KIconSolidClassic,
    "thin": KIconThinClassic,
  },
  "duotone": {
    "light": KIconLightDuotone,
    "regular": KIconRegularDuotone,
    "thin": KIconThinDuotone,
  },
  "sharp": {
    "light": KIconLightSharp,
    "regular": KIconRegularSharp,
    "solid": KIconSolidSharp,
    "thin": KIconThinSharp,
  },
  "sharp-duotone": {
    "light": KIconLightSharpDuotone,
    "regular": KIconRegularSharpDuotone,
    "thin": KIconThinSharpDuotone,
  },
};

export const KIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
